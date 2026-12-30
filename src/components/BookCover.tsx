"use client";

import Image from "next/image";
import { useState } from "react";

// The catalogue does not yet include ISBNs, so match known titles and authors.
// These are representative editions, not necessarily the library's exact copies.
const covers = [
  { title: "clean code", authors: ["robert", "martin"], isbn: "9780132350884" },
  { title: "effective java", authors: ["joshua", "bloch"], isbn: "9780134685991" },
  { title: "the alchemist", authors: ["paulo", "coelho"], isbn: "9780062315007" },
  { title: "introduction to algorithms", authors: ["cormen"], isbn: "9780262046305" },
  { title: "the pragmatic programmer", authors: ["thomas", "hunt"], isbn: "9780201616224" },
];

export default function BookCover({ title, author }: { title: string; author: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const match = covers.find(
    (cover) =>
      cover.title === title.trim().toLowerCase() &&
      cover.authors.every((name) => author.toLowerCase().includes(name)),
  );
  const src = match
    ? `https://covers.openlibrary.org/b/isbn/${match.isbn}-M.jpg?default=false`
    : null;

  return (
    <div className="book-cover" aria-hidden="true">
      {src && failedSrc !== src ? (
        <Image
          src={src}
          alt=""
          width={80}
          height={120}
          unoptimized
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M12 6.5c-2.7-2-5.3-2-8-1v12c2.7-1 5.3-1 8 1m0-12c2.7-2 5.3-2 8-1v12c-2.7-1-5.3-1-8 1m0-12v12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
