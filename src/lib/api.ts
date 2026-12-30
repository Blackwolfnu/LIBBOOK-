export type Library = {
  id: number;
  name: string;
  city: string;
  address: string;
  openingHours: string;
  latitude: number | null;
  longitude: number | null;
};

export type Seat = {
  id: number;
  libraryId: number;
  seatCode: string;
  available: boolean;
};

export type Book = {
  id: number;
  title: string;
  author: string;
  libraryId: number;
  availableCopies: number;
  library: Library;
};

export type BookingKind = "seat" | "book";
export type BookingStatus = "active" | "cancelled" | "returned";

export type Booking = {
  id: number;
  kind: BookingKind;
  status: BookingStatus;
  libraryId: number;
  bookedAt: string;
  endedAt: string | null;
  library: Pick<Library, "id" | "name" | "city">;
  seat: { id: number; seatCode: string } | null;
  book: { id: number; title: string; author: string } | null;
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  const body = (await response.json().catch(() => null)) as
    | T
    | { error?: string }
    | null;

  if (!response.ok) {
    const message =
      body && typeof body === "object" && "error" in body && typeof body.error === "string"
        ? body.error
        : "The server could not complete the request.";
    throw new Error(message);
  }

  return body as T;
}

export function fetchLibraries(search = ""): Promise<Library[]> {
  return request<Library[]>(`/api/libraries?search=${encodeURIComponent(search)}`);
}

export function fetchSeats(libraryId: number): Promise<Seat[]> {
  return request<Seat[]>(`/api/libraries/${libraryId}/seats`);
}

export function bookSeat(
  libraryId: number,
  seatId: number,
): Promise<{ seat: Seat; booking: Booking; message: string }> {
  return request<{ seat: Seat; booking: Booking; message: string }>(
    `/api/libraries/${libraryId}/seats/${seatId}/book`,
    { method: "POST" },
  );
}

export function bookBook(
  libraryId: number,
  bookId: number,
): Promise<{ book: Book; booking: Booking; message: string }> {
  return request<{ book: Book; booking: Booking; message: string }>(
    `/api/libraries/${libraryId}/books/${bookId}/book`,
    { method: "POST" },
  );
}

export function fetchBookings(options?: {
  libraryId?: number;
  status?: BookingStatus | "all";
}): Promise<Booking[]> {
  const params = new URLSearchParams();
  if (options?.libraryId != null) params.set("libraryId", String(options.libraryId));
  if (options?.status && options.status !== "all") params.set("status", options.status);
  const query = params.toString();
  return request<Booking[]>(`/api/bookings${query ? `?${query}` : ""}`);
}

export function endBooking(
  bookingId: number,
): Promise<{ booking: Booking; message: string }> {
  return request<{ booking: Booking; message: string }>(`/api/bookings/${bookingId}/end`, {
    method: "POST",
  });
}

export function fetchBooks(query = ""): Promise<Book[]> {
  return request<Book[]>(`/api/books?query=${encodeURIComponent(query)}`);
}
