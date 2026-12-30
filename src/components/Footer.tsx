import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

export default function Footer() {
  return (
    <footer>
      <strong>LIBBOOK</strong>
      <span>Making library discovery simpler.</span>
      <div className="footer-links">
        <Link href="/about">About</Link>
        <Link href="/contact">Contact us</Link>
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
