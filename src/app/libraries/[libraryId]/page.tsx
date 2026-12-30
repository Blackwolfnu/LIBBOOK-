import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingsBoard from "@/components/BookingsBoard";
import LibraryBooks from "@/components/LibraryBooks";
import SeatBoard from "@/components/SeatBoard";
import type { Book, Booking, Library, Seat } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { BookingError, findBooks, findLibraryById, findSeatsByLibraryId, findUserBookings } from "@/lib/db";
import {
  formatLibraryPlace,
  getOpenStatus,
  mapsDirectionsUrl,
  openStatusLabel,
} from "@/lib/library";

type LibraryPageProps = PageProps<"/libraries/[libraryId]">;

function parseLibraryId(value: string): number | null {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export async function generateMetadata({ params }: LibraryPageProps): Promise<Metadata> {
  const { libraryId } = await params;
  const id = parseLibraryId(libraryId);
  if (id == null) return { title: `Library not found | ${BRAND_NAME}` };

  try {
    const library = await findLibraryById(id);
    if (!library) return { title: `Library not found | ${BRAND_NAME}` };
    return {
      title: `${library.name} | ${BRAND_NAME}`,
      description: `Hours, seats, and books at ${library.name} in ${library.city}.`,
    };
  } catch {
    return { title: `Library | ${BRAND_NAME}` };
  }
}

export default async function LibraryPage({ params }: LibraryPageProps) {
  const { libraryId } = await params;
  const id = parseLibraryId(libraryId);
  if (id == null) notFound();

  let library: Library | null;
  try {
    library = await findLibraryById(id);
  } catch {
    return (
      <section className="section library-page">
        <Link className="back-link" href="/#libraries">
          All libraries
        </Link>
        <h1>This library could not be loaded</h1>
        <p className="muted">Please try again in a moment.</p>
      </section>
    );
  }

  if (!library) notFound();

  let seats: Seat[] = [];
  let books: Book[] = [];
  let detailsError = "";
  const user = await getCurrentUser();
  let myBookings: Booking[] = [];
  let bookingsError = "";

  try {
    [seats, books] = await Promise.all([findSeatsByLibraryId(id), findBooks("", id)]);
  } catch {
    detailsError = "Seats and books could not be loaded right now.";
  }

  if (user) {
    try {
      myBookings = await findUserBookings({ libraryId: id });
    } catch (error) {
      bookingsError =
        error instanceof BookingError
          ? error.message
          : "Your bookings at this library could not be loaded.";
    }
  }

  const status = getOpenStatus(library.openingHours);
  const place = formatLibraryPlace(library);
  const loginHref = `/login?next=${encodeURIComponent(`/libraries/${id}`)}`;

  return (
    <article className="library-page">
      <section className="library-hero">
        <Link className="back-link" href="/#libraries">
          All libraries
        </Link>
        <p className="eyebrow">{library.city}</p>
        <h1>{library.name}</h1>
        <p className="library-place">{place}</p>
        <div className="library-meta">
          <span className={`status-pill ${status}`}>{openStatusLabel(status)}</span>
          <span>Hours: {library.openingHours}</span>
        </div>
        <a
          className="primary-btn"
          href={mapsDirectionsUrl(library)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions
        </a>
      </section>

      {detailsError ? (
        <section className="section">
          <p className="muted">{detailsError}</p>
        </section>
      ) : (
        <div className="library-panels">
          <section className="section library-panel" id="seats">
            <p className="eyebrow">PLAN YOUR VISIT</p>
            <h2>Seats</h2>
            <SeatBoard
              libraryId={id}
              initialSeats={seats}
              signedIn={Boolean(user)}
              loginHref={loginHref}
            />
          </section>

          <section className="section library-panel" id="books">
            <p className="eyebrow">ON THE SHELF</p>
            <h2>Books</h2>
            <LibraryBooks books={books} signedIn={Boolean(user)} />
          </section>
        </div>
      )}

      <section className="section library-bookings" id="my-bookings">
        <p className="eyebrow">YOUR ACTIVITY HERE</p>
        <h2>Bookings at this library</h2>
        {user ? (
          bookingsError ? (
            <p className="muted">{bookingsError}</p>
          ) : (
            <BookingsBoard
              libraries={[library]}
              initialBookings={myBookings}
              initialLibraryId={id}
              lockLibrary
            />
          )
        ) : (
          <p className="muted">
            <Link href={loginHref}>Sign in</Link> to see the seats and books you booked here, with
            the full history and times.
          </p>
        )}
      </section>
    </article>
  );
}
