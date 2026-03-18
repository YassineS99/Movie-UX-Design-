import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SearchResults } from "@/components/search-results";
import { Skeleton } from "@/components/ui/skeleton";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    filter?: string;
  }>;
}

const filterLabels: Record<string, string> = {
  all: "all fields",
  title: "title",
  genre: "genre",
  director: "director",
  cast: "cast",
};

export async function generateMetadata({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q || "";

  return {
    title: query ? `Search: ${query} - IMDB Films` : "Search Movies - IMDB Films",
    description: `Search results for "${query}" on IMDB Films`,
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const filter = params.filter || "all";

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {query ? `Search results for "${query}"` : "Search Movies"}
        </h1>
        <p className="text-muted-foreground mb-8">
          {query
            ? `Searching by ${filterLabels[filter] || "all fields"}`
            : "Enter a search term to find movies"}
        </p>

        {query ? (
          <Suspense fallback={<SearchSkeleton />}>
            <SearchResults query={query} filter={filter} />
          </Suspense>
        ) : (
          <div className="text-center py-20 space-y-6">
            <p className="text-muted-foreground">
              Use the search bar above to search for movies.
            </p>
            <div className="max-w-md mx-auto text-left">
              <h3 className="font-semibold text-foreground mb-3">
                You can search by:
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Movie title (e.g., &quot;Dune&quot;, &quot;The Batman&quot;)</li>
                <li>Genre (e.g., &quot;action&quot;, &quot;comedy&quot;, &quot;science fiction&quot;)</li>
                <li>Director (e.g., &quot;Christopher Nolan&quot;, &quot;Denis Villeneuve&quot;)</li>
                <li>Cast (e.g., &quot;Leonardo DiCaprio&quot;, &quot;Zendaya&quot;)</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}

function SearchSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="aspect-[2/3] rounded-lg" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}
