"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import EmptyState from "@/components/EmptyState";
import type { Library } from "@/lib/api";
import {
  formatLibraryPlace,
  getOpenStatus,
  mapsDirectionsUrl,
  openStatusLabel,
} from "@/lib/library";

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
          <p className="eyebrow">SCAN</p>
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
          <EmptyState
            title="No libraries on the radar"
            text="Try another city or library name."
          />
        ) : null}
        {status === "ready"
          ? libraries.map((library) => {
              const statusLabel = openStatusLabel(getOpenStatus(library.openingHours));
              return (
                <article className="library-card" key={library.id}>
                  <Link href={`/libraries/${library.id}`}>
                    <h3>{library.name}</h3>
                    <p>{formatLibraryPlace(library)}</p>
                    <p>Opening hours: {library.openingHours}</p>
                    <span className="tag">{statusLabel}</span>
                  </Link>
                  <div className="library-card-actions">
                    <a
                      className="directions-link"
                      href={mapsDirectionsUrl(library)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get directions
                    </a>
                  </div>
                </article>
              );
            })
          : null}
      </div>
    </section>
  );
}
