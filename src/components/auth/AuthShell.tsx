import type { ReactNode } from "react";
import Image from "next/image";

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
      <div className="auth-art" aria-hidden="true">
        <Image
          src="/brand/generated-auth.webp"
          alt=""
          width={864}
          height={1152}
          sizes="(max-width: 760px) 100vw, 55vw"
        />
      </div>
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
