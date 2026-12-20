import { findSeatsByLibraryId } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ libraryId: string }> },
) {
  const { libraryId } = await params;
  const id = Number(libraryId);

  if (!Number.isInteger(id)) {
    return Response.json({ error: "Invalid library id." }, { status: 400 });
  }

  return Response.json(findSeatsByLibraryId(id));
}
