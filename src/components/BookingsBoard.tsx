"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import EmptyState from "@/components/EmptyState";
import { endBooking, type Booking, type Library } from "@/lib/api";
import { formatBookingTime } from "@/lib/library";

type BookingsBoardProps = {
  libraries: Library[];
  initialBookings: Booking[];
  initialLibraryId?: number | null;
  lockLibrary?: boolean;
};

type ViewMode = "active" | "history";

function bookingTitle(booking: Booking): string {
  if (booking.kind === "seat") {
    return booking.seat ? `Seat ${booking.seat.seatCode}` : "Seat booking";
  }
  return booking.book?.title ?? "Book reservation";
}

function bookingDetail(booking: Booking): string {
  if (booking.kind === "seat") return "Reading seat";
  return booking.book ? `By ${booking.book.author}` : "Book reservation";
}

function statusLabel(booking: Booking): string {
  if (booking.status === "active") return "Active";
  if (booking.status === "cancelled") return "Cancelled";
  return "Returned";
}

export default function BookingsBoard({
  libraries,
  initialBookings,
  initialLibraryId = null,
  lockLibrary = false,
}: BookingsBoardProps) {
  const [bookings, setBookings] = useState(initialBookings);
  const [libraryId, setLibraryId] = useState(initialLibraryId ? String(initialLibraryId) : "");
  const [view, setView] = useState<ViewMode>("active");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    return bookings.filter((booking) => {
      if (libraryId && booking.libraryId !== Number(libraryId)) return false;
      if (view === "active") return booking.status === "active";
      return true;
    });
  }, [bookings, libraryId, view]);

  async function handleEnd(booking: Booking) {
    setBusyId(booking.id);
    setError("");
    setMessage("");
    try {
      const result = await endBooking(booking.id);
      setBookings((current) =>
        current.map((item) => (item.id === result.booking.id ? result.booking : item)),
      );
      setMessage(result.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update this booking.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="bookings-board">
      <div className="bookings-toolbar">
        {lockLibrary ? null : (
          <div>
            <label htmlFor="bookingLibrary">Library</label>
            <select
              id="bookingLibrary"
              value={libraryId}
              onChange={(event) => setLibraryId(event.target.value)}
            >
              <option value="">All libraries</option>
              {libraries.map((library) => (
                <option key={library.id} value={library.id}>
                  {library.name}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="bookings-tabs" role="tablist" aria-label="Booking views">
          <button
            type="button"
            role="tab"
            aria-selected={view === "active"}
            className={view === "active" ? "booking-tab active" : "booking-tab"}
            onClick={() => setView("active")}
          >
            Current bookings
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "history"}
            className={view === "history" ? "booking-tab active" : "booking-tab"}
            onClick={() => setView("history")}
          >
            Full history
          </button>
        </div>
      </div>

      {error ? (
        <p className="seat-status error" role="alert">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="seat-status success" role="status">
          {message}
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          title={view === "active" ? "Nothing active on the radar" : "No history yet"}
          text={
            view === "active"
              ? "No active seat or book bookings in this view."
              : "No booking history in this view yet."
          }
        />
      ) : (
        <div className="booking-list">
          {filtered.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <div className="booking-card-top">
                <div>
                  <p className="eyebrow">{booking.kind === "seat" ? "SEAT" : "BOOK"}</p>
                  <h3>{bookingTitle(booking)}</h3>
                  <p className="muted">{bookingDetail(booking)}</p>
                </div>
                <span className={`status-pill ${booking.status === "active" ? "open" : "unknown"}`}>
                  {statusLabel(booking)}
                </span>
              </div>
              <p>
                <Link href={`/libraries/${booking.library.id}`}>
                  {booking.library.name}, {booking.library.city}
                </Link>
              </p>
              <dl className="booking-times">
                <div>
                  <dt>Booked</dt>
                  <dd>{formatBookingTime(booking.bookedAt)}</dd>
                </div>
                <div>
                  <dt>{booking.kind === "seat" ? "Ended" : "Returned"}</dt>
                  <dd>{booking.endedAt ? formatBookingTime(booking.endedAt) : "Still active"}</dd>
                </div>
              </dl>
              {booking.status === "active" ? (
                <button
                  type="button"
                  className="secondary-btn"
                  disabled={busyId === booking.id}
                  onClick={() => void handleEnd(booking)}
                >
                  {booking.kind === "seat" ? "Cancel seat" : "Return book"}
                </button>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
