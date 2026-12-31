"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import EmptyState from "@/components/EmptyState";
import { useI18n } from "@/components/i18n/LocaleProvider";
import type { Library } from "@/lib/api";
import { fill } from "@/lib/i18n/fill";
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
  const { dict } = useI18n();
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void onSearch(query.trim());
  }

  return (
    <section className="section" id="libraries">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{dict.libraries.eyebrow}</p>
          <h2>{dict.libraries.title}</h2>
        </div>
        <p>{dict.libraries.subtitle}</p>
      </div>
      <form className="search-row" onSubmit={handleSubmit}>
        <input
          id="librarySearch"
          placeholder={dict.libraries.placeholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">{dict.libraries.search}</button>
      </form>
      <div id="libraryResults" className="cards">
        {status === "loading" ? <p className="muted">{dict.libraries.loading}</p> : null}
        {status === "error" ? <p className="muted">{error}</p> : null}
        {status === "ready" && libraries.length === 0 ? (
          <EmptyState title={dict.libraries.emptyTitle} text={dict.libraries.emptyText} />
        ) : null}
        {status === "ready"
          ? libraries.map((library) => {
              const statusLabel = openStatusLabel(getOpenStatus(library.openingHours), dict);
              return (
                <article className="library-card" key={library.id}>
                  <Link href={`/libraries/${library.id}`}>
                    <h3>{library.name}</h3>
                    <p>{formatLibraryPlace(library)}</p>
                    <p>{fill(dict.libraries.hours, { hours: library.openingHours })}</p>
                    <span className="tag">{statusLabel}</span>
                  </Link>
                  <div className="library-card-actions">
                    <a
                      className="directions-link"
                      href={mapsDirectionsUrl(library)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {dict.libraries.directions}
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
