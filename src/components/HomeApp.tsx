"use client";

import { useEffect, useState } from "react";
import BookChecker from "@/components/BookChecker";
import LibrarySearch from "@/components/LibrarySearch";
import SeatFinder from "@/components/SeatFinder";
import { fetchLibraries, type Library } from "@/lib/api";

export default function HomeApp({ signedIn }: { signedIn: boolean }) {
  const [libraries, setLibraries] = useState<Library[]>([]);
  const [libraryStatus, setLibraryStatus] = useState<"loading" | "ready" | "error">("loading");
  const [libraryError, setLibraryError] = useState("");

  async function loadLibraries(search = "") {
    try {
      const data = await fetchLibraries(search);
      setLibraries(data);
      setLibraryStatus("ready");
      setLibraryError("");
    } catch {
      setLibraryStatus("error");
      setLibraryError("Unable to load libraries. Please try again.");
    }
  }

  useEffect(() => {
    let cancelled = false;

    fetchLibraries()
      .then((data) => {
        if (cancelled) return;
        setLibraries(data);
        setLibraryStatus("ready");
        setLibraryError("");
      })
      .catch(() => {
        if (cancelled) return;
        setLibraryStatus("error");
        setLibraryError("Unable to load libraries. Please try again.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <LibrarySearch
        libraries={libraries}
        status={libraryStatus}
        error={libraryError}
        onSearch={loadLibraries}
      />
      <SeatFinder libraries={libraries} libraryStatus={libraryStatus} signedIn={signedIn} />
      <BookChecker signedIn={signedIn} />
    </>
  );
}
