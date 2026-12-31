import type { Metadata } from "next";
import Link from "next/link";
import BookingsBoard from "@/components/BookingsBoard";
import type { Booking, Library } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { BRAND_NAME } from "@/lib/brand";
import { BookingError, findLibraries, findUserBookings } from "@/lib/db";
import { localizeApiMessage } from "@/lib/i18n/api-messages";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: fill(dict.bookings.pageTitle, { brand: BRAND_NAME }) };
}

function parseLibraryId(value: string | string[] | undefined): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export default async function BookingsPage({ searchParams }: PageProps<"/bookings">) {
  await requireUser("/bookings");
  const params = await searchParams;
  const libraryId = parseLibraryId(params.libraryId);
  const { dict } = await getI18n();

  let libraries: Library[] = [];
  let bookings: Booking[] = [];
  let loadError = "";

  try {
    [libraries, bookings] = await Promise.all([
      findLibraries(),
      findUserBookings(libraryId ? { libraryId } : undefined),
    ]);
  } catch (error) {
    loadError =
      error instanceof BookingError
        ? localizeApiMessage(dict, error.message)
        : dict.bookings.loadError;
  }

  return (
    <article className="bookings-page">
      <section className="library-hero">
        <p className="eyebrow">{dict.bookings.eyebrow}</p>
        <h1>{dict.bookings.title}</h1>
        <p className="library-place">{dict.bookings.lead}</p>
        <Link className="primary-btn" href="/#libraries">
          {dict.bookings.findLibrary}
        </Link>
      </section>
      <section className="section bookings-section">
        {loadError ? (
          <p className="muted">{loadError}</p>
        ) : (
          <BookingsBoard
            libraries={libraries}
            initialBookings={bookings}
            initialLibraryId={libraryId}
          />
        )}
      </section>
    </article>
  );
}
