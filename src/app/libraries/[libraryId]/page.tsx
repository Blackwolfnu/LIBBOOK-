import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Book, Library, Seat } from "@/lib/api";
import { findBooks, findLibraryById, findSeatsByLibraryId } from "@/lib/db";
import {
  formatCopyCount,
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
  if (id == null) return { title: "Library not found | LIBBOOK" };

  try {
    const library = await findLibraryById(id);
    if (!library) return { title: "Library not found | LIBBOOK" };
    return {
      title: `${library.name} | LIBBOOK`,
      description: `Hours, seats, and books at ${library.name} in ${library.city}.`,
    };
  } catch {
    return { title: "Library | LIBBOOK" };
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

  try {
    [seats, books] = await Promise.all([findSeatsByLibraryId(id), findBooks("", id)]);
  } catch {
    detailsError = "Seats and books could not be loaded right now.";
  }

  const status = getOpenStatus(library.openingHours);
  const availableSeats = seats.filter((seat) => seat.available).length;
  const place = formatLibraryPlace(library);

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
            {seats.length === 0 ? (
              <p className="muted">Seat information is not available for this library yet.</p>
            ) : (
              <>
                <p className="seat-summary">
                  <strong>
                    {availableSeats} of {seats.length} seats available
                  </strong>
                </p>
                <div className="seat-grid" aria-label="Seat availability">
                  {seats.map((seat) => (
                    <div
                      className={`seat ${seat.available ? "available" : ""}`}
                      key={seat.id}
                      aria-label={`${seat.seatCode}, ${seat.available ? "available" : "occupied"}`}
                    >
                      {seat.seatCode}
                    </div>
                  ))}
                </div>
                <p className="legend">Green: available. Pink: occupied.</p>
              </>
            )}
          </section>

          <section className="section library-panel" id="books">
            <p className="eyebrow">ON THE SHELF</p>
            <h2>Books</h2>
            {books.length === 0 ? (
              <p className="muted">No books are listed for this library yet.</p>
            ) : (
              <div className="result-area">
                {books.map((book) => (
                  <div className="book-row" key={book.id}>
                    <strong>{book.title}</strong>
                    <span>By {book.author}</span>
                    <span
                      className={book.availableCopies > 0 ? "available-text" : "unavailable-text"}
                    >
                      {formatCopyCount(book.availableCopies)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </article>
  );
}
