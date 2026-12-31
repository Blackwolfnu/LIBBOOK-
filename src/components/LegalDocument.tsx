import Link from "next/link";
import { fill } from "@/lib/i18n/fill";
import type { LegalDocument as LegalDocumentData } from "@/lib/i18n/legal";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

type LegalDocumentProps = {
  document: LegalDocumentData;
  date: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  tocEyebrow: string;
  emailLabel: string;
  endSecondaryHref: string;
  endSecondaryLabel: string;
};

export default function LegalDocument({
  document,
  date,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  tocEyebrow,
  emailLabel,
  endSecondaryHref,
  endSecondaryLabel,
}: LegalDocumentProps) {
  return (
    <article className="about-page terms-page">
      <section className="library-hero about-hero">
        <p className="eyebrow">{document.eyebrow}</p>
        <h1>
          {document.title}
          <br />
          <span>{document.titleAccent}</span>
        </h1>
        <p className="library-place about-lead">{fill(document.lead, { date })}</p>
        <div className="about-hero-actions">
          <Link className="primary-btn" href={primaryHref}>
            {primaryLabel}
          </Link>
          <Link className="secondary-btn about-secondary" href={secondaryHref}>
            {secondaryLabel}
          </Link>
        </div>
      </section>

      <section className="section about-section terms-layout">
        <nav className="terms-toc" aria-label={document.tocLabel}>
          <p className="eyebrow">{tocEyebrow}</p>
          <ol>
            {document.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="terms-body">
          {document.sections.map((section) => (
            <section id={section.id} className="terms-section" key={section.id}>
              <h2>{section.title}</h2>
              {section.blocks.map((block, index) => {
                if (block.type === "p") {
                  return <p key={index}>{block.text}</p>;
                }
                if (block.type === "ul") {
                  return (
                    <ul key={index}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={index}>
                    {block.parts.map((part, partIndex) => {
                      if (part.kind === "text") return <span key={partIndex}>{part.text}</span>;
                      if (part.kind === "email") {
                        return (
                          <a className="contact-email" href={CONTACT_MAILTO} key={partIndex}>
                            {CONTACT_EMAIL}
                          </a>
                        );
                      }
                      return (
                        <Link href={part.href} key={partIndex}>
                          {part.text}
                        </Link>
                      );
                    })}
                  </p>
                );
              })}
              {section.id === "contact" ? (
                <div className="about-hero-actions">
                  <a className="primary-btn" href={CONTACT_MAILTO}>
                    {emailLabel}
                  </a>
                  <Link className="secondary-btn about-secondary" href={endSecondaryHref}>
                    {endSecondaryLabel}
                  </Link>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </section>
    </article>
  );
}
