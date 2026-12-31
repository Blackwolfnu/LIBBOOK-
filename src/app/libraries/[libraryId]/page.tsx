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
import { localizeApiMessage } from "@/lib/i18n/api-messages";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";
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
  const { dict } = await getI18n();
  if (id == null) return { title: fill(dict.libraryPage.notFoundTitle, { brand: BRAND_NAME }) };

  try {
    const library = await findLibraryById(id);
    if (!library) return { title: fill(dict.libraryPage.notFoundTitle, { brand: BRAND_NAME }) };
    return {
      title: `${library.name} | ${BRAND_NAME}`,
      description: fill(dict.libraryPage.metaDescription, { name: library.name, city: library.city }),
    };
  } catch {
    return { title: fill(dict.libraryPage.libraryTitle, { brand: BRAND_NAME }) };
  }
}

export default async function LibraryPage({ params }: LibraryPageProps) {
  const { libraryId } = await params;
  const id = parseLibraryId(libraryId);
  if (id == null) notFound();
  const { dict } = await getI18n();

  let library: Library | null;
  try {
    library = await findLibraryById(id);
  } catch {
    return (
      <section className="section library-page">
        <Link className="back-link" href="/#libraries">
          {dict.libraryPage.allLibraries}
        </Link>
        <h1>{dict.libraryPage.loadErrorTitle}</h1>
        <p className="muted">{dict.libraryPage.loadErrorText}</p>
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
    detailsError = dict.libraryPage.detailsError;
  }

  if (user) {
    try {
      myBookings = await findUserBookings({ libraryId: id });
    } catch (error) {
      bookingsError =
        error instanceof BookingError
          ? localizeApiMessage(dict, error.message)
          : dict.libraryPage.bookingsError;
    }
  }

  const status = getOpenStatus(library.openingHours);
  const place = formatLibraryPlace(library);
  const loginHref = `/login?next=${encodeURIComponent(`/libraries/${id}`)}`;

  return (
    <article className="library-page">
      <section className="library-hero">
        <Link className="back-link" href="/#libraries">
          {dict.libraryPage.allLibraries}
        </Link>
        <p className="eyebrow">{library.city}</p>
        <h1>{library.name}</h1>
        <p className="library-place">{place}</p>
        <div className="library-meta">
          <span className={`status-pill ${status}`}>{openStatusLabel(status, dict)}</span>
          <span>{fill(dict.libraryPage.hours, { hours: library.openingHours })}</span>
        </div>
        <a
          className="primary-btn"
          href={mapsDirectionsUrl(library)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {dict.libraryPage.directions}
        </a>
      </section>

      {detailsError ? (
        <section className="section">
          <p className="muted">{detailsError}</p>
        </section>
      ) : (
        <div className="library-panels">
          <section className="section library-panel" id="seats">
            <p className="eyebrow">{dict.libraryPage.seatsEyebrow}</p>
            <h2>{dict.libraryPage.seatsTitle}</h2>
            <SeatBoard
              libraryId={id}
              initialSeats={seats}
              signedIn={Boolean(user)}
              loginHref={loginHref}
            />
          </section>

          <section className="section library-panel" id="books">
            <p className="eyebrow">{dict.libraryPage.booksEyebrow}</p>
            <h2>{dict.libraryPage.booksTitle}</h2>
            <LibraryBooks books={books} signedIn={Boolean(user)} />
          </section>
        </div>
      )}

      <section className="section library-bookings" id="my-bookings">
        <p className="eyebrow">{dict.libraryPage.activityEyebrow}</p>
        <h2>{dict.libraryPage.bookingsTitle}</h2>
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
            <Link href={loginHref}>{dict.libraryPage.signInPromptBefore}</Link>
            {dict.libraryPage.signInPromptAfter}
          </p>
        )}
      </section>
    </article>
  );
}
