"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import BookCover from "@/components/BookCover";
import EmptyState from "@/components/EmptyState";
import { useI18n } from "@/components/i18n/LocaleProvider";
import ReserveBookButton from "@/components/ReserveBookButton";
import { bookBook, fetchBooks, type Book } from "@/lib/api";
import { fill } from "@/lib/i18n/fill";
import { copiesAfterReserve, formatCopyCount } from "@/lib/library";

type BookCheckerProps = {
  signedIn: boolean;
};

export default function BookChecker({ signedIn }: BookCheckerProps) {
  const { dict } = useI18n();
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[] | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reserveStatus, setReserveStatus] = useState<{ kind: "success" | "error"; text: string } | null>(
    null,
  );

  async function searchBooks(search = query.trim()) {
    setError("");
    try {
      const data = await fetchBooks(search);
      setBooks(data);
    } catch {
      setBooks(null);
      setError(dict.books.searchError);
    }
  }

  useEffect(() => {
    let cancelled = false;

    fetchBooks("")
      .then((data) => {
        if (cancelled) return;
        setError("");
        setBooks(data);
      })
      .catch(() => {
        if (cancelled) return;
        setBooks(null);
        setError(dict.books.searchError);
      });

    return () => {
      cancelled = true;
    };
  }, [dict.books.searchError]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void searchBooks(query.trim());
  }

  async function handleReserve(book: Book) {
    if (!signedIn || book.availableCopies <= 0) {
      return;
    }
    setBusyId(book.id);
    setReserveStatus(null);
    try {
      const result = await bookBook(book.libraryId, book.id);
      setBooks((current) =>
        current
          ? current.map((item) =>
              item.id === result.book.id
                ? {
                    ...result.book,
                    availableCopies: copiesAfterReserve(
                      item.availableCopies,
                      result.book.availableCopies,
                    ),
                  }
                : item,
            )
          : current,
      );
      setReserveStatus({ kind: "success", text: result.message });
    } catch (err) {
      setReserveStatus({
        kind: "error",
        text: err instanceof Error ? err.message : dict.books.reserveError,
      });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="section split-section" id="books">
      <div>
        <p className="eyebrow">{dict.books.eyebrow}</p>
        <h2>{dict.books.title}</h2>
        <p className="muted">{dict.books.subtitle}</p>
      </div>
      <div className="tool-panel">
        <form className="search-row compact" onSubmit={handleSubmit}>
          <input
            id="bookSearch"
            placeholder={dict.books.placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">{dict.books.find}</button>
        </form>
        <div id="bookResults" className="result-area">
          {error ? error : null}
          {!error && books && books.length > 0
            ? books.map((book) => (
                <div className="book-row" key={book.id}>
                  <BookCover title={book.title} author={book.author} />
                  <div className="book-details">
                    <strong>{book.title}</strong>
                    <span>{fill(dict.books.byAuthor, { author: book.author })}</span>
                    <div className="book-library">
                      <Link href={`/libraries/${book.library.id}`}>
                        {book.library.name}, {book.library.city}
                      </Link>
                      <span>{fill(dict.books.hours, { hours: book.library.openingHours })}</span>
                    </div>
                    <div className="book-row-actions">
                      <span className={book.availableCopies > 0 ? "available-text" : "unavailable-text"}>
                        {formatCopyCount(book.availableCopies, dict)}
                      </span>
                      {book.availableCopies > 0 ? (
                        <ReserveBookButton
                          title={book.title}
                          signedIn={signedIn}
                          busy={busyId === book.id}
                          onReserve={() => void handleReserve(book)}
                        />
                      ) : null}
                    </div>
                  </div>
                </div>
              ))
            : null}
          {!error && books && books.length === 0 ? (
            <EmptyState title={dict.books.emptyTitle} text={dict.books.emptyText} />
          ) : null}
          {!error && !books ? dict.books.idle : null}
          {reserveStatus ? (
            <p className={`seat-status ${reserveStatus.kind}`} role="status">
              {reserveStatus.text}{" "}
              {reserveStatus.kind === "success" ? (
                <Link href="/bookings">{dict.books.viewBookings}</Link>
              ) : null}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
