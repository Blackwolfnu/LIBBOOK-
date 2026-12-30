import type { Metadata } from "next";
import Link from "next/link";
import { updatePassword } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { getCurrentUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: `Choose a new password | ${BRAND_NAME}` };

export default async function ResetPasswordPage() {
  // Arrive here from the emailed reset link, which signs the user in briefly.
  const user = await getCurrentUser();

  if (!user) {
    return (
      <AuthShell
        eyebrow="ACCOUNT HELP"
        title="Link expired"
        description="This password reset link is invalid or has expired."
        footer={<Link href="/forgot-password">Request a new link</Link>}
      >
        {null}
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="ACCOUNT HELP"
      title="Choose a new password"
      description={`Setting a new password for ${user.email}.`}
    >
      <AuthForm
        action={updatePassword}
        submitLabel="Update password"
        pendingLabel="Updating..."
        fields={[
          {
            name: "password",
            label: "New password",
            type: "password",
            autoComplete: "new-password",
            minLength: 8,
          },
          {
            name: "confirmPassword",
            label: "Confirm new password",
            type: "password",
            autoComplete: "new-password",
          },
        ]}
      />
    </AuthShell>
  );
}
