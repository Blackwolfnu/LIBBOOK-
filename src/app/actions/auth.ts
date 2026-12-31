"use server";

import { redirect } from "next/navigation";
import { getSiteUrl, safeNextPath } from "@/lib/auth";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";
import { createAuthClient } from "@/lib/supabase/auth-server";

export type AuthFormState = {
  error?: string;
  message?: string;
  /** Echoed back so inputs keep their value after a failed submit. */
  values?: { email?: string; fullName?: string };
} | undefined;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function passwordProblem(
  password: string,
  dict: Awaited<ReturnType<typeof getI18n>>["dict"],
): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return fill(dict.auth.passwordShort, { count: MIN_PASSWORD_LENGTH });
  }
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    return dict.auth.passwordMix;
  }
  return null;
}

export async function signup(_state: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const { dict } = await getI18n();
  const fullName = text(formData, "fullName").trim();
  const email = text(formData, "email").trim().toLowerCase();
  const password = text(formData, "password");
  const confirmPassword = text(formData, "confirmPassword");
  const values = { email, fullName };

  if (fullName.length < 2) return { error: dict.auth.nameRequired, values };
  if (!EMAIL_PATTERN.test(email)) return { error: dict.auth.emailInvalid, values };
  const problem = passwordProblem(password, dict);
  if (problem) return { error: problem, values };
  if (password !== confirmPassword) return { error: dict.auth.passwordMismatch, values };
  if (text(formData, "acceptTerms") !== "on") {
    return { error: dict.auth.agreeRequired, values };
  }

  const supabase = await createAuthClient();
  const siteUrl = await getSiteUrl();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent("/account")}`,
    },
  });

  if (error) {
    console.error("Sign-up failed:", error.message);
    return { error: dict.auth.signupFailed, values };
  }

  // Email confirmation disabled in Supabase: the user is signed in immediately.
  if (data.session) {
    redirect("/account");
  }

  // Confirmation required. The same message is shown for already-registered
  // emails so the form can't be used to discover who has an account.
  return {
    message: fill(dict.auth.confirmSent, { email }),
  };
}

export async function login(_state: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const { dict } = await getI18n();
  const email = text(formData, "email").trim().toLowerCase();
  const password = text(formData, "password");
  const next = safeNextPath(text(formData, "next"), "/account");
  const values = { email };

  if (!EMAIL_PATTERN.test(email) || !password) {
    return { error: dict.auth.loginMissing, values };
  }
  if (text(formData, "acceptTerms") !== "on") {
    return { error: dict.auth.agreeRequired, values };
  }

  const supabase = await createAuthClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.code === "email_not_confirmed") {
      return {
        error: dict.auth.confirmEmail,
        values,
      };
    }
    return { error: dict.auth.invalidLogin, values };
  }

  redirect(next);
}

export async function logout() {
  const supabase = await createAuthClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function requestPasswordReset(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { dict } = await getI18n();
  const email = text(formData, "email").trim().toLowerCase();
  const values = { email };

  if (!EMAIL_PATTERN.test(email)) return { error: dict.auth.emailInvalid, values };

  const supabase = await createAuthClient();
  const siteUrl = await getSiteUrl();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent("/reset-password")}`,
  });
  if (error) console.error("Password reset request failed:", error.message);

  // Always the same response, whether or not the account exists.
  return { message: dict.auth.resetSent };
}

export async function updatePassword(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { dict } = await getI18n();
  const password = text(formData, "password");
  const confirmPassword = text(formData, "confirmPassword");

  const problem = passwordProblem(password, dict);
  if (problem) return { error: problem };
  if (password !== confirmPassword) return { error: dict.auth.passwordMismatch };

  const supabase = await createAuthClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    return { error: dict.auth.resetExpiredError };
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    console.error("Password update failed:", error.message);
    return {
      error: error.code === "same_password" ? dict.auth.samePassword : dict.auth.passwordUpdateFailed,
    };
  }

  redirect("/account?updated=password");
}

export async function updateProfile(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { dict } = await getI18n();
  const fullName = text(formData, "fullName").trim();
  const values = { fullName };

  if (fullName.length < 2) return { error: dict.auth.nameRequired, values };
  if (fullName.length > 100) return { error: dict.auth.nameTooLong, values };

  const supabase = await createAuthClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login?next=%2Faccount");

  const { error } = await supabase.auth.updateUser({ data: { full_name: fullName } });
  if (error) {
    console.error("Profile update failed:", error.message);
    return { error: dict.auth.profileFailed, values };
  }

  return { message: dict.auth.profileUpdated, values };
}
