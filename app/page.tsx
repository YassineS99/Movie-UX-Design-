import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { MovieCarousel } from "@/components/movie-carousel";
import { GenreNavigation } from "@/components/genre-navigation";
import { PersonalizedRecommendations } from "@/components/personalized-recommendations";
import { Footer } from "@/components/footer";
import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from "@/lib/tmdb";

export default async function HomePage() {
  const [nowPlaying, popular, topRated, upcoming] = await Promise.all([
    getNowPlayingMovies(),
    getPopularMovies(),
    getTopRatedMovies(),
    getUpcomingMovies(),
  ]);

  // Combine all movies for personalized recommendations
  const allMovies = [
    ...nowPlaying.results,
    ...popular.results,
    ...topRated.results,
  ].filter(
    (movie, index, self) => self.findIndex((m) => m.id === movie.id) === index
  );

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <HeroSection movies={nowPlaying.results} />

      <div className="container mx-auto px-4 md:px-6 py-12 space-y-16">
        {/* Genre Navigation */}
        <GenreNavigation />

        <section id="now-playing">
          <MovieCarousel title="Now Playing" movies={nowPlaying.results} />
        </section>

        {/* Personalized Recommendations */}
        <PersonalizedRecommendations allMovies={allMovies} />

        <section id="popular">
          <MovieCarousel title="Popular Movies" movies={popular.results} />
        </section>

        <section id="top-rated">
          <MovieCarousel title="Top Rated" movies={topRated.results} />
        </section>

        <section id="upcoming">
          <MovieCarousel title="Coming Soon" movies={upcoming.results} />
        </section>
      </div>

      <Footer />
    </main>
  );
}
