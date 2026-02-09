"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useProviderSignupStore } from "@/lib/stores/provider-signup-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FileUpload } from "@/components/ui/file-upload";
import { Shield, FileCheck, AlertCircle, CheckCircle2 } from "lucide-react";

export function Step3Verification() {
  const router = useRouter();
  const { data, updateData, prevStep, reset } = useProviderSignupStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isDriver = data.providerType === "driver" || data.providerType === "both";

  const canSubmit =
    data.cnicDocument &&
    (isDriver ? data.licenseDocument : true) &&
    data.termsAccepted;

  const handleSubmit = async () => {
    if (!canSubmit) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Reset form and redirect to success
    reset();
    router.push("/become-provider/success");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verification Documents</CardTitle>
        <CardDescription>
          Upload your documents for verification. This helps keep travelers safe.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Security notice */}
        <div className="flex gap-4 rounded-lg bg-brand-50 p-4 border border-brand-200">
          <Shield className="h-6 w-6 text-brand-600 shrink-0" />
          <div>
            <p className="text-body font-medium text-brand-800">
              Your documents are secure
            </p>
            <p className="text-small text-brand-700 mt-1">
              Documents are encrypted and only accessible to our verification
              team. They will be deleted after verification is complete.
            </p>
          </div>
        </div>

        {/* CNIC with visual guide */}
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <FileCheck className="h-5 w-5 text-ink-muted mt-0.5" />
            <div className="flex-1">
              <h3 className="text-body font-medium text-navy-900">
                CNIC (National ID Card)
              </h3>
              <p className="text-small text-ink-muted">
                Upload both front and back as a single file (PDF or image)
              </p>
            </div>
          </div>

          {/* Visual example */}
          <div className="bg-navy-50 rounded-lg p-4 border border-navy-200">
            <p className="text-small font-medium text-navy-700 mb-3">What we need:</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded p-3 border border-navy-200 text-center">
                <div className="h-16 bg-navy-100 rounded mb-2 flex items-center justify-center text-small text-ink-muted">
                  Front of CNIC
                </div>
                <span className="text-tiny text-ink-muted">Photo visible</span>
              </div>
              <div className="bg-white rounded p-3 border border-navy-200 text-center">
                <div className="h-16 bg-navy-100 rounded mb-2 flex items-center justify-center text-small text-ink-muted">
                  Back of CNIC
                </div>
                <span className="text-tiny text-ink-muted">Number visible</span>
              </div>
            </div>
          </div>

          <FileUpload
            accept="image/*,.pdf"
            maxSize={5}
            value={data.cnicDocument}
            onChange={(file) => updateData({ cnicDocument: file })}
          />
        </div>

        {/* License - for drivers */}
        {isDriver && (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <FileCheck className="h-5 w-5 text-ink-muted mt-0.5" />
              <div className="flex-1">
                <h3 className="text-body font-medium text-navy-900">
                  Driving License
                </h3>
                <p className="text-small text-ink-muted">
                  Clear photo of your valid driving license
                </p>
              </div>
            </div>

            <FileUpload
              accept="image/*,.pdf"
              maxSize={5}
              value={data.licenseDocument}
              onChange={(file) => updateData({ licenseDocument: file })}
            />
          </div>
        )}

        {/* Document requirements */}
        <div className="flex gap-4 rounded-lg bg-amber-50 p-4 border border-amber-200">
          <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
          <div className="text-small">
            <p className="font-medium text-amber-800">Document Requirements</p>
            <ul className="mt-2 space-y-1 text-amber-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Clear and readable, not blurry
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5" />
                All text and numbers visible
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5" />
                File size under 5MB (JPG, PNG, or PDF)
              </li>
            </ul>
          </div>
        </div>

        {/* Terms acceptance */}
        <div className="space-y-4 pt-4 border-t border-navy-100">
          <Checkbox
            id="terms"
            checked={data.termsAccepted}
            onChange={(e) => updateData({ termsAccepted: e.target.checked })}
            label={
              <span className="text-body">
                I agree to the{" "}
                <a href="/terms" className="text-brand-600 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="text-brand-600 hover:underline">
                  Privacy Policy
                </a>
              </span>
            }
          />
        </div>

        {/* What happens next */}
        <div className="bg-navy-50 rounded-lg p-4 border border-navy-200">
          <h4 className="text-body font-medium text-navy-900 mb-2">What happens next?</h4>
          <ol className="space-y-2 text-small text-ink-muted">
            <li className="flex gap-2">
              <span className="text-brand-600 font-medium">1.</span>
              We&apos;ll review your documents within 24-48 hours
            </li>
            <li className="flex gap-2">
              <span className="text-brand-600 font-medium">2.</span>
              You&apos;ll receive an email when you&apos;re approved
            </li>
            <li className="flex gap-2">
              <span className="text-brand-600 font-medium">3.</span>
              Complete your profile with photos and availability in your dashboard
            </li>
          </ol>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4 border-t border-navy-100">
          <Button variant="outline" onClick={prevStep} size="lg" disabled={isSubmitting}>
            Back
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit || isSubmitting}
            isLoading={isSubmitting}
            size="lg"
            className="min-w-[160px]"
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
