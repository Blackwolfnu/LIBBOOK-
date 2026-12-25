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

async function request<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("The server could not complete the request.");
  }
  return response.json() as Promise<T>;
}

export function fetchLibraries(search = ""): Promise<Library[]> {
  return request<Library[]>(`/api/libraries?search=${encodeURIComponent(search)}`);
}

export function fetchSeats(libraryId: number): Promise<Seat[]> {
  return request<Seat[]>(`/api/libraries/${libraryId}/seats`);
}

export function fetchBooks(query = ""): Promise<Book[]> {
  return request<Book[]>(`/api/books?query=${encodeURIComponent(query)}`);
}
