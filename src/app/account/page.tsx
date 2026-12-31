import type { Metadata } from "next";
import Link from "next/link";
import { logout, updateProfile } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { requireUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";
import { localeTag } from "@/lib/i18n/locales";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: fill(dict.auth.accountTitle, { brand: BRAND_NAME }) };
}

export default async function AccountPage({ searchParams }: PageProps<"/account">) {
  const user = await requireUser("/account");
  const params = await searchParams;
  const passwordUpdated = params.updated === "password";
  const { locale, dict } = await getI18n();

  const memberSince = new Date(user.createdAt).toLocaleDateString(localeTag(locale), {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <AuthShell
      eyebrow={dict.auth.accountEyebrow}
      title={user.fullName ? fill(dict.auth.hello, { name: user.fullName }) : dict.auth.yourAccount}
      description={fill(dict.auth.signedInAs, { email: user.email, date: memberSince })}
      notice={passwordUpdated ? { kind: "success", text: dict.auth.passwordUpdated } : null}
      footer={
        <>
          <Link href="/bookings">{dict.auth.viewBookings}</Link>
          <Link href="/reset-password">{dict.auth.changePassword}</Link>
          <form action={logout}>
            <button type="submit" className="link-btn">
              {dict.auth.signOut}
            </button>
          </form>
        </>
      }
    >
      <AuthForm
        action={updateProfile}
        submitLabel={dict.auth.saveChanges}
        pendingLabel={dict.auth.saving}
        fields={[
          {
            name: "fullName",
            label: dict.auth.fullName,
            autoComplete: "name",
            defaultValue: user.fullName,
          },
          {
            name: "emailDisplay",
            label: dict.auth.email,
            type: "email",
            defaultValue: user.email,
            readOnly: true,
          },
        ]}
      />
    </AuthShell>
  );
}
