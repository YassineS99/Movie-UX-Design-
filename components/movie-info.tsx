"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Clock, Calendar } from "lucide-react";
import { MovieDetails, getImageUrl } from "@/lib/tmdb";

interface MovieInfoProps {
  movie: MovieDetails;
}

export function MovieInfo({ movie }: MovieInfoProps) {
  const releaseDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "N/A";

  return (
    <section className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8">
      {/* Poster */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl mx-auto md:mx-0 max-w-[300px] w-full"
      >
        <Image
          src={getImageUrl(movie.poster_path, "w500")}
          alt={movie.title}
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Details */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Synopsis</h2>
          <p className="text-muted-foreground leading-relaxed">
            {movie.overview}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {/* Rating */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Star className="w-4 h-4" />
              <span className="text-sm font-medium">Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-accent text-accent" />
              <span className="text-xl font-bold text-foreground">
                {movie.vote_average.toFixed(1)}
              </span>
              <span className="text-sm text-muted-foreground">/ 10</span>
            </div>
          </div>

          {/* Runtime */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Runtime</span>
            </div>
            <p className="text-xl font-bold text-foreground">{runtime}</p>
          </div>

          {/* Release Date */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">Release Date</span>
            </div>
            <p className="text-xl font-bold text-foreground">{releaseDate}</p>
          </div>
        </div>

        {/* Genres */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">Genres</h3>
          <div className="flex flex-wrap gap-2">
            {movie.genres?.map((genre) => (
              <span
                key={genre.id}
                className="px-4 py-2 text-sm font-medium bg-secondary rounded-lg text-secondary-foreground"
              >
                {genre.name}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
