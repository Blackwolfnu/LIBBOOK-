"use client";

import Link from "next/link";
import { useState } from "react";
import SeatBoard from "@/components/SeatBoard";
import { fetchSeats, type Library, type Seat } from "@/lib/api";

type SeatFinderProps = {
  libraries: Library[];
  libraryStatus: "loading" | "ready" | "error";
  signedIn: boolean;
};

export default function SeatFinder({ libraries, libraryStatus, signedIn }: SeatFinderProps) {
  const [selectedId, setSelectedId] = useState("");
  const [seats, setSeats] = useState<Seat[] | null>(null);
  const [message, setMessage] = useState("Seat availability will appear here.");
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
      setMessage("Choose a library to view seats.");
      return;
    }

    try {
      const data = await fetchSeats(Number(libraryId));
      setSeats(data);
      setMessage("");
    } catch {
      setSeats(null);
      setError("Could not retrieve seat information.");
    }
  }

  return (
    <section className="section split-section" id="seats">
      <div>
        <p className="eyebrow">PLAN YOUR VISIT</p>
        <h2>Seat finder</h2>
        <p className="muted">
          Choose a library, then click an available seat to book it. Sign in to keep a timed history.
        </p>
      </div>
      <div className="tool-panel">
        <label htmlFor="seatLibrary">Select library</label>
        <select
          id="seatLibrary"
          value={selectedId}
          onChange={(event) => void handleChange(event.target.value)}
        >
          <option value="">Choose a library</option>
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
                  <Link href={`/libraries/${selectedId}`}>Open this library</Link>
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
          {!error && !seats ? message : null}
        </div>
      </div>
    </section>
  );
}
