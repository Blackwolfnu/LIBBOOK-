import type { Metadata } from "next";
import Link from "next/link";
import { signup } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: `Create account | ${BRAND_NAME}` };

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="JOIN BOOK-RADAR"
      title="Create your account"
      description="Use your email address. We'll send a link to confirm it."
      footer={
        <span>
          Already have an account? <Link href="/login">Sign in</Link>
        </span>
      }
    >
      <AuthForm
        action={signup}
        submitLabel="Create account"
        pendingLabel="Creating account..."
        hideOnSuccess
        requireTerms
        fields={[
          { name: "fullName", label: "Full name", autoComplete: "name" },
          { name: "email", label: "Email", type: "email", autoComplete: "email" },
          {
            name: "password",
            label: "Password",
            type: "password",
            autoComplete: "new-password",
            minLength: 8,
            placeholder: "At least 8 characters, letters and numbers",
          },
          {
            name: "confirmPassword",
            label: "Confirm password",
            type: "password",
            autoComplete: "new-password",
          },
        ]}
      />
    </AuthShell>
  );
}
