"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { bookSeat, fetchSeats, type Seat } from "@/lib/api";
import { fill } from "@/lib/i18n/fill";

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
  const { dict } = useI18n();
  const [seats, setSeats] = useState(initialSeats);
  const [status, setStatus] = useState<SeatStatus | null>(null);
  const [bookingId, setBookingId] = useState<number | null>(null);
  const available = seats.filter((seat) => seat.available).length;

  async function handleSeatClick(seat: Seat) {
    if (bookingId != null) return;

    if (!signedIn) {
      setStatus({
        kind: "error",
        text: dict.seats.signInToBook,
      });
      return;
    }

    if (!seat.available) {
      setStatus({
        kind: "error",
        text: dict.seats.alreadyOccupied,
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
      const message = error instanceof Error ? error.message : dict.seats.bookError;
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
    return <p className="muted">{dict.seats.none}</p>;
  }

  return (
    <>
      <p className="seat-summary">
        <strong>{fill(dict.seats.summary, { available, total: seats.length })}</strong>
      </p>
      <p className="muted seat-hint">
        {signedIn ? (
          dict.seats.clickHint
        ) : (
          <>
            {dict.seats.signInHint} <Link href={loginHref}>{dict.seats.signIn}</Link>
          </>
        )}
      </p>
      <div className="seat-grid" aria-label={dict.seats.gridLabel}>
        {seats.map((seat) => (
          <button
            type="button"
            className={`seat ${seat.available ? "available" : ""}`}
            key={seat.id}
            aria-label={`${seat.seatCode}, ${seat.available ? dict.seats.available : dict.seats.occupied}`}
            disabled={bookingId === seat.id}
            onClick={() => void handleSeatClick(seat)}
          >
            {seat.seatCode}
          </button>
        ))}
      </div>
      <p className="legend">{dict.seats.legend}</p>
      {status ? (
        <p className={`seat-status ${status.kind}`} role="status" aria-live="polite">
          {status.text}{" "}
          {status.kind === "success" ? <Link href="/bookings">{dict.seats.viewBookings}</Link> : null}
          {status.kind === "error" && !signedIn ? <Link href={loginHref}>{dict.seats.signIn}</Link> : null}
        </p>
      ) : null}
    </>
  );
}
