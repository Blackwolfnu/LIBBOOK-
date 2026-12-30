import type { Metadata } from "next";
import Link from "next/link";
import { logout, updateProfile } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { requireUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: `My account | ${BRAND_NAME}` };

export default async function AccountPage({ searchParams }: PageProps<"/account">) {
  const user = await requireUser("/account");
  const params = await searchParams;
  const passwordUpdated = params.updated === "password";

  const memberSince = new Date(user.createdAt).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <AuthShell
      eyebrow="MY ACCOUNT"
      title={user.fullName ? `Hello, ${user.fullName}` : "Your account"}
      description={`Signed in as ${user.email} · Member since ${memberSince}`}
      notice={passwordUpdated ? { kind: "success", text: "Your password was updated." } : null}
      footer={
        <>
          <Link href="/bookings">View my bookings</Link>
          <Link href="/reset-password">Change password</Link>
          <form action={logout}>
            <button type="submit" className="link-btn">
              Sign out
            </button>
          </form>
        </>
      }
    >
      <AuthForm
        action={updateProfile}
        submitLabel="Save changes"
        pendingLabel="Saving..."
        fields={[
          {
            name: "fullName",
            label: "Full name",
            autoComplete: "name",
            defaultValue: user.fullName,
          },
          {
            name: "emailDisplay",
            label: "Email",
            type: "email",
            defaultValue: user.email,
            readOnly: true,
          },
        ]}
      />
    </AuthShell>
  );
}
