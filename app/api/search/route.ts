import { NextRequest, NextResponse } from "next/server";
import { searchMovies } from "@/lib/tmdb";

export type SearchFilter = "all" | "title" | "genre" | "director" | "cast";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q") || "";
  const filter = (searchParams.get("filter") || "all") as SearchFilter;

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  try {
    const data = await searchMovies(query, filter);
    return NextResponse.json(data);
  } catch (error) {
    console.log("[v0] Search API error:", error);
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}
