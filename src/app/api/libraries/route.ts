import { findLibraries } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";

  try {
    const libraries = await findLibraries(search);
    return Response.json(libraries);
  } catch (error) {
    console.error("Error fetching libraries:", error);
    return Response.json({ error: "Unable to load libraries." }, { status: 500 });
  }
}
