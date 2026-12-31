"use server";

import { redirect } from "next/navigation";
import { getSiteUrl, safeNextPath } from "@/lib/auth";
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

function passwordProblem(password: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`;
  }
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    return "Password must contain at least one letter and one number.";
  }
  return null;
}

export async function signup(_state: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const fullName = text(formData, "fullName").trim();
  const email = text(formData, "email").trim().toLowerCase();
  const password = text(formData, "password");
  const confirmPassword = text(formData, "confirmPassword");
  const values = { email, fullName };

  if (fullName.length < 2) return { error: "Please enter your full name.", values };
  if (!EMAIL_PATTERN.test(email)) return { error: "Please enter a valid email address.", values };
  const problem = passwordProblem(password);
  if (problem) return { error: problem, values };
  if (password !== confirmPassword) return { error: "Passwords do not match.", values };
  if (text(formData, "acceptTerms") !== "on") {
    return { error: "Please agree to the Terms and Conditions.", values };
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
    return { error: "We couldn't create your account. Please try again.", values };
  }

  // Email confirmation disabled in Supabase: the user is signed in immediately.
  if (data.session) {
    redirect("/account");
  }

  // Confirmation required. The same message is shown for already-registered
  // emails so the form can't be used to discover who has an account.
  return {
    message: `Almost there! We sent a confirmation link to ${email}. Open it to activate your account.`,
  };
}

export async function login(_state: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = text(formData, "email").trim().toLowerCase();
  const password = text(formData, "password");
  const next = safeNextPath(text(formData, "next"), "/account");
  const values = { email };

  if (!EMAIL_PATTERN.test(email) || !password) {
    return { error: "Enter your email and password.", values };
  }
  if (text(formData, "acceptTerms") !== "on") {
    return { error: "Please agree to the Terms and Conditions.", values };
  }

  const supabase = await createAuthClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.code === "email_not_confirmed") {
      return {
        error: "Please confirm your email first. Check your inbox for the confirmation link.",
        values,
      };
    }
    return { error: "Invalid email or password.", values };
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
  const email = text(formData, "email").trim().toLowerCase();
  const values = { email };

  if (!EMAIL_PATTERN.test(email)) return { error: "Please enter a valid email address.", values };

  const supabase = await createAuthClient();
  const siteUrl = await getSiteUrl();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent("/reset-password")}`,
  });
  if (error) console.error("Password reset request failed:", error.message);

  // Always the same response, whether or not the account exists.
  return { message: "If an account exists for that email, a password reset link is on its way." };
}

export async function updatePassword(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const password = text(formData, "password");
  const confirmPassword = text(formData, "confirmPassword");

  const problem = passwordProblem(password);
  if (problem) return { error: problem };
  if (password !== confirmPassword) return { error: "Passwords do not match." };

  const supabase = await createAuthClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    return { error: "Your reset link has expired. Please request a new one." };
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    console.error("Password update failed:", error.message);
    return {
      error:
        error.code === "same_password"
          ? "Your new password must be different from the old one."
          : "We couldn't update your password. Please try again.",
    };
  }

  redirect("/account?updated=password");
}

export async function updateProfile(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const fullName = text(formData, "fullName").trim();
  const values = { fullName };

  if (fullName.length < 2) return { error: "Please enter your full name.", values };
  if (fullName.length > 100) return { error: "Name is too long.", values };

  const supabase = await createAuthClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login?next=%2Faccount");

  const { error } = await supabase.auth.updateUser({ data: { full_name: fullName } });
  if (error) {
    console.error("Profile update failed:", error.message);
    return { error: "We couldn't save your changes. Please try again.", values };
  }

  return { message: "Profile updated.", values };
}
