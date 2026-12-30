import type { Metadata } from "next";
import Link from "next/link";
import { requestPasswordReset } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: `Reset password | ${BRAND_NAME}` };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="ACCOUNT HELP"
      title="Reset your password"
      description="Enter your email and we'll send you a link to choose a new password."
      footer={
        <span>
          Remembered it? <Link href="/login">Back to sign in</Link>
        </span>
      }
    >
      <AuthForm
        action={requestPasswordReset}
        submitLabel="Send reset link"
        pendingLabel="Sending..."
        hideOnSuccess
        fields={[{ name: "email", label: "Email", type: "email", autoComplete: "email" }]}
      />
    </AuthShell>
  );
}
