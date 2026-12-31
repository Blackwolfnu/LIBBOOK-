import type { Dictionary } from "@/lib/i18n/en";

const MESSAGE_KEYS: Record<string, keyof Dictionary["api"]> = {
  "Invalid library id.": "invalidLibraryId",
  "Invalid library or seat id.": "invalidLibraryOrSeat",
  "Invalid library or book id.": "invalidLibraryOrBook",
  "Invalid booking id.": "invalidBookingId",
  "Invalid booking status.": "invalidBookingStatus",
  "Unable to load libraries.": "loadLibraries",
  "Unable to load seats.": "loadSeats",
  "Unable to load books.": "loadBooks",
  "Unable to load bookings.": "loadBookings",
  "Unable to book this seat.": "bookSeat",
  "Unable to reserve this book.": "reserveBook",
  "Unable to update this booking.": "updateBooking",
  "The server could not complete the request.": "requestFailed",
  "Bookings are not enabled on the database yet. Run the bookings migration in Supabase.":
    "bookingsDisabled",
  "Sign in to manage bookings.": "signInBookings",
  "Not found.": "notFound",
  "Booking not found.": "bookingNotFound",
  "Seat not found.": "seatNotFound",
  "Book not found.": "bookNotFound",
  "This seat is already occupied.": "seatOccupied",
  "You already have this book reserved.": "bookAlreadyReserved",
  "No copies of this book are available.": "noCopies",
  "This booking has already ended.": "bookingEnded",
  "Sign in to book a seat.": "signInSeat",
  "Sign in to reserve a book.": "signInBook",
  "Sign in to update a booking.": "signInUpdate",
  "This seat could not be booked.": "seatBookFailed",
  "This book could not be reserved.": "bookReserveFailed",
};

export function localizeApiMessage(dict: Dictionary, message: string): string {
  const key = MESSAGE_KEYS[message];
  return key ? dict.api[key] : message;
}
