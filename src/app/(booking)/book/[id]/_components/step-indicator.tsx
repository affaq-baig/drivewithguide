import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  number: number;
  title: string;
}

interface BookingStepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export function BookingStepIndicator({
  steps,
  currentStep,
}: BookingStepIndicatorProps) {
  return (
    <nav aria-label="Progress" className="overflow-x-auto">
      <ol className="flex items-center justify-between min-w-max">
        {steps.map((step, index) => {
          const isCompleted = step.number < currentStep;
          const isCurrent = step.number === currentStep;

          return (
            <li key={step.number} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-body font-medium transition-colors shrink-0",
                    isCompleted && "bg-brand-500 text-white",
                    isCurrent && "bg-brand-500 text-white ring-4 ring-brand-100",
                    !isCompleted && !isCurrent && "bg-navy-200 text-navy-500"
                  )}
                >
                  {isCompleted ? <Check className="h-5 w-5" /> : step.number}
                </div>
                <span
                  className={cn(
                    "text-body font-medium whitespace-nowrap",
                    isCurrent && "text-brand-600",
                    isCompleted && "text-ink",
                    !isCompleted && !isCurrent && "text-ink-muted"
                  )}
                >
                  {step.title}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-4 h-0.5 flex-1 min-w-[2rem]",
                    step.number < currentStep ? "bg-brand-500" : "bg-navy-200"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
