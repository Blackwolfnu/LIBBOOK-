"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import EmptyState from "@/components/EmptyState";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { endBooking, type Booking, type Library } from "@/lib/api";
import type { Dictionary } from "@/lib/i18n/en";
import { fill } from "@/lib/i18n/fill";
import { formatBookingTime } from "@/lib/library";

type BookingsBoardProps = {
  libraries: Library[];
  initialBookings: Booking[];
  initialLibraryId?: number | null;
  lockLibrary?: boolean;
};

type ViewMode = "active" | "history";

function bookingTitle(booking: Booking, dict: Dictionary): string {
  if (booking.kind === "seat") {
    return booking.seat ? fill(dict.bookings.seatTitle, { code: booking.seat.seatCode }) : dict.bookings.seatFallback;
  }
  return booking.book?.title ?? dict.bookings.bookFallback;
}

function bookingDetail(booking: Booking, dict: Dictionary): string {
  if (booking.kind === "seat") return dict.bookings.readingSeat;
  return booking.book ? fill(dict.bookings.byAuthor, { author: booking.book.author }) : dict.bookings.bookFallback;
}

function statusLabel(booking: Booking, dict: Dictionary): string {
  if (booking.status === "active") return dict.bookings.active;
  if (booking.status === "cancelled") return dict.bookings.cancelled;
  return dict.bookings.returned;
}

export default function BookingsBoard({
  libraries,
  initialBookings,
  initialLibraryId = null,
  lockLibrary = false,
}: BookingsBoardProps) {
  const { locale, dict } = useI18n();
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
      setError(err instanceof Error ? err.message : dict.bookings.updateError);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="bookings-board">
      <div className="bookings-toolbar">
        {lockLibrary ? null : (
          <div>
            <label htmlFor="bookingLibrary">{dict.bookings.library}</label>
            <select
              id="bookingLibrary"
              value={libraryId}
              onChange={(event) => setLibraryId(event.target.value)}
            >
              <option value="">{dict.bookings.allLibraries}</option>
              {libraries.map((library) => (
                <option key={library.id} value={library.id}>
                  {library.name}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="bookings-tabs" role="tablist" aria-label={dict.bookings.views}>
          <button
            type="button"
            role="tab"
            aria-selected={view === "active"}
            className={view === "active" ? "booking-tab active" : "booking-tab"}
            onClick={() => setView("active")}
          >
            {dict.bookings.current}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "history"}
            className={view === "history" ? "booking-tab active" : "booking-tab"}
            onClick={() => setView("history")}
          >
            {dict.bookings.history}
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
          title={view === "active" ? dict.bookings.emptyActiveTitle : dict.bookings.emptyHistoryTitle}
          text={view === "active" ? dict.bookings.emptyActiveText : dict.bookings.emptyHistoryText}
        />
      ) : (
        <div className="booking-list">
          {filtered.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <div className="booking-card-top">
                <div>
                  <p className="eyebrow">
                    {booking.kind === "seat" ? dict.bookings.seatEyebrow : dict.bookings.bookEyebrow}
                  </p>
                  <h3>{bookingTitle(booking, dict)}</h3>
                  <p className="muted">{bookingDetail(booking, dict)}</p>
                </div>
                <span className={`status-pill ${booking.status === "active" ? "open" : "unknown"}`}>
                  {statusLabel(booking, dict)}
                </span>
              </div>
              <p>
                <Link href={`/libraries/${booking.library.id}`}>
                  {booking.library.name}, {booking.library.city}
                </Link>
              </p>
              <dl className="booking-times">
                <div>
                  <dt>{dict.bookings.booked}</dt>
                  <dd>{formatBookingTime(booking.bookedAt, locale)}</dd>
                </div>
                <div>
                  <dt>{booking.kind === "seat" ? dict.bookings.ended : dict.bookings.returnedAt}</dt>
                  <dd>
                    {booking.endedAt ? formatBookingTime(booking.endedAt, locale) : dict.bookings.stillActive}
                  </dd>
                </div>
              </dl>
              {booking.status === "active" ? (
                <button
                  type="button"
                  className="secondary-btn"
                  disabled={busyId === booking.id}
                  onClick={() => void handleEnd(booking)}
                >
                  {booking.kind === "seat" ? dict.bookings.cancelSeat : dict.bookings.returnBook}
                </button>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
