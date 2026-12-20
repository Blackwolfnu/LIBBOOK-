"use client";

import { FormEvent, useState } from "react";
import type { Library } from "@/lib/api";

type LibrarySearchProps = {
  libraries: Library[];
  status: "loading" | "ready" | "error";
  error: string;
  onSearch: (search: string) => Promise<void>;
};

export default function LibrarySearch({
  libraries,
  status,
  error,
  onSearch,
}: LibrarySearchProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void onSearch(query.trim());
  }

  return (
    <section className="section" id="libraries">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DISCOVER</p>
          <h2>Find nearby libraries</h2>
        </div>
        <p>Search by library name or city.</p>
      </div>
      <form className="search-row" onSubmit={handleSubmit}>
        <input
          id="librarySearch"
          placeholder="Try Tirupati or Chittoor"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <div id="libraryResults" className="cards">
        {status === "loading" ? <p className="muted">Loading libraries...</p> : null}
        {status === "error" ? <p className="muted">{error}</p> : null}
        {status === "ready" && libraries.length === 0 ? (
          <p className="muted">No libraries found. Try another city or name.</p>
        ) : null}
        {status === "ready"
          ? libraries.map((library) => (
              <article className="library-card" key={library.id}>
                <h3>{library.name}</h3>
                <p>
                  📍 {library.address}, {library.city}
                </p>
                <p>Opening hours: {library.openingHours}</p>
                <span className="tag">Library</span>
              </article>
            ))
          : null}
      </div>
    </section>
  );
}
