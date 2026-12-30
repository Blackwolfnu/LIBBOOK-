import { bookLibraryBook, BookingError } from "@/lib/db";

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

  if (parsedLibraryId == null || parsedBookId == null) {
    return Response.json({ error: "Invalid library or book id." }, { status: 400 });
  }

  try {
    const result = await bookLibraryBook(parsedLibraryId, parsedBookId);
    return Response.json({
      book: result.book,
      booking: result.booking,
      message: `${result.book.title} is reserved. You can review it in My bookings.`,
    });
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("Error reserving book:", error);
    return Response.json({ error: "Unable to reserve this book." }, { status: 500 });
  }
}
