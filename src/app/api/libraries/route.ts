import { findLibraries } from "@/lib/db";
import { getI18n } from "@/lib/i18n/get-i18n";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";
  const { dict } = await getI18n();

  try {
    const libraries = await findLibraries(search);
    return Response.json(libraries);
  } catch (error) {
    console.error("Error fetching libraries:", error);
    return Response.json({ error: dict.api.loadLibraries }, { status: 500 });
  }
}
