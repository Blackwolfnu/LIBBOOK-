import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

export const metadata: Metadata = {
  title: `About | ${BRAND_NAME}`,
  description:
    "Learn how Book-Radar helps you discover libraries in Tirupati and Chittoor, check seats and books, and keep a booking history.",
};

const features = [
  {
    eyebrow: "DISCOVER",
    title: "Find nearby libraries",
    text: "Search Tirupati Regional Library, Tirupati Central Library, and Chittoor District Central Library by name or city, then open directions.",
    image: "/brand/feature-libraries.svg",
  },
  {
    eyebrow: "PLAN YOUR VISIT",
    title: "Check seats and books",
    text: "See sample seat availability and look up titles by book name or author before you travel.",
    image: "/brand/feature-seats.svg",
  },
  {
    eyebrow: "YOUR ACTIVITY",
    title: "Book and keep a history",
    text: "Sign in to reserve a seat or a book, then review current bookings and past visits with times.",
    image: "/brand/feature-books.svg",
  },
];

const steps = [
  {
    number: "01",
    title: "Browse without an account",
    text: "Search libraries, check seats, and look up books as a guest.",
  },
  {
    number: "02",
    title: "Sign in to reserve",
    text: "Create an account to book an available seat or reserve a copy.",
  },
  {
    number: "03",
    title: "Review your bookings",
    text: "Open My bookings to see current reservations and full history.",
  },
];

export default async function AboutPage() {
  const user = await getCurrentUser();
  const displayName = user?.fullName || user?.email.split("@")[0];

  return (
    <article className="about-page">
      <section className="library-hero about-hero">
        <p className="eyebrow">ABOUT BOOK-RADAR</p>
        <h1>
          Scan the shelves.
          <br />
          <span>Find your next visit.</span>
        </h1>
        <p className="library-place about-lead">
          Book-Radar helps readers in Tirupati and Chittoor find a library, check a seat or a title,
          and keep track of bookings in one calm place.
        </p>
        <div className="about-hero-actions">
          <Link className="primary-btn" href="/#libraries">
            Explore libraries
          </Link>
          {user ? (
            <Link className="secondary-btn about-secondary" href="/bookings">
              My bookings
            </Link>
          ) : (
            <Link className="secondary-btn about-secondary" href="/signup">
              Create an account
            </Link>
          )}
        </div>
      </section>

      <section className="section about-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT YOU CAN DO</p>
            <h2>One place for libraries, seats, and books</h2>
          </div>
          <p>Search libraries, check availability, and keep a booking history.</p>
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
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Start as a guest. Sign in when you are ready.</h2>
          <p className="muted">
            You can use Book-Radar before creating an account. Signing in unlocks reservations and a
            personal booking history.
          </p>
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
            <p className="eyebrow">YOUR ACCESS</p>
            <h2>{user ? `Welcome back${displayName ? `, ${displayName}` : ""}` : "Guest and member access"}</h2>
          </div>
          <p>
            {user
              ? "You are signed in, so booking and history tools are ready to use."
              : "Sign in when you want to reserve a seat or a book."}
          </p>
        </div>
        <div className="about-access">
          <article className="library-card">
            <p className="eyebrow">BEFORE SIGNING IN</p>
            <h3>Browse freely</h3>
            <ul>
              <li>Search libraries by name or city</li>
              <li>Open Google Maps directions</li>
              <li>View sample seat availability</li>
              <li>Search books by title or author</li>
            </ul>
            {!user ? (
              <Link className="directions-link" href="/login?next=/about">
                Sign in to book
              </Link>
            ) : null}
          </article>
          <article className="library-card">
            <p className="eyebrow">AFTER SIGNING IN</p>
            <h3>Reserve and review</h3>
            <ul>
              <li>Book an available seat</li>
              <li>Reserve an available book</li>
              <li>See current bookings and full history</li>
              <li>Manage your account details</li>
            </ul>
            {user ? (
              <Link className="directions-link" href="/account">
                Open my account
              </Link>
            ) : (
              <Link className="directions-link" href="/signup">
                Create an account
              </Link>
            )}
          </article>
        </div>
      </section>

      <section className="section about-section about-note">
        <p className="eyebrow">PROJECT SCOPE</p>
        <h2>Real places, sample availability</h2>
        <p className="muted">
          Library names, addresses, and map pins are the real public libraries in Tirupati and
          Chittoor. Seat counts and book copies are sample data for this demo. Book-Radar does not
          connect to a live library catalogue.
        </p>
        <div className="about-hero-actions">
          <Link className="primary-btn" href="/">
            Back to home
          </Link>
          <Link className="secondary-btn about-secondary" href="/contact">
            Contact us
          </Link>
        </div>
      </section>

      <section className="section about-section about-note">
        <p className="eyebrow">CONTACT US</p>
        <h2>Need help with Book-Radar?</h2>
        <p className="muted">
          Email us at{" "}
          <a className="contact-email" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <div className="about-hero-actions">
          <a className="primary-btn" href={CONTACT_MAILTO}>
            Send an email
          </a>
          <Link className="secondary-btn about-secondary" href="/contact">
            Open contact page
          </Link>
        </div>
      </section>
    </article>
  );
}
