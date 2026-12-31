import type { Metadata } from "next";
import Link from "next/link";
import { login } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { safeNextPath } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: fill(dict.auth.signInTitle, { brand: BRAND_NAME }) };
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const rawNext = Array.isArray(params.next) ? params.next[0] : params.next;
  const next = safeNextPath(rawNext, "/account");
  const linkError = params.error === "link_invalid";
  const { dict } = await getI18n();

  return (
    <AuthShell
      eyebrow={dict.auth.welcomeEyebrow}
      title={dict.auth.signInHeading}
      description={dict.auth.signInLead}
      notice={
        linkError
          ? {
              kind: "error",
              text: dict.auth.linkInvalid,
            }
          : null
      }
      footer={
        <>
          <Link href="/forgot-password">{dict.auth.forgot}</Link>
          <span>
            {dict.auth.newHere} <Link href="/signup">{dict.auth.createAccount}</Link>
          </span>
        </>
      }
    >
      <AuthForm
        action={login}
        submitLabel={dict.auth.signIn}
        pendingLabel={dict.auth.signingIn}
        hidden={{ next }}
        requireTerms
        fields={[
          { name: "email", label: dict.auth.email, type: "email", autoComplete: "email" },
          {
            name: "password",
            label: dict.auth.password,
            type: "password",
            autoComplete: "current-password",
          },
        ]}
      />
    </AuthShell>
  );
}
