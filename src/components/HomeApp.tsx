"use client";

import { useEffect, useState } from "react";
import BookChecker from "@/components/BookChecker";
import { useI18n } from "@/components/i18n/LocaleProvider";
import LibrarySearch from "@/components/LibrarySearch";
import SeatFinder from "@/components/SeatFinder";
import { fetchLibraries, type Library } from "@/lib/api";

export default function HomeApp({ signedIn }: { signedIn: boolean }) {
  const { dict } = useI18n();
  const [libraries, setLibraries] = useState<Library[]>([]);
  const [libraryStatus, setLibraryStatus] = useState<"loading" | "ready" | "error">("loading");

  async function loadLibraries(search = "") {
    try {
      const data = await fetchLibraries(search);
      setLibraries(data);
      setLibraryStatus("ready");
    } catch {
      setLibraryStatus("error");
    }
  }

  useEffect(() => {
    let cancelled = false;

    fetchLibraries()
      .then((data) => {
        if (cancelled) return;
        setLibraries(data);
        setLibraryStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setLibraryStatus("error");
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
        error={dict.libraries.loadError}
        onSearch={loadLibraries}
      />
      <SeatFinder libraries={libraries} libraryStatus={libraryStatus} signedIn={signedIn} />
      <BookChecker signedIn={signedIn} />
    </>
  );
}
