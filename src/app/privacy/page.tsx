import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { BRAND_NAME } from "@/lib/brand";
import { CONTACT_EMAIL } from "@/lib/contact";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";
import { getPrivacyDocument } from "@/lib/i18n/legal";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  const document = getPrivacyDocument(locale);
  return {
    title: fill(document.metaTitle, { brand: BRAND_NAME }),
    description: document.metaDescription,
  };
}

export default async function PrivacyPage() {
  const { locale, dict } = await getI18n();
  const document = getPrivacyDocument(locale);

  return (
    <LegalDocument
      document={document}
      date={dict.legal.lastUpdated}
      primaryHref="/signup"
      primaryLabel={dict.legal.backToSignup}
      secondaryHref="/terms"
      secondaryLabel={dict.legal.terms}
      tocEyebrow={dict.legal.onThisPage}
      emailLabel={fill(dict.legal.emailBrand, { email: CONTACT_EMAIL })}
      endSecondaryHref="/terms"
      endSecondaryLabel={dict.legal.terms}
    />
  );
}
