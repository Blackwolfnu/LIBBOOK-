import { findBooks } from "@/lib/db";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") ?? "";
  const libraryIdParam = searchParams.get("libraryId");
  const { dict } = await getI18n();

  try {
    if (libraryIdParam != null && libraryIdParam !== "") {
      const libraryId = Number(libraryIdParam);
      if (!Number.isInteger(libraryId) || libraryId <= 0) {
        return Response.json({ error: dict.api.invalidLibraryId }, { status: 400 });
      }
      const books = await findBooks("", libraryId);
      return Response.json(books);
    }

    const books = await findBooks(query);
    return Response.json(books);
  } catch (error) {
    console.error("Error fetching books:", error);
    return Response.json({ error: dict.api.loadBooks }, { status: 500 });
  }
}
