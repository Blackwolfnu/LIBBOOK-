import { BookingError, endUserBooking } from "@/lib/db";

function parsePositiveInt(value: string): number | null {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ bookingId: string }> },
) {
  const { bookingId } = await params;
  const parsedBookingId = parsePositiveInt(bookingId);

  if (parsedBookingId == null) {
    return Response.json({ error: "Invalid booking id." }, { status: 400 });
  }

  try {
    const booking = await endUserBooking(parsedBookingId);
    const message =
      booking.kind === "seat"
        ? `${booking.seat?.seatCode ?? "Seat"} booking was cancelled.`
        : `${booking.book?.title ?? "Book"} was returned.`;
    return Response.json({ booking, message });
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("Error ending booking:", error);
    return Response.json({ error: "Unable to update this booking." }, { status: 500 });
  }
}
