import "server-only";

import type { Book, Booking, BookingKind, BookingStatus, Library, Seat } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import type { Tables } from "@/lib/supabase/database.types";
import { createAuthClient } from "@/lib/supabase/auth-server";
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

export class BookingError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "BookingError";
    this.status = status;
  }
}

export class SeatBookingError extends BookingError {
  constructor(message: string, status: number) {
    super(message, status);
    this.name = "SeatBookingError";
  }
}

async function findSeat(libraryId: number, seatId: number): Promise<Seat | null> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("seats")
    .select("id, library_id, seat_code, available")
    .eq("id", seatId)
    .eq("library_id", libraryId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch seat: ${error.message}`);
  }

  return data ? mapSeat(data) : null;
}

function missingBookingsSetup(message: string): boolean {
  const text = message.toLowerCase();
  return (
    text.includes("book_library_seat") ||
    text.includes("book_library_book") ||
    text.includes("end_library_booking") ||
    text.includes("could not find the table") ||
    text.includes("schema cache") ||
    (text.includes("bookings") && text.includes("does not exist"))
  );
}

function rpcErrorMessage(error: { message: string; details?: string; hint?: string }): string {
  return [error.message, error.details, error.hint].filter(Boolean).join(" ");
}

function extractKnownBookingMessage(message: string): string | null {
  const known = [
    "Seat not found.",
    "Book not found.",
    "Booking not found.",
    "This seat is already occupied.",
    "You already have this book reserved.",
    "No copies of this book are available.",
    "This booking has already ended.",
    "Sign in to book a seat.",
    "Sign in to reserve a book.",
    "Sign in to update a booking.",
  ];
  return known.find((item) => message.includes(item.replace(/\.$/, "")) || message.includes(item)) ?? null;
}

function throwBookingRpcError(
  error: { message: string; code?: string; details?: string; hint?: string },
  fallback: string,
): never {
  const message = rpcErrorMessage(error);
  if (missingBookingsSetup(message)) {
    throw new BookingError(
      "Bookings are not enabled on the database yet. Run the bookings migration in Supabase.",
      503,
    );
  }

  const known = extractKnownBookingMessage(message);
  if (error.code === "42501" || /sign in/i.test(message)) {
    throw new BookingError("Sign in to manage bookings.", 401);
  }
  if (error.code === "P0002" || /not found/i.test(message)) {
    throw new BookingError(known ?? "Not found.", 404);
  }
  if (
    error.code === "P0001" ||
    /already occupied|already reserved|already ended|no copies/i.test(message)
  ) {
    throw new BookingError(known ?? fallback, 409);
  }
  throw new Error(`${fallback} ${message}`);
}

async function requireSignedInUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new BookingError("Sign in to manage bookings.", 401);
  }
  return user;
}

type BookingLibraryEmbed = {
  id: number;
  name: string;
  city: string;
};

type BookingSeatEmbed = {
  id: number;
  seat_code: string;
};

type BookingBookEmbed = {
  id: number;
  title: string;
  author: string;
};

type BookingRow = Tables<"bookings"> & {
  libraries: BookingLibraryEmbed | BookingLibraryEmbed[] | null;
  seats: BookingSeatEmbed | BookingSeatEmbed[] | null;
  books: BookingBookEmbed | BookingBookEmbed[] | null;
};

function firstEmbed<T>(value: T | T[] | null): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function mapBooking(row: BookingRow): Booking {
  const library = firstEmbed(row.libraries);
  if (!library) {
    throw new Error(`Booking ${row.id} has no associated library.`);
  }

  const kind = row.kind as BookingKind;
  const status = row.status as BookingStatus;
  const seat = firstEmbed(row.seats);
  const book = firstEmbed(row.books);

  return {
    id: row.id,
    kind,
    status,
    libraryId: row.library_id,
    bookedAt: row.booked_at,
    endedAt: row.ended_at,
    library: {
      id: library.id,
      name: library.name,
      city: library.city,
    },
    seat: seat ? { id: seat.id, seatCode: seat.seat_code } : null,
    book: book ? { id: book.id, title: book.title, author: book.author } : null,
  };
}

const BOOKING_SELECT =
  "id, user_id, library_id, kind, seat_id, book_id, status, booked_at, ended_at, libraries(id, name, city), seats(id, seat_code), books(id, title, author)";

async function findBookingById(bookingId: number): Promise<Booking> {
  const supabase = await createAuthClient();
  const { data, error } = await supabase
    .from("bookings")
    .select(BOOKING_SELECT)
    .eq("id", bookingId)
    .maybeSingle();

  if (error) {
    if (missingBookingsSetup(error.message)) {
      throw new BookingError(
        "Bookings are not enabled on the database yet. Run the bookings migration in Supabase.",
        503,
      );
    }
    throw new Error(`Failed to fetch booking: ${error.message}`);
  }
  if (!data) {
    throw new BookingError("Booking not found.", 404);
  }

  return mapBooking(data as unknown as BookingRow);
}

export async function findUserBookings(options?: {
  libraryId?: number;
  status?: BookingStatus;
}): Promise<Booking[]> {
  await requireSignedInUser();
  const supabase = await createAuthClient();
  let request = supabase
    .from("bookings")
    .select(BOOKING_SELECT)
    .order("booked_at", { ascending: false });

  if (options?.libraryId != null) {
    request = request.eq("library_id", options.libraryId);
  }
  if (options?.status) {
    request = request.eq("status", options.status);
  }

  const { data, error } = await request;
  if (error) {
    if (missingBookingsSetup(error.message)) {
      throw new BookingError(
        "Bookings are not enabled on the database yet. Run the bookings migration in Supabase.",
        503,
      );
    }
    throw new Error(`Failed to fetch bookings: ${error.message}`);
  }

  return (data ?? []).map((row) => mapBooking(row as unknown as BookingRow));
}

export async function bookSeat(
  libraryId: number,
  seatId: number,
): Promise<{ seat: Seat; booking: Booking }> {
  await requireSignedInUser();

  const existing = await findSeat(libraryId, seatId);
  if (!existing) {
    throw new SeatBookingError("Seat not found.", 404);
  }
  if (!existing.available) {
    throw new SeatBookingError("This seat is already occupied.", 409);
  }

  const supabase = await createAuthClient();
  const { data, error } = await supabase.rpc("book_library_seat", {
    p_library_id: libraryId,
    p_seat_id: seatId,
  });

  if (error) {
    throwBookingRpcError(error, "Unable to book this seat.");
  }
  if (!data) {
    throw new SeatBookingError("This seat could not be booked.", 409);
  }

  const seat = await findSeat(libraryId, seatId);
  if (!seat) {
    throw new SeatBookingError("Seat not found.", 404);
  }

  return {
    seat,
    booking: await findBookingById(data.id),
  };
}

async function findBook(libraryId: number, bookId: number): Promise<Book | null> {
  const books = await findBooks("", libraryId);
  return books.find((book) => book.id === bookId) ?? null;
}

export async function bookLibraryBook(
  libraryId: number,
  bookId: number,
): Promise<{ book: Book; booking: Booking }> {
  await requireSignedInUser();

  const existing = await findBook(libraryId, bookId);
  if (!existing) {
    throw new BookingError("Book not found.", 404);
  }
  if (existing.availableCopies <= 0) {
    throw new BookingError("No copies of this book are available.", 409);
  }

  const supabase = await createAuthClient();
  const { data, error } = await supabase.rpc("book_library_book", {
    p_library_id: libraryId,
    p_book_id: bookId,
  });

  if (error) {
    throwBookingRpcError(error, "Unable to reserve this book.");
  }
  if (!data) {
    throw new BookingError("This book could not be reserved.", 409);
  }

  let book = await findBook(libraryId, bookId);
  if (!book) {
    throw new BookingError("Book not found.", 404);
  }

  if (book.availableCopies >= existing.availableCopies) {
    book = (await findBook(libraryId, bookId)) ?? book;
  }

  return {
    book,
    booking: await findBookingById(data.id),
  };
}

export async function endUserBooking(bookingId: number): Promise<Booking> {
  await requireSignedInUser();
  const supabase = await createAuthClient();
  const { data, error } = await supabase.rpc("end_library_booking", {
    p_booking_id: bookingId,
  });

  if (error) {
    throwBookingRpcError(error, "Unable to update this booking.");
  }
  if (!data) {
    throw new BookingError("Booking not found.", 404);
  }

  return findBookingById(data.id);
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
