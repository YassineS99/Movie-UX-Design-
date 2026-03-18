"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Star, Clock, Calendar, X, Heart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MovieDetails, Video, getBackdropUrl } from "@/lib/tmdb";

interface MovieHeroProps {
  movie: MovieDetails;
  trailer?: Video;
}

export function MovieHero({ movie, trailer }: MovieHeroProps) {
  const [showTrailer, setShowTrailer] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [isWatched, setIsWatched] = useState(false);

  useEffect(() => {
    // Check if movie is in watchlist
    const watchlist = localStorage.getItem("watchlist");
    if (watchlist) {
      const ids = JSON.parse(watchlist);
      setIsInWatchlist(ids.includes(movie.id));
    }

    // Check if movie is watched
    const watched = localStorage.getItem("recently-watched");
    if (watched) {
      const items = JSON.parse(watched);
      setIsWatched(items.some((w: { movieId: number }) => w.movieId === movie.id));
    }
  }, [movie.id]);

  const toggleWatchlist = () => {
    const watchlist = localStorage.getItem("watchlist");
    let ids: number[] = watchlist ? JSON.parse(watchlist) : [];

    if (isInWatchlist) {
      ids = ids.filter((id) => id !== movie.id);
    } else {
      ids.push(movie.id);
    }

    localStorage.setItem("watchlist", JSON.stringify(ids));
    setIsInWatchlist(!isInWatchlist);
  };

  const markAsWatched = () => {
    const watched = localStorage.getItem("recently-watched");
    let items: { movieId: number; watchedAt: string }[] = watched ? JSON.parse(watched) : [];

    if (!isWatched) {
      items = items.filter((w) => w.movieId !== movie.id);
      items.unshift({ movieId: movie.id, watchedAt: new Date().toISOString() });
      // Keep only last 20 watched movies
      items = items.slice(0, 20);
      localStorage.setItem("recently-watched", JSON.stringify(items));
      setIsWatched(true);
    }
  };

  const genres = movie.genres?.map((g) => g.name) || [];
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "N/A";

  return (
    <>
      <section className="relative min-h-[80vh] md:min-h-[90vh] w-full overflow-hidden">
        {/* Background with trailer or backdrop */}
        {showTrailer && trailer ? (
          <div className="absolute inset-0 z-10">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&loop=1&playlist=${trailer.key}&controls=0&showinfo=0&rel=0&modestbranding=1`}
              className="w-full h-full object-cover"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title={`${movie.title} trailer`}
            />
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute top-24 right-4 z-20 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
              aria-label="Close trailer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={getBackdropUrl(movie.backdrop_path)}
              alt={movie.title}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        )}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent z-10" />

        {/* Content */}
        <div className="absolute inset-0 flex items-end pb-16 md:pb-24 z-20">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-3xl space-y-6"
            >
              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-accent">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold text-lg">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{releaseYear}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{runtime}</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground text-balance">
                {movie.title}
              </h1>

              {/* Tagline */}
              {movie.tagline && (
                <p className="text-lg md:text-xl text-muted-foreground italic">
                  {`"${movie.tagline}"`}
                </p>
              )}

              {/* Genres */}
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 text-sm font-medium bg-secondary/80 backdrop-blur-sm rounded-full"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Overview */}
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl line-clamp-4">
                {movie.overview}
              </p>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-3"
              >
                {trailer && !showTrailer && (
                  <Button
                    size="lg"
                    onClick={() => setShowTrailer(true)}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Play className="w-5 h-5 mr-2 fill-current" />
                    Watch Trailer
                  </Button>
                )}
                <Button
                  size="lg"
                  variant={isInWatchlist ? "secondary" : "outline"}
                  onClick={toggleWatchlist}
                >
                  <Heart
                    className={`w-5 h-5 mr-2 ${isInWatchlist ? "fill-primary text-primary" : ""}`}
                  />
                  {isInWatchlist ? "In Watchlist" : "Add to Watchlist"}
                </Button>
                <Button
                  size="lg"
                  variant={isWatched ? "secondary" : "outline"}
                  onClick={markAsWatched}
                  disabled={isWatched}
                >
                  <Check className={`w-5 h-5 mr-2 ${isWatched ? "text-green-500" : ""}`} />
                  {isWatched ? "Watched" : "Mark as Watched"}
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fullscreen Trailer Modal */}
      {showTrailer && trailer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
        >
          <button
            onClick={() => setShowTrailer(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            aria-label="Close trailer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="w-full max-w-5xl aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`}
              className="w-full h-full rounded-lg"
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
              title={`${movie.title} trailer`}
            />
          </div>
        </motion.div>
      )}
    </>
  );
}
