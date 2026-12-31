import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return {
    title: fill(dict.about.pageTitle, { brand: BRAND_NAME }),
    description: dict.about.metaDescription,
  };
}

export default async function AboutPage() {
  const user = await getCurrentUser();
  const { dict } = await getI18n();
  const displayName = user?.fullName || user?.email.split("@")[0];

  const features = [
    {
      eyebrow: dict.about.feature1Eyebrow,
      title: dict.about.feature1Title,
      text: dict.about.feature1Text,
      image: "/brand/feature-libraries.svg",
    },
    {
      eyebrow: dict.about.feature2Eyebrow,
      title: dict.about.feature2Title,
      text: dict.about.feature2Text,
      image: "/brand/feature-seats.svg",
    },
    {
      eyebrow: dict.about.feature3Eyebrow,
      title: dict.about.feature3Title,
      text: dict.about.feature3Text,
      image: "/brand/feature-books.svg",
    },
  ];

  const steps = [
    { number: "01", title: dict.about.step1Title, text: dict.about.step1Text },
    { number: "02", title: dict.about.step2Title, text: dict.about.step2Text },
    { number: "03", title: dict.about.step3Title, text: dict.about.step3Text },
  ];

  return (
    <article className="about-page">
      <section className="library-hero about-hero">
        <p className="eyebrow">{dict.about.eyebrow}</p>
        <h1>
          {dict.about.title}
          <br />
          <span>{dict.about.titleAccent}</span>
        </h1>
        <p className="library-place about-lead">{dict.about.lead}</p>
        <div className="about-hero-actions">
          <Link className="primary-btn" href="/#libraries">
            {dict.about.explore}
          </Link>
          {user ? (
            <Link className="secondary-btn about-secondary" href="/bookings">
              {dict.about.bookings}
            </Link>
          ) : (
            <Link className="secondary-btn about-secondary" href="/signup">
              {dict.about.createAccount}
            </Link>
          )}
        </div>
      </section>

      <section className="section about-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{dict.about.featuresEyebrow}</p>
            <h2>{dict.about.featuresTitle}</h2>
          </div>
          <p>{dict.about.featuresLead}</p>
        </div>
        <div className="cards">
          {features.map((feature) => (
            <article className="library-card" key={feature.title}>
              <Image
                className="feature-art"
                src={feature.image}
                alt=""
                width={72}
                height={72}
                unoptimized
              />
              <p className="eyebrow">{feature.eyebrow}</p>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-section about-split">
        <div>
          <p className="eyebrow">{dict.about.howEyebrow}</p>
          <h2>{dict.about.howTitle}</h2>
          <p className="muted">{dict.about.howLead}</p>
        </div>
        <ol className="about-steps">
          {steps.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section about-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{dict.about.accessEyebrow}</p>
            <h2>
              {user
                ? fill(dict.about.welcome, { name: displayName ? `, ${displayName}` : "" })
                : dict.about.guestAccess}
            </h2>
          </div>
          <p>{user ? dict.about.signedInLead : dict.about.guestLead}</p>
        </div>
        <div className="about-access">
          <article className="library-card">
            <p className="eyebrow">{dict.about.beforeEyebrow}</p>
            <h3>{dict.about.browseFreely}</h3>
            <ul>
              <li>{dict.about.guestItem1}</li>
              <li>{dict.about.guestItem2}</li>
              <li>{dict.about.guestItem3}</li>
              <li>{dict.about.guestItem4}</li>
            </ul>
            {!user ? (
              <Link className="directions-link" href="/login?next=/about">
                {dict.about.signInToBook}
              </Link>
            ) : null}
          </article>
          <article className="library-card">
            <p className="eyebrow">{dict.about.afterEyebrow}</p>
            <h3>{dict.about.reserveReview}</h3>
            <ul>
              <li>{dict.about.memberItem1}</li>
              <li>{dict.about.memberItem2}</li>
              <li>{dict.about.memberItem3}</li>
              <li>{dict.about.memberItem4}</li>
            </ul>
            {user ? (
              <Link className="directions-link" href="/account">
                {dict.about.openAccount}
              </Link>
            ) : (
              <Link className="directions-link" href="/signup">
                {dict.about.createAccount}
              </Link>
            )}
          </article>
        </div>
      </section>

      <section className="section about-section about-note">
        <p className="eyebrow">{dict.about.scopeEyebrow}</p>
        <h2>{dict.about.scopeTitle}</h2>
        <p className="muted">{dict.about.scopeText}</p>
        <div className="about-hero-actions">
          <Link className="primary-btn" href="/">
            {dict.about.backHome}
          </Link>
          <Link className="secondary-btn about-secondary" href="/contact">
            {dict.about.contactUs}
          </Link>
        </div>
      </section>

      <section className="section about-section about-note">
        <p className="eyebrow">{dict.about.contactEyebrow}</p>
        <h2>{dict.about.helpTitle}</h2>
        <p className="muted">
          {dict.about.emailBefore}
          <a className="contact-email" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          {dict.about.emailAfter}
        </p>
        <div className="about-hero-actions">
          <a className="primary-btn" href={CONTACT_MAILTO}>
            {dict.about.sendEmail}
          </a>
          <Link className="secondary-btn about-secondary" href="/contact">
            {dict.about.openContact}
          </Link>
        </div>
      </section>
    </article>
  );
}
