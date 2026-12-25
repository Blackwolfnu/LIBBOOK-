"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { fetchBooks, type Book } from "@/lib/api";
import { formatCopyCount } from "@/lib/library";

export default function BookChecker() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[] | null>(null);
  const [message, setMessage] = useState("Book results will appear here.");
  const [error, setError] = useState("");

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

  return (
    <section className="section split-section" id="books">
      <div>
        <p className="eyebrow">FIND YOUR NEXT READ</p>
        <h2>Book checker</h2>
        <p className="muted">Search by book title or author.</p>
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
                </div>
              ))
            : null}
          {!error && (!books || books.length === 0) ? message : null}
        </div>
      </div>
    </section>
  );
}
