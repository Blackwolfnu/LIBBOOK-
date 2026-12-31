import { bookLibraryBook, BookingError } from "@/lib/db";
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
  { params }: { params: Promise<{ libraryId: string; bookId: string }> },
) {
  const { libraryId, bookId } = await params;
  const parsedLibraryId = parsePositiveInt(libraryId);
  const parsedBookId = parsePositiveInt(bookId);
  const { dict } = await getI18n();

  if (parsedLibraryId == null || parsedBookId == null) {
    return Response.json({ error: dict.api.invalidLibraryOrBook }, { status: 400 });
  }

  try {
    const result = await bookLibraryBook(parsedLibraryId, parsedBookId);
    return Response.json({
      book: result.book,
      booking: result.booking,
      message: fill(dict.api.bookReserved, { title: result.book.title }),
    });
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json({ error: localizeApiMessage(dict, error.message) }, { status: error.status });
    }
    console.error("Error reserving book:", error);
    return Response.json({ error: dict.api.reserveBook }, { status: 500 });
  }
}
