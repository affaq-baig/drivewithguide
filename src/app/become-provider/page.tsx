"use client";

import { useProviderSignupStore } from "@/lib/stores/provider-signup-store";
import { StepIndicator } from "./_components/step-indicator";
import { Step1AboutYou } from "./_components/step-1-about-you";
import { Step2Services } from "./_components/step-2-services";
import { Step3Verification } from "./_components/step-3-verification";

const steps = [
  { number: 1, title: "About You" },
  { number: 2, title: "Your Services" },
  { number: 3, title: "Verification" },
];

export default function BecomeProviderPage() {
  const { currentStep } = useProviderSignupStore();

  return (
    <div>
      {/* Step indicator */}
      <StepIndicator steps={steps} currentStep={currentStep} />

      {/* Step content */}
      <div className="mt-8">
        {currentStep === 1 && <Step1AboutYou />}
        {currentStep === 2 && <Step2Services />}
        {currentStep === 3 && <Step3Verification />}
      </div>
    </div>
  );
}
