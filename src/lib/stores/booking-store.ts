import { create } from "zustand";

export interface BookingData {
  providerId: string;
  providerName: string;
  providerType: "driver" | "guide" | "both";

  // Dates
  startDate: Date | null;
  endDate: Date | null;

  // Locations
  pickupLocation: string;
  dropoffLocation: string;

  // Details
  passengers: number;
  notes: string;

  // Pricing
  basePrice: number;
  pricingType: "per_day" | "per_trip" | "per_hour";
  totalDays: number;
  subtotal: number;
  platformFee: number;
  totalAmount: number;

  // Payment
  paymentMethod: "card" | "bank" | null;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

interface BookingStore {
  step: number;
  data: BookingData;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateData: (updates: Partial<BookingData>) => void;
  calculatePricing: () => void;
  reset: () => void;
}

const initialData: BookingData = {
  providerId: "",
  providerName: "",
  providerType: "driver",

  startDate: null,
  endDate: null,

  pickupLocation: "",
  dropoffLocation: "",

  passengers: 1,
  notes: "",

  basePrice: 0,
  pricingType: "per_day",
  totalDays: 0,
  subtotal: 0,
  platformFee: 0,
  totalAmount: 0,

  paymentMethod: null,
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

export const useBookingStore = create<BookingStore>((set, get) => ({
  step: 1,
  data: initialData,

  setStep: (step) => set({ step }),

  nextStep: () => set((state) => ({ step: Math.min(state.step + 1, 4) })),

  prevStep: () => set((state) => ({ step: Math.max(state.step - 1, 1) })),

  updateData: (updates) => {
    set((state) => ({ data: { ...state.data, ...updates } }));
    // Recalculate pricing when dates change
    if (updates.startDate !== undefined || updates.endDate !== undefined) {
      get().calculatePricing();
    }
  },

  calculatePricing: () => {
    set((state) => {
      const { startDate, endDate, basePrice, pricingType } = state.data;

      if (!startDate || !endDate || !basePrice) {
        return {
          data: {
            ...state.data,
            totalDays: 0,
            subtotal: 0,
            platformFee: 0,
            totalAmount: 0,
          },
        };
      }

      // Calculate days
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

      // Calculate subtotal based on pricing type
      let subtotal = 0;
      if (pricingType === "per_day") {
        subtotal = basePrice * totalDays;
      } else if (pricingType === "per_trip") {
        subtotal = basePrice;
      } else if (pricingType === "per_hour") {
        subtotal = basePrice * totalDays * 8; // Assume 8 hours per day
      }

      // Platform fee (10%)
      const platformFee = Math.round(subtotal * 0.1);
      const totalAmount = subtotal + platformFee;

      return {
        data: {
          ...state.data,
          totalDays,
          subtotal,
          platformFee,
          totalAmount,
        },
      };
    });
  },

  reset: () => set({ step: 1, data: initialData }),
}));
