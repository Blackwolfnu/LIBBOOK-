"use client";

import Link from "next/link";
import { useState } from "react";
import BookCover from "@/components/BookCover";
import EmptyState from "@/components/EmptyState";
import { useI18n } from "@/components/i18n/LocaleProvider";
import ReserveBookButton from "@/components/ReserveBookButton";
import { bookBook, type Book } from "@/lib/api";
import { fill } from "@/lib/i18n/fill";
import { copiesAfterReserve, formatCopyCount } from "@/lib/library";

type LibraryBooksProps = {
  books: Book[];
  signedIn: boolean;
};

export default function LibraryBooks({ books, signedIn }: LibraryBooksProps) {
  const { dict } = useI18n();
  const [items, setItems] = useState(books);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  async function handleReserve(book: Book) {
    if (!signedIn || book.availableCopies <= 0) {
      return;
    }

    setBusyId(book.id);
    setStatus(null);
    try {
      const result = await bookBook(book.libraryId, book.id);
      setItems((current) =>
        current.map((item) =>
          item.id === result.book.id
            ? {
                ...result.book,
                availableCopies: copiesAfterReserve(item.availableCopies, result.book.availableCopies),
              }
            : item,
        ),
      );
      setStatus({ kind: "success", text: result.message });
    } catch (error) {
      setStatus({
        kind: "error",
        text: error instanceof Error ? error.message : dict.books.reserveError,
      });
    } finally {
      setBusyId(null);
    }
  }

  if (items.length === 0) {
    return <EmptyState title={dict.books.noneListedTitle} text={dict.books.noneListedText} />;
  }

  return (
    <>
      <div className="result-area">
        {items.map((book) => (
          <div className="book-row" key={book.id}>
            <BookCover title={book.title} author={book.author} />
            <div className="book-details">
              <strong>{book.title}</strong>
              <span>{fill(dict.books.byAuthor, { author: book.author })}</span>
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
        ))}
      </div>
      {status ? (
        <p className={`seat-status ${status.kind}`} role="status" aria-live="polite">
          {status.text}{" "}
          {status.kind === "success" ? <Link href="/bookings">{dict.books.viewBookings}</Link> : null}
        </p>
      ) : null}
    </>
  );
}
