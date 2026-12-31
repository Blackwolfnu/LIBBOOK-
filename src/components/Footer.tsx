import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

export default function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <BrandLogo inverted />
        <span>Scan libraries. Find a seat. Track a title.</span>
      </div>
      <div className="footer-links">
        <Link href="/about">About</Link>
        <Link href="/contact">Contact us</Link>
        <Link href="/terms">Terms and Conditions</Link>
        <a href="https://openlibrary.org/" target="_blank" rel="noopener noreferrer">
          Covers from Open Library
        </a>
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
