import { findSeatsByLibraryId } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ libraryId: string }> },
) {
  const { libraryId } = await params;
  const id = Number(libraryId);

  if (!Number.isInteger(id) || id <= 0) {
    return Response.json({ error: "Invalid library id." }, { status: 400 });
  }

  try {
    const seats = await findSeatsByLibraryId(id);
    return Response.json(seats);
  } catch (error) {
    console.error("Error fetching seats:", error);
    return Response.json({ error: "Unable to load seats." }, { status: 500 });
  }
}
