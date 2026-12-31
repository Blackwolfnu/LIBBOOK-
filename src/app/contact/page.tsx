import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

export const metadata: Metadata = {
  title: `Contact us | ${BRAND_NAME}`,
  description: `Contact Book-Radar at ${CONTACT_EMAIL} for questions about libraries, seats, books, or your account.`,
};

export default async function ContactPage() {
  const user = await getCurrentUser();

  return (
    <article className="about-page">
      <section className="library-hero about-hero">
        <p className="eyebrow">CONTACT US</p>
        <h1>
          We are here
          <br />
          <span>to help.</span>
        </h1>
        <p className="library-place about-lead">
          Questions about libraries, seats, books, or your Book-Radar account? Write to us and we will
          get back to you.
        </p>
        <div className="about-hero-actions">
          <a className="primary-btn" href={CONTACT_MAILTO}>
            Email {CONTACT_EMAIL}
          </a>
          <Link className="secondary-btn about-secondary" href="/about">
            About Book-Radar
          </Link>
          <Link className="secondary-btn about-secondary" href="/terms">
            Terms and Conditions
          </Link>
        </div>
      </section>

      <section className="section about-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Contact details</h2>
          </div>
          <p>Reach us by email for support, feedback, or account questions.</p>
        </div>
        <div className="about-access">
          <article className="library-card contact-card">
            <p className="eyebrow">EMAIL</p>
            <h3>Write to Book-Radar</h3>
            <p>Use this address for support, feedback, or account questions.</p>
            <a className="contact-email" href={CONTACT_MAILTO}>
              {CONTACT_EMAIL}
            </a>
            <a className="primary-btn contact-mail-btn" href={CONTACT_MAILTO}>
              Send an email
            </a>
          </article>
          <article className="library-card">
            <p className="eyebrow">WHAT TO INCLUDE</p>
            <h3>Help us reply faster</h3>
            <ul className="contact-list">
              <li>The library name, if your question is about a visit</li>
              <li>The book title or seat number, if a booking looks wrong</li>
              <li>The email on your Book-Radar account, if you are signed in</li>
            </ul>
            {user ? (
              <Link className="directions-link" href="/account">
                Open my account
              </Link>
            ) : (
              <Link className="directions-link" href="/login?next=/contact">
                Sign in to your account
              </Link>
            )}
          </article>
        </div>
      </section>
    </article>
  );
}
