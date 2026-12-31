import type { Metadata } from "next";
import Link from "next/link";
import { requestPasswordReset } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { BRAND_NAME } from "@/lib/brand";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: fill(dict.auth.resetTitle, { brand: BRAND_NAME }) };
}

export default async function ForgotPasswordPage() {
  const { dict } = await getI18n();

  return (
    <AuthShell
      eyebrow={dict.auth.helpEyebrow}
      title={dict.auth.resetHeading}
      description={dict.auth.resetLead}
      footer={
        <span>
          {dict.auth.remembered} <Link href="/login">{dict.auth.backToSignIn}</Link>
        </span>
      }
    >
      <AuthForm
        action={requestPasswordReset}
        submitLabel={dict.auth.sendReset}
        pendingLabel={dict.auth.sending}
        hideOnSuccess
        fields={[{ name: "email", label: dict.auth.email, type: "email", autoComplete: "email" }]}
      />
    </AuthShell>
  );
}
