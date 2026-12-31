import { findSeatsByLibraryId } from "@/lib/db";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ libraryId: string }> },
) {
  const { libraryId } = await params;
  const id = Number(libraryId);
  const { dict } = await getI18n();

  if (!Number.isInteger(id) || id <= 0) {
    return Response.json({ error: dict.api.invalidLibraryId }, { status: 400 });
  }

  try {
    const seats = await findSeatsByLibraryId(id);
    return Response.json(seats);
  } catch (error) {
    console.error("Error fetching seats:", error);
    return Response.json({ error: dict.api.loadSeats }, { status: 500 });
  }
}
