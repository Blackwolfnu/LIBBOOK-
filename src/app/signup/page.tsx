import type { Metadata } from "next";
import Link from "next/link";
import { signup } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { BRAND_NAME } from "@/lib/brand";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: fill(dict.auth.createTitle, { brand: BRAND_NAME }) };
}

export default async function SignupPage() {
  const { dict } = await getI18n();

  return (
    <AuthShell
      eyebrow={dict.auth.joinEyebrow}
      title={dict.auth.createHeading}
      description={dict.auth.createLead}
      footer={
        <span>
          {dict.auth.alreadyHave} <Link href="/login">{dict.auth.signIn}</Link>
        </span>
      }
    >
      <AuthForm
        action={signup}
        submitLabel={dict.auth.createAccount}
        pendingLabel={dict.auth.creating}
        hideOnSuccess
        requireTerms
        fields={[
          { name: "fullName", label: dict.auth.fullName, autoComplete: "name" },
          { name: "email", label: dict.auth.email, type: "email", autoComplete: "email" },
          {
            name: "password",
            label: dict.auth.password,
            type: "password",
            autoComplete: "new-password",
            minLength: 8,
            placeholder: dict.auth.passwordHint,
          },
          {
            name: "confirmPassword",
            label: dict.auth.confirmPassword,
            type: "password",
            autoComplete: "new-password",
          },
        ]}
      />
    </AuthShell>
  );
}
