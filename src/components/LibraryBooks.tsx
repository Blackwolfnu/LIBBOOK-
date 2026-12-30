"use client";

import Link from "next/link";
import { useState } from "react";
import { bookBook, type Book } from "@/lib/api";
import { formatCopyCount } from "@/lib/library";

type LibraryBooksProps = {
  books: Book[];
  signedIn: boolean;
  loginHref: string;
};

export default function LibraryBooks({ books, signedIn, loginHref }: LibraryBooksProps) {
  const [items, setItems] = useState(books);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  async function handleReserve(book: Book) {
    if (!signedIn) {
      setStatus({ kind: "error", text: "Sign in to reserve a book and keep your history." });
      return;
    }
    if (book.availableCopies <= 0) {
      setStatus({ kind: "error", text: "No copies of this book are available." });
      return;
    }

    setBusyId(book.id);
    setStatus(null);
    try {
      const result = await bookBook(book.libraryId, book.id);
      setItems((current) => current.map((item) => (item.id === result.book.id ? result.book : item)));
      setStatus({ kind: "success", text: result.message });
    } catch (error) {
      setStatus({
        kind: "error",
        text: error instanceof Error ? error.message : "Could not reserve this book.",
      });
    } finally {
      setBusyId(null);
    }
  }

  if (items.length === 0) {
    return <p className="muted">No books are listed for this library yet.</p>;
  }

  return (
    <>
      <div className="result-area">
        {items.map((book) => (
          <div className="book-row" key={book.id}>
            <strong>{book.title}</strong>
            <span>By {book.author}</span>
            <span className={book.availableCopies > 0 ? "available-text" : "unavailable-text"}>
              {formatCopyCount(book.availableCopies)}
            </span>
            {book.availableCopies > 0 ? (
              signedIn ? (
                <button
                  type="button"
                  className="secondary-btn book-action"
                  disabled={busyId === book.id}
                  onClick={() => void handleReserve(book)}
                >
                  {busyId === book.id ? "Reserving..." : "Reserve book"}
                </button>
              ) : (
                <Link className="book-action-link" href={loginHref}>
                  Sign in to reserve
                </Link>
              )
            ) : null}
          </div>
        ))}
      </div>
      {status ? (
        <p className={`seat-status ${status.kind}`} role="status" aria-live="polite">
          {status.text}{" "}
          {status.kind === "success" ? <Link href="/bookings">View bookings</Link> : null}
        </p>
      ) : null}
    </>
  );
}
