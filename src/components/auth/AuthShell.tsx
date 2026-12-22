import type { ReactNode } from "react";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description?: string;
  notice?: { kind: "error" | "success"; text: string } | null;
  children: ReactNode;
  footer?: ReactNode;
};

export default function AuthShell({
  eyebrow,
  title,
  description,
  notice,
  children,
  footer,
}: AuthShellProps) {
  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="auth-title">{title}</h1>
        {description ? <p className="muted">{description}</p> : null}
        {notice ? (
          <p
            className={`auth-message ${notice.kind}`}
            role={notice.kind === "error" ? "alert" : "status"}
          >
            {notice.text}
          </p>
        ) : null}
        {children}
        {footer ? <div className="auth-footer">{footer}</div> : null}
      </div>
    </section>
  );
}
