"use client";

import Link from "next/link";
import { useState } from "react";
import { fetchSeats, type Library, type Seat } from "@/lib/api";

type SeatFinderProps = {
  libraries: Library[];
  libraryStatus: "loading" | "ready" | "error";
};

export default function SeatFinder({ libraries, libraryStatus }: SeatFinderProps) {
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

  const available = seats?.filter((seat) => seat.available).length ?? 0;

  return (
    <section className="section split-section" id="seats">
      <div>
        <p className="eyebrow">PLAN YOUR VISIT</p>
        <h2>Seat finder</h2>
        <p className="muted">Choose a library to see its sample seat availability.</p>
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
              {seats.length === 0 ? (
                <p>Seat information is not available for this library yet.</p>
              ) : (
                <strong>
                  {available} of {seats.length} seats available
                </strong>
              )}
              {seats.length > 0 ? (
                <>
                  <div className="seat-grid">
                    {seats.map((seat) => (
                      <div className={`seat ${seat.available ? "available" : ""}`} key={seat.id}>
                        {seat.seatCode}
                      </div>
                    ))}
                  </div>
                  <p className="legend">Green: available &nbsp; Pink: occupied</p>
                </>
              ) : null}
            </>
          ) : null}
          {!error && !seats ? message : null}
        </div>
      </div>
    </section>
  );
}
