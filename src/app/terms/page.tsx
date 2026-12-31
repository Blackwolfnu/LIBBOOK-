import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { BRAND_NAME } from "@/lib/brand";
import { CONTACT_EMAIL } from "@/lib/contact";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";
import { getTermsDocument } from "@/lib/i18n/legal";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  const document = getTermsDocument(locale);
  return {
    title: fill(document.metaTitle, { brand: BRAND_NAME }),
    description: document.metaDescription,
  };
}

export default async function TermsPage() {
  const { locale, dict } = await getI18n();
  const document = getTermsDocument(locale);

  return (
    <LegalDocument
      document={document}
      date={dict.legal.lastUpdated}
      primaryHref="/signup"
      primaryLabel={dict.legal.backToSignup}
      secondaryHref="/contact"
      secondaryLabel={dict.legal.contactUs}
      tocEyebrow={dict.legal.onThisPage}
      emailLabel={fill(dict.legal.emailBrand, { email: CONTACT_EMAIL })}
      endSecondaryHref="/privacy"
      endSecondaryLabel={dict.legal.privacy}
    />
  );
}
