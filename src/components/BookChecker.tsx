"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { bookBook, fetchBooks, type Book } from "@/lib/api";
import { formatCopyCount } from "@/lib/library";

type BookCheckerProps = {
  signedIn: boolean;
};

export default function BookChecker({ signedIn }: BookCheckerProps) {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[] | null>(null);
  const [message, setMessage] = useState("Book results will appear here.");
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
      setMessage(data.length ? "" : "No matching books found.");
    } catch {
      setBooks(null);
      setError("Could not search books.");
    }
  }

  useEffect(() => {
    let cancelled = false;

    fetchBooks("")
      .then((data) => {
        if (cancelled) return;
        setError("");
        setBooks(data);
        setMessage(data.length ? "" : "No matching books found.");
      })
      .catch(() => {
        if (cancelled) return;
        setBooks(null);
        setError("Could not search books.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void searchBooks(query.trim());
  }

  async function handleReserve(book: Book) {
    if (!signedIn) {
      setReserveStatus({ kind: "error", text: "Sign in to reserve a book and keep your history." });
      return;
    }
    setBusyId(book.id);
    setReserveStatus(null);
    try {
      const result = await bookBook(book.libraryId, book.id);
      setBooks((current) =>
        current ? current.map((item) => (item.id === result.book.id ? result.book : item)) : current,
      );
      setReserveStatus({ kind: "success", text: result.message });
    } catch (err) {
      setReserveStatus({
        kind: "error",
        text: err instanceof Error ? err.message : "Could not reserve this book.",
      });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="section split-section" id="books">
      <div>
        <p className="eyebrow">FIND YOUR NEXT READ</p>
        <h2>Book checker</h2>
        <p className="muted">Search by book title or author, then reserve an available copy.</p>
      </div>
      <div className="tool-panel">
        <form className="search-row compact" onSubmit={handleSubmit}>
          <input
            id="bookSearch"
            placeholder="Search books or authors"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">Find book</button>
        </form>
        <div id="bookResults" className="result-area">
          {error ? error : null}
          {!error && books && books.length > 0
            ? books.map((book) => (
                <div className="book-row" key={book.id}>
                  <strong>{book.title}</strong>
                  <span>By {book.author}</span>
                  <div className="book-library">
                    <Link href={`/libraries/${book.library.id}`}>
                      {book.library.name}, {book.library.city}
                    </Link>
                    <span>Hours: {book.library.openingHours}</span>
                  </div>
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
                      <Link className="book-action-link" href="/login?next=%2F%23books">
                        Sign in to reserve
                      </Link>
                    )
                  ) : null}
                </div>
              ))
            : null}
          {!error && (!books || books.length === 0) ? message : null}
          {reserveStatus ? (
            <p className={`seat-status ${reserveStatus.kind}`} role="status">
              {reserveStatus.text}{" "}
              {reserveStatus.kind === "success" ? <Link href="/bookings">View bookings</Link> : null}
              {reserveStatus.kind === "error" && !signedIn ? (
                <Link href="/login?next=%2Fbookings">Sign in</Link>
              ) : null}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
