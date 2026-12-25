import Link from "next/link";

export default function LibraryNotFound() {
  return (
    <section className="section library-page">
      <p className="eyebrow">LIBRARIES</p>
      <h1>Library not found</h1>
      <p className="muted">That library is not in the catalog.</p>
      <Link className="primary-btn" href="/#libraries">
        Browse libraries
      </Link>
    </section>
  );
}
