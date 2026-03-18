"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Cast, getImageUrl } from "@/lib/tmdb";

interface CastSectionProps {
  cast: Cast[];
}

export function CastSection({ cast }: CastSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.5;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (cast.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-foreground"
        >
          Cast
        </motion.h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            className="rounded-full border-border hover:bg-secondary"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="sr-only">Scroll left</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            className="rounded-full border-border hover:bg-secondary"
          >
            <ChevronRight className="w-5 h-5" />
            <span className="sr-only">Scroll right</span>
          </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
      >
        {cast.map((person, index) => (
          <motion.div
            key={person.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex-shrink-0 w-32 group"
          >
            <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-secondary mb-3">
              {person.profile_path ? (
                <Image
                  src={getImageUrl(person.profile_path, "w200")}
                  alt={person.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-secondary">
                  <User className="w-12 h-12 text-muted-foreground" />
                </div>
              )}
            </div>
            <h3 className="font-medium text-sm text-foreground line-clamp-1">
              {person.name}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {person.character}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
