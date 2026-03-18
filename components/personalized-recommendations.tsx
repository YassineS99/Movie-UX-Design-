"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, Sparkles, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MovieCard } from "@/components/movie-card";
import { Movie, genreMap, mockMovies } from "@/lib/tmdb";

const availableGenres = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 878, name: "Science Fiction" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 14, name: "Fantasy" },
  { id: 53, name: "Thriller" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
];

interface PersonalizedRecommendationsProps {
  allMovies: Movie[];
}

export function PersonalizedRecommendations({
  allMovies,
}: PersonalizedRecommendationsProps) {
  const [preferredGenres, setPreferredGenres] = useState<number[]>([]);
  const [showPreferences, setShowPreferences] = useState(false);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);

  // Load preferences from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("movie-preferences");
    if (stored) {
      setPreferredGenres(JSON.parse(stored));
    }
  }, []);

  // Generate recommendations based on preferences
  useEffect(() => {
    if (preferredGenres.length === 0) {
      // Show random popular movies if no preferences
      const shuffled = [...allMovies].sort(() => 0.5 - Math.random());
      setRecommendations(shuffled.slice(0, 6));
      return;
    }

    // Filter movies that match preferred genres
    const filtered = allMovies.filter((movie) =>
      movie.genre_ids?.some((id) => preferredGenres.includes(id))
    );

    // Sort by rating and take top 6
    const sorted = filtered.sort((a, b) => b.vote_average - a.vote_average);
    setRecommendations(sorted.slice(0, 6));
  }, [preferredGenres, allMovies]);

  const toggleGenre = (genreId: number) => {
    const newPreferences = preferredGenres.includes(genreId)
      ? preferredGenres.filter((id) => id !== genreId)
      : [...preferredGenres, genreId];

    setPreferredGenres(newPreferences);
    localStorage.setItem("movie-preferences", JSON.stringify(newPreferences));
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">
            Personalized For You
          </h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowPreferences(!showPreferences)}
        >
          <Settings className="w-4 h-4 mr-2" />
          Customize
        </Button>
      </div>

      {/* Preferences Panel */}
      {showPreferences && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">
              Select Your Favorite Genres
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowPreferences(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Choose genres you enjoy to get better movie recommendations
          </p>
          <div className="flex flex-wrap gap-2">
            {availableGenres.map((genre) => {
              const isSelected = preferredGenres.includes(genre.id);
              return (
                <button
                  key={genre.id}
                  onClick={() => toggleGenre(genre.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4" />}
                  {genre.name}
                </button>
              );
            })}
          </div>
          {preferredGenres.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="mt-4"
              onClick={() => {
                setPreferredGenres([]);
                localStorage.removeItem("movie-preferences");
              }}
            >
              Clear All Preferences
            </Button>
          )}
        </motion.div>
      )}

      {/* Recommendations Grid */}
      {recommendations.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {recommendations.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <MovieCard movie={movie} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No recommendations available. Try selecting some genres above!
          </p>
        </div>
      )}

      {preferredGenres.length > 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Based on your preferences:{" "}
          {preferredGenres.map((id) => genreMap[id]).join(", ")}
        </p>
      )}
    </section>
  );
}
