import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProviderType, VehicleType } from "@/lib/types";

// Simplified signup data - 12 essential fields only
export interface ProviderSignupData {
  // Step 1: About You
  providerType: ProviderType | null;
  locationCity: string;
  locationRegion: string;
  languages: string[];
  phone: string;

  // Step 2: Your Services
  // For drivers
  vehicleType: VehicleType | null;
  vehicleMakeModel: string; // Combined field
  // For guides
  specializations: string[];
  // Common
  dailyRate: number;
  bio: string;

  // Step 3: Verification
  cnicDocument: File | null;
  licenseDocument: File | null;
  termsAccepted: boolean;
}

interface ProviderSignupStore {
  currentStep: number;
  data: ProviderSignupData;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateData: (updates: Partial<ProviderSignupData>) => void;
  reset: () => void;
}

const initialData: ProviderSignupData = {
  providerType: null,
  locationCity: "",
  locationRegion: "",
  languages: [],
  phone: "",

  vehicleType: null,
  vehicleMakeModel: "",
  specializations: [],
  dailyRate: 0,
  bio: "",

  cnicDocument: null,
  licenseDocument: null,
  termsAccepted: false,
};

// Helper to serialize/deserialize File objects for persist
// Files can't be persisted, so we track them separately
export const useProviderSignupStore = create<ProviderSignupStore>()(
  persist(
    (set) => ({
      currentStep: 1,
      data: initialData,

      setStep: (step) => set({ currentStep: step }),

      nextStep: () =>
        set((state) => ({
          currentStep: Math.min(state.currentStep + 1, 3),
        })),

      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(state.currentStep - 1, 1),
        })),

      updateData: (updates) =>
        set((state) => ({
          data: { ...state.data, ...updates },
        })),

      reset: () => set({ currentStep: 1, data: initialData }),
    }),
    {
      name: "provider-signup",
      // Only persist serializable data (exclude File objects)
      partialize: (state) => ({
        currentStep: state.currentStep,
        data: {
          ...state.data,
          cnicDocument: null,
          licenseDocument: null,
        },
      }),
    }
  )
);
