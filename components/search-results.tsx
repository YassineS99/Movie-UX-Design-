"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { MovieCard } from "@/components/movie-card";
import { Movie, searchMovies } from "@/lib/tmdb";
import { Spinner } from "@/components/ui/spinner";

interface SearchResultsProps {
  query: string;
  filter?: string;
}

export function SearchResults({ query, filter = "all" }: SearchResultsProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}&filter=${filter}`);
        const data = await response.json();
        setMovies(data.results || []);
      } catch (error) {
        console.log("[v0] Search error:", error);
        setMovies([]);
      } finally {
        setIsLoading(false);
      }
    }

    if (query) {
      fetchResults();
    }
  }, [query, filter]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner className="w-8 h-8 text-primary" />
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="text-center py-20">
        <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold text-foreground mb-2">
          No results found
        </h2>
        <p className="text-muted-foreground">
          {`We couldn't find any movies matching "${query}". Try a different search term.`}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Found {movies.length} {movies.length === 1 ? "movie" : "movies"}
      </p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
      >
        {movies.map((movie, index) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <MovieCard movie={movie} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
