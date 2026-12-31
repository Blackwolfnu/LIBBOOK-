import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return {
    title: fill(dict.contact.pageTitle, { brand: BRAND_NAME }),
    description: fill(dict.contact.metaDescription, { email: CONTACT_EMAIL }),
  };
}

export default async function ContactPage() {
  const user = await getCurrentUser();
  const { dict } = await getI18n();

  return (
    <article className="about-page">
      <section className="library-hero about-hero">
        <p className="eyebrow">{dict.contact.eyebrow}</p>
        <h1>
          {dict.contact.title}
          <br />
          <span>{dict.contact.titleAccent}</span>
        </h1>
        <p className="library-place about-lead">{dict.contact.lead}</p>
        <div className="about-hero-actions">
          <a className="primary-btn" href={CONTACT_MAILTO}>
            {fill(dict.contact.emailBrand, { email: CONTACT_EMAIL })}
          </a>
          <Link className="secondary-btn about-secondary" href="/about">
            {dict.contact.about}
          </Link>
          <Link className="secondary-btn about-secondary" href="/terms">
            {dict.contact.terms}
          </Link>
          <Link className="secondary-btn about-secondary" href="/privacy">
            {dict.contact.privacy}
          </Link>
        </div>
      </section>

      <section className="section about-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{dict.contact.touchEyebrow}</p>
            <h2>{dict.contact.detailsTitle}</h2>
          </div>
          <p>{dict.contact.detailsLead}</p>
        </div>
        <div className="about-access">
          <article className="library-card contact-card">
            <p className="eyebrow">{dict.contact.emailEyebrow}</p>
            <h3>{dict.contact.writeTitle}</h3>
            <p>{dict.contact.writeText}</p>
            <a className="contact-email" href={CONTACT_MAILTO}>
              {CONTACT_EMAIL}
            </a>
            <a className="primary-btn contact-mail-btn" href={CONTACT_MAILTO}>
              {dict.contact.sendEmail}
            </a>
          </article>
          <article className="library-card">
            <p className="eyebrow">{dict.contact.includeEyebrow}</p>
            <h3>{dict.contact.replyTitle}</h3>
            <ul className="contact-list">
              <li>{dict.contact.include1}</li>
              <li>{dict.contact.include2}</li>
              <li>{dict.contact.include3}</li>
            </ul>
            {user ? (
              <Link className="directions-link" href="/account">
                {dict.contact.openAccount}
              </Link>
            ) : (
              <Link className="directions-link" href="/login?next=/contact">
                {dict.contact.signIn}
              </Link>
            )}
          </article>
        </div>
      </section>
    </article>
  );
}
