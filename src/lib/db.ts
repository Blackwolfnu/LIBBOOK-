import "server-only";

import type { Book, Library, Seat } from "@/lib/api";
import type { Tables } from "@/lib/supabase/database.types";
import { getSupabaseClient } from "@/lib/supabase/server";

type LibraryRow = Omit<Tables<"libraries">, "created_at">;
type BookRow = Omit<Tables<"books">, "created_at">;
type SeatRow = Omit<Tables<"seats">, "created_at">;

const LIBRARY_COLUMNS =
  "id, name, city, address, opening_hours, latitude, longitude" as const;
const LIBRARY_COLUMNS_WITHOUT_COORDS = "id, name, city, address, opening_hours" as const;

function missingCoordinateColumns(message: string): boolean {
  return message.includes("latitude") || message.includes("longitude");
}

function mapLibrary(row: LibraryRow): Library {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    address: row.address,
    openingHours: row.opening_hours,
    latitude: row.latitude ?? null,
    longitude: row.longitude ?? null,
  };
}

type BookWithLibraryRow = BookRow & {
  libraries: LibraryRow | LibraryRow[] | null;
};

function mapBook(row: BookWithLibraryRow): Book {
  const libraryRow = Array.isArray(row.libraries) ? row.libraries[0] : row.libraries;
  if (!libraryRow) {
    throw new Error(`Book ${row.id} has no associated library.`);
  }

  return {
    id: row.id,
    title: row.title,
    author: row.author,
    libraryId: row.library_id,
    availableCopies: row.available_copies,
    library: mapLibrary(libraryRow),
  };
}

function mapSeat(row: SeatRow): Seat {
  return {
    id: row.id,
    libraryId: row.library_id,
    seatCode: row.seat_code,
    available: row.available,
  };
}

function toIlikePattern(value: string): string {
  // 1. Escape SQL LIKE/ILIKE wildcards (and PostgREST's '*' wildcard alias)
  const sqlEscaped = value
    .replaceAll("\\", "\\\\")
    .replaceAll("%", "\\%")
    .replaceAll("_", "\\_")
    .replaceAll("*", "\\*");
  // 2. Escape PostgREST double-quoted string delimiters so backslashes reach Postgres
  const pgrstEscaped = sqlEscaped.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
  return `"%${pgrstEscaped}%"`;
}

export async function findLibraryById(libraryId: number): Promise<Library | null> {
  const supabase = getSupabaseClient();
  const withCoords = await supabase
    .from("libraries")
    .select(LIBRARY_COLUMNS)
    .eq("id", libraryId)
    .maybeSingle();

  if (!withCoords.error) {
    return withCoords.data ? mapLibrary(withCoords.data) : null;
  }
  if (!missingCoordinateColumns(withCoords.error.message)) {
    throw new Error(`Failed to fetch library: ${withCoords.error.message}`);
  }

  const { data, error } = await supabase
    .from("libraries")
    .select(LIBRARY_COLUMNS_WITHOUT_COORDS)
    .eq("id", libraryId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch library: ${error.message}`);
  }

  return data ? mapLibrary(data as LibraryRow) : null;
}

export async function findLibraries(search = ""): Promise<Library[]> {
  const supabase = getSupabaseClient();
  const trimmed = search.trim();

  const run = (columns: string) => {
    let request = supabase.from("libraries").select(columns).order("id", { ascending: true });
    if (trimmed) {
      const pattern = toIlikePattern(trimmed);
      request = request.or(`city.ilike.${pattern},name.ilike.${pattern}`);
    }
    return request;
  };

  const withCoords = await run(LIBRARY_COLUMNS);
  if (!withCoords.error) {
    return (withCoords.data ?? []).map((row) => mapLibrary(row as unknown as LibraryRow));
  }
  if (!missingCoordinateColumns(withCoords.error.message)) {
    throw new Error(`Failed to fetch libraries: ${withCoords.error.message}`);
  }

  const { data, error } = await run(LIBRARY_COLUMNS_WITHOUT_COORDS);
  if (error) {
    throw new Error(`Failed to fetch libraries: ${error.message}`);
  }

  return (data ?? []).map((row) => mapLibrary(row as unknown as LibraryRow));
}

export async function findSeatsByLibraryId(libraryId: number): Promise<Seat[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("seats")
    .select("id, library_id, seat_code, available")
    .eq("library_id", libraryId)
    .order("id", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch seats: ${error.message}`);
  }

  return data.map(mapSeat);
}

export async function findBooks(query = "", libraryId?: number): Promise<Book[]> {
  const supabase = getSupabaseClient();
  const run = (libraryColumns: string) => {
    let request = supabase
      .from("books")
      .select(
        `id, title, author, library_id, available_copies, libraries(${libraryColumns})`,
      )
      .order("id", { ascending: true });

    if (libraryId != null) {
      request = request.eq("library_id", libraryId);
    } else {
      const trimmed = query.trim();
      if (trimmed) {
        const pattern = toIlikePattern(trimmed);
        request = request.or(`title.ilike.${pattern},author.ilike.${pattern}`);
      }
    }

    return request;
  };

  const withCoords = await run(LIBRARY_COLUMNS);
  if (!withCoords.error) {
    return (withCoords.data ?? []).map((row) => mapBook(row as unknown as BookWithLibraryRow));
  }
  if (!missingCoordinateColumns(withCoords.error.message)) {
    throw new Error(`Failed to fetch books: ${withCoords.error.message}`);
  }

  const { data, error } = await run(LIBRARY_COLUMNS_WITHOUT_COORDS);
  if (error) {
    throw new Error(`Failed to fetch books: ${error.message}`);
  }

  return (data ?? []).map((row) => mapBook(row as unknown as BookWithLibraryRow));
}
