import { BookingError, endUserBooking } from "@/lib/db";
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
  { params }: { params: Promise<{ bookingId: string }> },
) {
  const { bookingId } = await params;
  const parsedBookingId = parsePositiveInt(bookingId);
  const { dict } = await getI18n();

  if (parsedBookingId == null) {
    return Response.json({ error: dict.api.invalidBookingId }, { status: 400 });
  }

  try {
    const booking = await endUserBooking(parsedBookingId);
    const message =
      booking.kind === "seat"
        ? fill(dict.api.seatCancelled, { code: booking.seat?.seatCode ?? dict.api.seatFallback })
        : fill(dict.api.bookReturned, { title: booking.book?.title ?? dict.api.bookFallback });
    return Response.json({ booking, message });
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json({ error: localizeApiMessage(dict, error.message) }, { status: error.status });
    }
    console.error("Error ending booking:", error);
    return Response.json({ error: dict.api.updateBooking }, { status: 500 });
  }
}
