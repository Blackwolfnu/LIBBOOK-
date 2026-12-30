import { BookingError, findUserBookings } from "@/lib/db";
import type { BookingStatus } from "@/lib/api";

function parsePositiveInt(value: string): number | null {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

function parseStatus(value: string | null): BookingStatus | undefined | null {
  if (value == null || value === "" || value === "all") return undefined;
  if (value === "active" || value === "cancelled" || value === "returned") return value;
  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const libraryIdParam = searchParams.get("libraryId");
  const status = parseStatus(searchParams.get("status"));

  if (status === null) {
    return Response.json({ error: "Invalid booking status." }, { status: 400 });
  }

  let libraryId: number | undefined;
  if (libraryIdParam != null && libraryIdParam !== "") {
    const parsed = parsePositiveInt(libraryIdParam);
    if (parsed == null) {
      return Response.json({ error: "Invalid library id." }, { status: 400 });
    }
    libraryId = parsed;
  }

  try {
    const bookings = await findUserBookings({ libraryId, status });
    return Response.json(bookings);
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("Error fetching bookings:", error);
    return Response.json({ error: "Unable to load bookings." }, { status: 500 });
  }
}
