"use client";

import Link from "next/link";
import { useState } from "react";
import { bookSeat, fetchSeats, type Seat } from "@/lib/api";

type SeatBoardProps = {
  libraryId: number;
  initialSeats: Seat[];
  signedIn?: boolean;
  loginHref?: string;
};

type SeatStatus = {
  kind: "success" | "error";
  text: string;
};

export default function SeatBoard({
  libraryId,
  initialSeats,
  signedIn = false,
  loginHref = "/login?next=%2Fbookings",
}: SeatBoardProps) {
  const [seats, setSeats] = useState(initialSeats);
  const [status, setStatus] = useState<SeatStatus | null>(null);
  const [bookingId, setBookingId] = useState<number | null>(null);
  const available = seats.filter((seat) => seat.available).length;

  async function handleSeatClick(seat: Seat) {
    if (bookingId != null) return;

    if (!signedIn) {
      setStatus({
        kind: "error",
        text: "Sign in to book a seat and keep your booking history.",
      });
      return;
    }

    if (!seat.available) {
      setStatus({
        kind: "error",
        text: "This seat is already occupied.",
      });
      return;
    }

    setBookingId(seat.id);
    setStatus(null);

    try {
      const result = await bookSeat(libraryId, seat.id);
      setSeats((current) =>
        current.map((item) => (item.id === result.seat.id ? result.seat : item)),
      );
      setStatus({ kind: "success", text: result.message });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not book this seat.";
      setStatus({ kind: "error", text: message });

      try {
        const latest = await fetchSeats(libraryId);
        setSeats(latest);
      } catch {
        // Keep the current grid if the refresh fails.
      }
    } finally {
      setBookingId(null);
    }
  }

  if (seats.length === 0) {
    return <p className="muted">Seat information is not available for this library yet.</p>;
  }

  return (
    <>
      <p className="seat-summary">
        <strong>
          {available} of {seats.length} seats available
        </strong>
      </p>
      <p className="muted seat-hint">
        {signedIn ? (
          "Click a green seat to book it."
        ) : (
          <>
            Sign in to book a seat. <Link href={loginHref}>Sign in</Link>
          </>
        )}
      </p>
      <div className="seat-grid" aria-label="Seat availability">
        {seats.map((seat) => (
          <button
            type="button"
            className={`seat ${seat.available ? "available" : ""}`}
            key={seat.id}
            aria-label={`${seat.seatCode}, ${seat.available ? "available" : "occupied"}`}
            disabled={bookingId === seat.id}
            onClick={() => void handleSeatClick(seat)}
          >
            {seat.seatCode}
          </button>
        ))}
      </div>
      <p className="legend">Green: available. Pink: occupied.</p>
      {status ? (
        <p className={`seat-status ${status.kind}`} role="status" aria-live="polite">
          {status.text}{" "}
          {status.kind === "success" ? <Link href="/bookings">View bookings</Link> : null}
          {status.kind === "error" && !signedIn ? <Link href={loginHref}>Sign in</Link> : null}
        </p>
      ) : null}
    </>
  );
}
