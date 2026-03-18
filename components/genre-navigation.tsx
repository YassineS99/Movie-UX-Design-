"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const genres = [
  { id: 28, name: "Action", color: "bg-red-500/10 hover:bg-red-500/20 border-red-500/30 text-red-400" },
  { id: 35, name: "Comedy", color: "bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-400" },
  { id: 18, name: "Drama", color: "bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30 text-blue-400" },
  { id: 878, name: "Sci-Fi", color: "bg-cyan-500/10 hover:bg-cyan-500/20 border-cyan-500/30 text-cyan-400" },
  { id: 27, name: "Horror", color: "bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/30 text-purple-400" },
  { id: 10749, name: "Romance", color: "bg-pink-500/10 hover:bg-pink-500/20 border-pink-500/30 text-pink-400" },
  { id: 14, name: "Fantasy", color: "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30 text-emerald-400" },
  { id: 53, name: "Thriller", color: "bg-slate-500/10 hover:bg-slate-500/20 border-slate-500/30 text-slate-400" },
];

export function GenreNavigation() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Browse by Genre</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {genres.map((genre, index) => (
          <motion.div
            key={genre.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              href={`/genre/${genre.id}`}
              className={`group flex items-center justify-center px-4 py-3 rounded-lg border ${genre.color} transition-all duration-300`}
            >
              <span className="text-sm font-semibold tracking-wide">
                {genre.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
