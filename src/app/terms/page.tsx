import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_NAME } from "@/lib/brand";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

export const metadata: Metadata = {
  title: `Terms and Conditions | ${BRAND_NAME}`,
  description:
    "Read the Book-Radar terms for browsing libraries, creating an account, and reserving sample seats and books.",
};

const LAST_UPDATED = "31 December 2026";

const sections = [
  { id: "agreement", title: "1. Agreement" },
  { id: "service", title: "2. The service" },
  { id: "demo", title: "3. Demo data" },
  { id: "guest", title: "4. Guest use" },
  { id: "accounts", title: "5. Accounts" },
  { id: "bookings", title: "6. Bookings" },
  { id: "conduct", title: "7. Acceptable use" },
  { id: "third-parties", title: "8. Third-party services" },
  { id: "ip", title: "9. Intellectual property" },
  { id: "privacy", title: "10. Account data" },
  { id: "disclaimer", title: "11. Disclaimer" },
  { id: "liability", title: "12. Limitation of liability" },
  { id: "changes", title: "13. Changes" },
  { id: "law", title: "14. Governing law" },
  { id: "contact", title: "15. Contact" },
];

export default function TermsPage() {
  return (
    <article className="about-page terms-page">
      <section className="library-hero about-hero">
        <p className="eyebrow">TERMS AND CONDITIONS</p>
        <h1>
          Using Book-Radar
          <br />
          <span>fairly and clearly.</span>
        </h1>
        <p className="library-place about-lead">
          These terms explain how you may use Book-Radar to browse libraries, create an account, and
          reserve sample seats and books. Last updated {LAST_UPDATED}.
        </p>
        <div className="about-hero-actions">
          <Link className="primary-btn" href="/signup">
            Back to create account
          </Link>
          <Link className="secondary-btn about-secondary" href="/contact">
            Contact us
          </Link>
        </div>
      </section>

      <section className="section about-section terms-layout">
        <nav className="terms-toc" aria-label="Terms contents">
          <p className="eyebrow">ON THIS PAGE</p>
          <ol>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="terms-body">
          <section id="agreement" className="terms-section">
            <h2>1. Agreement</h2>
            <p>
              By opening Book-Radar, creating an account, or making a booking, you agree to these
              Terms and Conditions. If you do not agree, please stop using the service.
            </p>
            <p>
              You must be able to form a binding agreement to create an account. If you are under 18,
              use Book-Radar only with a parent or guardian.
            </p>
          </section>

          <section id="service" className="terms-section">
            <h2>2. The service</h2>
            <p>
              Book-Radar helps readers in Tirupati and Chittoor find public libraries, check sample
              seat availability, look up titles, and keep a personal booking history. Features may
              change as the project develops.
            </p>
            <p>
              Library names, addresses, opening hours, and map pins refer to real public libraries.
              Seat counts, book copies, and in-app reservations are part of this application and are
              not an official library system.
            </p>
          </section>

          <section id="demo" className="terms-section">
            <h2>3. Demo data</h2>
            <p>
              Book-Radar does not connect to a live library catalogue. Availability shown in the app
              is sample data for this demo. A seat or book that appears available here may not be
              available at the library itself.
            </p>
            <p>
              Always confirm opening hours, seating, and book availability with the library before
              you travel or rely on a reservation.
            </p>
          </section>

          <section id="guest" className="terms-section">
            <h2>4. Guest use</h2>
            <p>You can use Book-Radar as a guest to:</p>
            <ul>
              <li>Search libraries by name or city</li>
              <li>Open map directions</li>
              <li>View sample seat availability</li>
              <li>Search books by title or author</li>
            </ul>
            <p>Reserving a seat or a book, and viewing booking history, requires a signed-in account.</p>
          </section>

          <section id="accounts" className="terms-section">
            <h2>5. Accounts</h2>
            <p>
              To create an account you provide a full name, email address, and password. You are
              responsible for keeping your password private and for activity on your account.
            </p>
            <p>
              Use a valid email address that you control. We may send a confirmation link, password
              reset link, or account-related messages to that address.
            </p>
            <p>
              We may suspend or close an account that is used to abuse the service, impersonate
              someone else, or break these terms.
            </p>
          </section>

          <section id="bookings" className="terms-section">
            <h2>6. Bookings</h2>
            <p>
              A signed-in user may reserve an available sample seat or book. You can review current
              bookings and past activity on My bookings, and you can cancel a seat booking or return
              a reserved book from that page.
            </p>
            <ul>
              <li>A booking in Book-Radar is not a guaranteed seat or hold at the physical library.</li>
              <li>Only book seats and titles you intend to use in this demo.</li>
              <li>Do not create repeated bookings to block other users from sample availability.</li>
              <li>Availability can change if another signed-in user books the same item first.</li>
            </ul>
          </section>

          <section id="conduct" className="terms-section">
            <h2>7. Acceptable use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Attempt to access another person&apos;s account or bookings</li>
              <li>Interfere with the app, its APIs, or its hosting</li>
              <li>Scrape, overload, or reverse engineer the service except as allowed by law</li>
              <li>Submit false account details or use the service for unlawful activity</li>
              <li>Copy the app or its content for a competing service without permission</li>
            </ul>
          </section>

          <section id="third-parties" className="terms-section">
            <h2>8. Third-party services</h2>
            <p>
              Book-Radar uses third-party services, including Supabase for accounts and data, Google
              Maps for directions, and Open Library for some book covers. Those services have their
              own terms and privacy practices.
            </p>
            <p>
              Cover images may be copyrighted by their rights holders. Open Library availability does
              not grant a licence to reuse those images. Covers may not match the exact edition held
              by a library.
            </p>
          </section>

          <section id="ip" className="terms-section">
            <h2>9. Intellectual property</h2>
            <p>
              The Book-Radar name, interface, original graphics, and application code belong to the
              project owner, except for third-party content such as library names, map data, and book
              covers. You may use the app for personal, non-commercial library discovery.
            </p>
          </section>

          <section id="privacy" className="terms-section">
            <h2>10. Account data</h2>
            <p>
              Book-Radar stores the details needed to run accounts and bookings: your name, email
              address, password hash through the authentication provider, and booking history with
              times. We use this information to sign you in, show your reservations, and respond to
              support requests.
            </p>
            <p>
              Do not share your password. If you want help with your account, email us from the
              address on the account where possible.
            </p>
          </section>

          <section id="disclaimer" className="terms-section">
            <h2>11. Disclaimer</h2>
            <p>
              Book-Radar is provided as a demonstration service. We do not warrant that library
              details, sample availability, maps, or covers are complete, current, or error-free. Use
              the app as a planning aid, and confirm important details with the library.
            </p>
          </section>

          <section id="liability" className="terms-section">
            <h2>12. Limitation of liability</h2>
            <p>
              To the extent allowed by law, Book-Radar and its operators are not liable for travel
              based on sample availability, missed library visits, lost data, or indirect losses
              arising from use of the app. Nothing in these terms limits liability that cannot be
              limited under applicable law.
            </p>
          </section>

          <section id="changes" className="terms-section">
            <h2>13. Changes</h2>
            <p>
              We may update these terms as the service changes. The date at the top of this page
              shows the latest version. Continued use of Book-Radar after an update means you accept
              the revised terms.
            </p>
          </section>

          <section id="law" className="terms-section">
            <h2>14. Governing law</h2>
            <p>
              These terms are governed by the laws of India. Courts in Andhra Pradesh have
              jurisdiction over disputes arising from Book-Radar, unless a mandatory law says
              otherwise.
            </p>
          </section>

          <section id="contact" className="terms-section">
            <h2>15. Contact</h2>
            <p>
              Questions about these terms can be sent to{" "}
              <a className="contact-email" href={CONTACT_MAILTO}>
                {CONTACT_EMAIL}
              </a>
              . You can also use the{" "}
              <Link href="/contact">contact page</Link>.
            </p>
            <div className="about-hero-actions">
              <a className="primary-btn" href={CONTACT_MAILTO}>
                Email {CONTACT_EMAIL}
              </a>
              <Link className="secondary-btn about-secondary" href="/about">
                About Book-Radar
              </Link>
            </div>
          </section>
        </div>
      </section>
    </article>
  );
}
