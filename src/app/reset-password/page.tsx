import type { Metadata } from "next";
import Link from "next/link";
import { updatePassword } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { getCurrentUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: fill(dict.auth.newPasswordTitle, { brand: BRAND_NAME }) };
}

export default async function ResetPasswordPage() {
  // Arrive here from the emailed reset link, which signs the user in briefly.
  const user = await getCurrentUser();
  const { dict } = await getI18n();

  if (!user) {
    return (
      <AuthShell
        eyebrow={dict.auth.helpEyebrow}
        title={dict.auth.linkExpired}
        description={dict.auth.resetExpired}
        footer={<Link href="/forgot-password">{dict.auth.requestNew}</Link>}
      >
        {null}
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow={dict.auth.helpEyebrow}
      title={dict.auth.choosePassword}
      description={fill(dict.auth.settingPassword, { email: user.email })}
    >
      <AuthForm
        action={updatePassword}
        submitLabel={dict.auth.updatePassword}
        pendingLabel={dict.auth.updating}
        fields={[
          {
            name: "password",
            label: dict.auth.newPassword,
            type: "password",
            autoComplete: "new-password",
            minLength: 8,
          },
          {
            name: "confirmPassword",
            label: dict.auth.confirmNewPassword,
            type: "password",
            autoComplete: "new-password",
          },
        ]}
      />
    </AuthShell>
  );
}
