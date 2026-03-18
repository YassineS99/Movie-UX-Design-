"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Play } from "lucide-react";
import { Movie, getImageUrl, getGenreNames } from "@/lib/tmdb";

interface MovieCardProps {
  movie: Movie;
  priority?: boolean;
}

export function MovieCard({ movie, priority = false }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const genres = movie.genre_ids ? getGenreNames(movie.genre_ids) : movie.genres?.map(g => g.name) || [];
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A";

  return (
    <Link href={`/movie/${movie.id}`}>
      <motion.div
        className="relative group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-secondary">
          <motion.div
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full h-full"
          >
            <Image
              src={getImageUrl(movie.poster_path)}
              alt={movie.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              priority={priority}
            />
          </motion.div>

          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"
          />

          {/* View Details button on hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium">
              <Play className="w-4 h-4 fill-current" />
              View Details
            </div>
          </motion.div>

          {/* Rating badge */}
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-md">
            <Star className="w-3 h-3 fill-accent text-accent" />
            <span className="text-xs font-semibold text-foreground">
              {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Movie info below poster */}
        <div className="mt-3 space-y-1">
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{releaseYear}</span>
            {genres.length > 0 && (
              <>
                <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                <span className="line-clamp-1">{genres[0]}</span>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
