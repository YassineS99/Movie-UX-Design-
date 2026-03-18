import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MovieCard } from "@/components/movie-card";
import { genreMap, mockMovies, Movie } from "@/lib/tmdb";

interface GenrePageProps {
  params: Promise<{
    id: string;
  }>;
}

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

async function getMoviesByGenre(genreId: number): Promise<{ results: Movie[] }> {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) {
    // Filter mock movies by genre
    const filtered = mockMovies.filter((movie) =>
      movie.genre_ids?.includes(genreId)
    );
    return { results: filtered.length > 0 ? filtered : mockMovies };
  }

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/discover/movie?api_key=${apiKey}&with_genres=${genreId}&sort_by=popularity.desc`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      const filtered = mockMovies.filter((movie) =>
        movie.genre_ids?.includes(genreId)
      );
      return { results: filtered.length > 0 ? filtered : mockMovies };
    }

    return response.json();
  } catch {
    const filtered = mockMovies.filter((movie) =>
      movie.genre_ids?.includes(genreId)
    );
    return { results: filtered.length > 0 ? filtered : mockMovies };
  }
}

export async function generateMetadata({ params }: GenrePageProps) {
  const resolvedParams = await params;
  const genreId = Number(resolvedParams.id);
  const genreName = genreMap[genreId] || "Movies";

  return {
    title: `${genreName} Movies - CineMax`,
    description: `Browse the best ${genreName.toLowerCase()} movies on CineMax`,
  };
}

export default async function GenrePage({ params }: GenrePageProps) {
  const resolvedParams = await params;
  const genreId = Number(resolvedParams.id);
  const genreName = genreMap[genreId] || "Movies";

  const { results: movies } = await getMoviesByGenre(genreId);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {genreName} Movies
        </h1>
        <p className="text-muted-foreground mb-8">
          Discover the best {genreName.toLowerCase()} films
        </p>

        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground">
              No movies found in this category.
            </p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
