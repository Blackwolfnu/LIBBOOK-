import { bookSeat, BookingError } from "@/lib/db";
import { localizeApiMessage } from "@/lib/i18n/api-messages";
import { fill } from "@/lib/i18n/fill";
import { getI18n } from "@/lib/i18n/get-i18n";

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
  const { dict } = await getI18n();

  if (parsedLibraryId == null || parsedSeatId == null) {
    return Response.json({ error: dict.api.invalidLibraryOrSeat }, { status: 400 });
  }

  try {
    const result = await bookSeat(parsedLibraryId, parsedSeatId);
    return Response.json({
      seat: result.seat,
      booking: result.booking,
      message: fill(dict.api.seatBooked, { code: result.seat.seatCode }),
    });
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json({ error: localizeApiMessage(dict, error.message) }, { status: error.status });
    }
    console.error("Error booking seat:", error);
    return Response.json({ error: dict.api.bookSeat }, { status: 500 });
  }
}
