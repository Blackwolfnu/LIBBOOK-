import Link from "next/link";
import EmptyState from "@/components/EmptyState";

export default function LibraryNotFound() {
  return (
    <section className="section library-page">
      <p className="eyebrow">LIBRARIES</p>
      <h1>Library not found</h1>
      <EmptyState title="Off the radar" text="That library is not in the catalog." />
      <Link className="primary-btn" href="/#libraries">
        Browse libraries
      </Link>
    </section>
  );
}
