import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";
import { getI18n } from "@/lib/i18n/get-i18n";

export default async function Footer() {
  const { dict } = await getI18n();

  return (
    <footer>
      <div className="footer-brand">
        <BrandLogo inverted />
        <span>{dict.footer.tagline}</span>
      </div>
      <div className="footer-links">
        <Link href="/about">{dict.footer.about}</Link>
        <Link href="/contact">{dict.footer.contact}</Link>
        <Link href="/terms">{dict.footer.terms}</Link>
        <Link href="/privacy">{dict.footer.privacy}</Link>
        <a href="https://openlibrary.org/" target="_blank" rel="noopener noreferrer">
          {dict.footer.covers}
        </a>
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
