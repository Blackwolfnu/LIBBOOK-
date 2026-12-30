import { bookSeat, BookingError } from "@/lib/db";

function parsePositiveInt(value: string): number | null {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ libraryId: string; seatId: string }> },
) {
  const { libraryId, seatId } = await params;
  const parsedLibraryId = parsePositiveInt(libraryId);
  const parsedSeatId = parsePositiveInt(seatId);

  if (parsedLibraryId == null || parsedSeatId == null) {
    return Response.json({ error: "Invalid library or seat id." }, { status: 400 });
  }

  try {
    const result = await bookSeat(parsedLibraryId, parsedSeatId);
    return Response.json({
      seat: result.seat,
      booking: result.booking,
      message: `${result.seat.seatCode} is booked. You can review it in My bookings.`,
    });
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("Error booking seat:", error);
    return Response.json({ error: "Unable to book this seat." }, { status: 500 });
  }
}
