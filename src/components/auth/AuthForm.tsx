"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthFormState } from "@/app/actions/auth";
import { useI18n } from "@/components/i18n/LocaleProvider";

export type AuthField = {
  name: string;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  minLength?: number;
  /** Prefill (used when state has no echoed value yet). */
  defaultValue?: string;
  readOnly?: boolean;
};

type AuthFormProps = {
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  fields: AuthField[];
  submitLabel: string;
  pendingLabel?: string;
  /** Extra values posted with the form (e.g. the post-login redirect). */
  hidden?: Record<string, string>;
  /** Hide the form once a success message is shown (e.g. "check your email"). */
  hideOnSuccess?: boolean;
  /** Require agreement to the Terms and Conditions and Privacy Disclaimer before submit. */
  requireTerms?: boolean;
};

export default function AuthForm({
  action,
  fields,
  submitLabel,
  pendingLabel,
  hidden,
  hideOnSuccess = false,
  requireTerms = false,
}: AuthFormProps) {
  const { dict } = useI18n();
  const [state, formAction, pending] = useActionState(action, undefined);
  const waitLabel = pendingLabel ?? dict.auth.pleaseWait;

  if (hideOnSuccess && state?.message) {
    return (
      <p className="auth-message success" role="status">
        {state.message}
      </p>
    );
  }

  return (
    <form action={formAction} className="auth-form" noValidate>
      {Object.entries(hidden ?? {}).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}

      {fields.map((field) => {
        const echoed = state?.values?.[field.name as keyof NonNullable<AuthFormState>["values"]];
        return (
          <div className="auth-field" key={field.name}>
            <label htmlFor={`auth-${field.name}`}>{field.label}</label>
            <input
              id={`auth-${field.name}`}
              name={field.name}
              type={field.type ?? "text"}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              minLength={field.minLength}
              defaultValue={echoed ?? field.defaultValue}
              readOnly={field.readOnly}
              required={!field.readOnly}
            />
          </div>
        );
      })}

      {requireTerms ? (
        <div className="auth-terms">
          <input
            id="auth-acceptTerms"
            type="checkbox"
            name="acceptTerms"
            value="on"
            required
            aria-label={dict.auth.agreeAria}
          />
          <span>
            <label htmlFor="auth-acceptTerms">{dict.auth.agreeBefore}</label>
            <Link href="/terms">{dict.auth.terms}</Link>
            <label htmlFor="auth-acceptTerms">{dict.auth.agreeAnd}</label>
            <Link href="/privacy">{dict.auth.privacy}</Link>
          </span>
        </div>
      ) : null}

      {state?.error ? (
        <p className="auth-message error" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.message ? (
        <p className="auth-message success" role="status">
          {state.message}
        </p>
      ) : null}

      <button type="submit" disabled={pending}>
        {pending ? waitLabel : submitLabel}
      </button>
    </form>
  );
}
