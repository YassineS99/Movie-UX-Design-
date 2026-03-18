"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Movie, getBackdropUrl, getGenreNames } from "@/lib/tmdb";

interface HeroSectionProps {
  movies: Movie[];
}

export function HeroSection({ movies }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredMovies = movies.slice(0, 5);
  const currentMovie = featuredMovies[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredMovies.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredMovies.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredMovies.length);
  };

  const genres = currentMovie.genre_ids
    ? getGenreNames(currentMovie.genre_ids)
    : currentMovie.genres?.map((g) => g.name) || [];

  return (
    <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <Image
            src={getBackdropUrl(currentMovie.backdrop_path)}
            alt={currentMovie.title}
            fill
            className="object-cover"
            priority
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 flex items-end pb-20 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMovie.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl space-y-4"
            >
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1 text-accent">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold">
                    {currentMovie.vote_average.toFixed(1)}
                  </span>
                </div>
                <span className="text-muted-foreground">
                  {new Date(currentMovie.release_date).getFullYear()}
                </span>
                {genres.length > 0 && (
                  <div className="flex gap-2">
                    {genres.map((genre) => (
                      <span
                        key={genre}
                        className="px-2 py-0.5 text-xs font-medium bg-secondary/80 rounded"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance">
                {currentMovie.title}
              </h1>

              <p className="text-base md:text-lg text-muted-foreground line-clamp-3 max-w-xl">
                {currentMovie.overview}
              </p>

              <div className="flex gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Link href={`/movie/${currentMovie.id}`}>
                    <Play className="w-5 h-5 mr-2 fill-current" />
                    Watch Trailer
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-border bg-background/50 backdrop-blur-sm hover:bg-secondary"
                >
                  <Link href={`/movie/${currentMovie.id}`}>
                    <Info className="w-5 h-5 mr-2" />
                    More Info
                  </Link>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators */}
          <div className="flex items-center gap-2 mt-8">
            {featuredMovies.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-4 bg-muted-foreground/50 hover:bg-muted-foreground"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/30 backdrop-blur-sm hover:bg-background/50 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/30 backdrop-blur-sm hover:bg-background/50 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </section>
  );
}
