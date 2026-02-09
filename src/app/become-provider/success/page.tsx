import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, Mail, FileText } from "lucide-react";

export const metadata = {
  title: "Application Submitted",
};

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardContent className="p-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-100">
            <CheckCircle className="h-10 w-10 text-brand-600" />
          </div>

          <h1 className="mt-6 text-h1 text-navy-900">Application Submitted!</h1>

          <p className="mt-4 text-body text-ink-muted max-w-md mx-auto">
            Thank you for applying to become a DriveWithGuide provider. Our team
            will review your application and documents.
          </p>

          {/* What happens next */}
          <div className="mt-8 text-left">
            <h2 className="text-h4 text-navy-900 mb-4">What happens next?</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-100">
                  <FileText className="h-5 w-5 text-navy-600" />
                </div>
                <div>
                  <p className="text-body font-medium text-ink">
                    Document Review
                  </p>
                  <p className="text-small text-ink-muted">
                    Our team will verify your documents within 24-48 hours.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-100">
                  <Mail className="h-5 w-5 text-navy-600" />
                </div>
                <div>
                  <p className="text-body font-medium text-ink">
                    Email Notification
                  </p>
                  <p className="text-small text-ink-muted">
                    You&apos;ll receive an email once your application is
                    reviewed.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-100">
                  <Clock className="h-5 w-5 text-navy-600" />
                </div>
                <div>
                  <p className="text-body font-medium text-ink">
                    Start Accepting Bookings
                  </p>
                  <p className="text-small text-ink-muted">
                    Once approved, your profile will be live and you can start
                    receiving bookings.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href="/">Return to Home</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/login">Sign In to Dashboard</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
