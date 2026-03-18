import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MovieHero } from "@/components/movie-hero";
import { MovieInfo } from "@/components/movie-info";
import { CastSection } from "@/components/cast-section";
import { MovieCarousel } from "@/components/movie-carousel";
import { MovieReviews } from "@/components/movie-reviews";
import {
  getMovieDetails,
  getMovieVideos,
  getMovieCredits,
  getRecommendedMovies,
} from "@/lib/tmdb";
import { Skeleton } from "@/components/ui/skeleton";

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: MoviePageProps) {
  const resolvedParams = await params;
  const movie = await getMovieDetails(Number(resolvedParams.id));

  return {
    title: `${movie.title} - CineMax`,
    description: movie.overview,
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const resolvedParams = await params;
  const movieId = Number(resolvedParams.id);

  if (isNaN(movieId)) {
    notFound();
  }

  const [movie, videos, credits, recommendations] = await Promise.all([
    getMovieDetails(movieId),
    getMovieVideos(movieId),
    getMovieCredits(movieId),
    getRecommendedMovies(movieId),
  ]);

  // Find YouTube trailer
  const trailer = videos.results.find(
    (video) =>
      video.site === "YouTube" &&
      (video.type === "Trailer" || video.type === "Teaser")
  );

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <MovieHero movie={movie} trailer={trailer} />

      <div className="container mx-auto px-4 md:px-6 py-12 space-y-16">
        <MovieInfo movie={movie} />

        <Suspense fallback={<CastSkeleton />}>
          <CastSection cast={credits.cast.slice(0, 10)} />
        </Suspense>

        {/* Reviews Section */}
        <MovieReviews movieId={movieId} movieTitle={movie.title} />

        {recommendations.results.length > 0 && (
          <section>
            <MovieCarousel
              title="Recommended For You"
              movies={recommendations.results}
            />
          </section>
        )}
      </div>

      <Footer />
    </main>
  );
}

function CastSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-32" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex-shrink-0 w-32">
            <Skeleton className="aspect-[2/3] rounded-lg" />
            <Skeleton className="h-4 w-24 mt-2" />
            <Skeleton className="h-3 w-20 mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
}
