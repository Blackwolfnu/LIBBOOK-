import { findBooks } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") ?? "";
  const libraryIdParam = searchParams.get("libraryId");

  if (libraryIdParam != null && libraryIdParam !== "") {
    const libraryId = Number(libraryIdParam);
    if (!Number.isInteger(libraryId)) {
      return Response.json({ error: "Invalid library id." }, { status: 400 });
    }
    return Response.json(findBooks("", libraryId));
  }

  return Response.json(findBooks(query));
}
