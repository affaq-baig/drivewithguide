import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export default function ConfirmPage() {
  return (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100">
        <Mail className="h-8 w-8 text-brand-600" />
      </div>

      <h1 className="mt-6 text-h1 text-navy-900">Check your email</h1>

      <p className="mt-4 text-body text-ink-muted">
        We&apos;ve sent you a confirmation link. Please check your email and
        click the link to verify your account.
      </p>

      <div className="mt-8 space-y-4">
        <Button variant="outline" className="w-full" asChild>
          <Link href="/login">Back to login</Link>
        </Button>

        <p className="text-small text-ink-faint">
          Didn&apos;t receive the email? Check your spam folder or{" "}
          <button className="text-brand-600 hover:underline">
            resend confirmation
          </button>
        </p>
      </div>
    </div>
  );
}
