import type { Metadata } from "next";
import Link from "next/link";
import { login } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";
import AuthShell from "@/components/auth/AuthShell";
import { safeNextPath } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in | LIBBOOK" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const rawNext = Array.isArray(params.next) ? params.next[0] : params.next;
  const next = safeNextPath(rawNext, "/account");
  const linkError = params.error === "link_invalid";

  return (
    <AuthShell
      eyebrow="WELCOME BACK"
      title="Sign in"
      description="Sign in to manage your LIBBOOK account."
      notice={
        linkError
          ? {
              kind: "error",
              text: "That link is invalid or has expired. Please sign in or request a new one.",
            }
          : null
      }
      footer={
        <>
          <Link href="/forgot-password">Forgot your password?</Link>
          <span>
            New to LIBBOOK? <Link href="/signup">Create an account</Link>
          </span>
        </>
      }
    >
      <AuthForm
        action={login}
        submitLabel="Sign in"
        pendingLabel="Signing in..."
        hidden={{ next }}
        fields={[
          { name: "email", label: "Email", type: "email", autoComplete: "email" },
          {
            name: "password",
            label: "Password",
            type: "password",
            autoComplete: "current-password",
          },
        ]}
      />
    </AuthShell>
  );
}
