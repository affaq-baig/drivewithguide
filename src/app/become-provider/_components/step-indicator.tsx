import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  number: number;
  title: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center justify-center gap-2 sm:gap-4">
        {steps.map((step, index) => {
          const isCompleted = step.number < currentStep;
          const isCurrent = step.number === currentStep;

          return (
            <li key={step.number} className="flex items-center">
              {/* Step circle */}
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-small font-medium transition-colors",
                    isCompleted && "bg-brand-500 text-white",
                    isCurrent && "bg-brand-500 text-white ring-4 ring-brand-100",
                    !isCompleted && !isCurrent && "bg-navy-200 text-navy-500"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    step.number
                  )}
                </div>

                {/* Step title (hidden on mobile) */}
                <span
                  className={cn(
                    "hidden sm:block text-small font-medium",
                    isCurrent && "text-brand-600",
                    isCompleted && "text-ink",
                    !isCompleted && !isCurrent && "text-ink-muted"
                  )}
                >
                  {step.title}
                </span>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "ml-2 sm:ml-4 h-0.5 w-8 sm:w-12",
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
