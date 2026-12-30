import type { Metadata } from "next";
import Link from "next/link";
import BookingsBoard from "@/components/BookingsBoard";
import type { Booking, Library } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { BookingError, findLibraries, findUserBookings } from "@/lib/db";

export const metadata: Metadata = { title: `My bookings | ${BRAND_NAME}` };

function parseLibraryId(value: string | string[] | undefined): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export default async function BookingsPage({ searchParams }: PageProps<"/bookings">) {
  await requireUser("/bookings");
  const params = await searchParams;
  const libraryId = parseLibraryId(params.libraryId);

  let libraries: Library[] = [];
  let bookings: Booking[] = [];
  let loadError = "";

  try {
    [libraries, bookings] = await Promise.all([
      findLibraries(),
      findUserBookings(libraryId ? { libraryId } : undefined),
    ]);
  } catch (error) {
    loadError =
      error instanceof BookingError
        ? error.message
        : "Bookings could not be loaded right now.";
  }

  return (
    <article className="bookings-page">
      <section className="library-hero">
        <p className="eyebrow">YOUR LIBRARY ACTIVITY</p>
        <h1>My bookings</h1>
        <p className="library-place">
          Check the seats and books you reserved, including the full history and times.
        </p>
        <Link className="primary-btn" href="/#libraries">
          Find a library
        </Link>
      </section>
      <section className="section bookings-section">
        {loadError ? (
          <p className="muted">{loadError}</p>
        ) : (
          <BookingsBoard
            libraries={libraries}
            initialBookings={bookings}
            initialLibraryId={libraryId}
          />
        )}
      </section>
    </article>
  );
}
