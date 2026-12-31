"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/components/i18n/LocaleProvider";
import SeatBoard from "@/components/SeatBoard";
import { fetchSeats, type Library, type Seat } from "@/lib/api";

type SeatFinderProps = {
  libraries: Library[];
  libraryStatus: "loading" | "ready" | "error";
  signedIn: boolean;
};

export default function SeatFinder({ libraries, libraryStatus, signedIn }: SeatFinderProps) {
  const { dict } = useI18n();
  const [selectedId, setSelectedId] = useState("");
  const [seats, setSeats] = useState<Seat[] | null>(null);
  const [error, setError] = useState("");
  const libraryKey = libraries.map((library) => library.id).join(",");
  const [seenLibraryKey, setSeenLibraryKey] = useState(libraryKey);

  if (libraryStatus === "ready" && libraryKey !== seenLibraryKey) {
    setSeenLibraryKey(libraryKey);
    setSelectedId("");
  }

  async function handleChange(libraryId: string) {
    setSelectedId(libraryId);
    setError("");
    if (!libraryId) {
      setSeats(null);
      return;
    }

    try {
      const data = await fetchSeats(Number(libraryId));
      setSeats(data);
    } catch {
      setSeats(null);
      setError(dict.seats.loadError);
    }
  }

  return (
    <section className="section split-section" id="seats">
      <div>
        <p className="eyebrow">{dict.seats.eyebrow}</p>
        <h2>{dict.seats.title}</h2>
        <p className="muted">{dict.seats.subtitle}</p>
      </div>
      <div className="tool-panel">
        <label htmlFor="seatLibrary">{dict.seats.selectLibrary}</label>
        <select
          id="seatLibrary"
          value={selectedId}
          onChange={(event) => void handleChange(event.target.value)}
        >
          <option value="">{dict.seats.chooseLibrary}</option>
          {libraries.map((library) => (
            <option key={library.id} value={library.id}>
              {library.name}
            </option>
          ))}
        </select>
        <div id="seatResults" className="result-area">
          {error ? error : null}
          {!error && seats ? (
            <>
              {selectedId ? (
                <p>
                  <Link href={`/libraries/${selectedId}`}>{dict.seats.openLibrary}</Link>
                </p>
              ) : null}
              {selectedId ? (
                <SeatBoard
                  key={selectedId}
                  libraryId={Number(selectedId)}
                  initialSeats={seats}
                  signedIn={signedIn}
                  loginHref={`/login?next=${encodeURIComponent("/#seats")}`}
                />
              ) : null}
            </>
          ) : null}
          {!error && !seats ? (selectedId ? dict.seats.chooseToView : dict.seats.idle) : null}
        </div>
      </div>
    </section>
  );
}
