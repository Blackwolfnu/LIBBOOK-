import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import { getI18n } from "@/lib/i18n/get-i18n";

export default async function LibraryNotFound() {
  const { dict } = await getI18n();

  return (
    <section className="section library-page">
      <p className="eyebrow">{dict.libraryPage.notFoundEyebrow}</p>
      <h1>{dict.libraryPage.notFoundHeading}</h1>
      <EmptyState title={dict.libraryPage.offRadarTitle} text={dict.libraryPage.offRadarText} />
      <Link className="primary-btn" href="/#libraries">
        {dict.libraryPage.browse}
      </Link>
    </section>
  );
}
