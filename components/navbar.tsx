"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Film, User, Clapperboard, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SearchFilter = "all" | "title" | "genre" | "director" | "cast";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFilter, setSearchFilter] = useState<SearchFilter>("all");
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}&filter=${searchFilter}`);
      setIsSearchOpen(false);
      setSearchQuery("");
      setSearchFilter("all");
    }
  };

  const filterOptions: { value: SearchFilter; label: string; icon: React.ReactNode }[] = [
    { value: "all", label: "All", icon: <Search className="w-4 h-4" /> },
    { value: "title", label: "Title", icon: <Film className="w-4 h-4" /> },
    { value: "genre", label: "Genre", icon: <Tag className="w-4 h-4" /> },
    { value: "director", label: "Director", icon: <Clapperboard className="w-4 h-4" /> },
    { value: "cast", label: "Cast", icon: <User className="w-4 h-4" /> },
  ];

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#now-playing", label: "Now Playing" },
    { href: "/#popular", label: "Popular" },
    { href: "/#top-rated", label: "Top Rated" },
    { href: "/genre/28", label: "Action" },
    { href: "/genre/35", label: "Comedy" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-gradient-to-b from-background/80 to-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Film className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">IMDB Films</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Search, Profile and Menu */}
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-foreground"
            >
              {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              <span className="sr-only">Search</span>
            </Button>

            {/* Profile Button */}
            <Link href="/profile">
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground"
              >
                <User className="w-5 h-5" />
                <span className="sr-only">Profile</span>
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>

        {/* Search Panel */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-border overflow-hidden"
            >
              <div className="py-4 space-y-4">
                {/* Filter Options */}
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm text-muted-foreground self-center mr-2">Search by:</span>
                  {filterOptions.map((option) => (
                    <Button
                      key={option.value}
                      variant={searchFilter === option.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSearchFilter(option.value)}
                      className="flex items-center gap-2"
                    >
                      {option.icon}
                      {option.label}
                    </Button>
                  ))}
                </div>

                {/* Search Input */}
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    type="search"
                    placeholder={
                      searchFilter === "all"
                        ? "Search movies by title, genre, director, or cast..."
                        : `Search by ${searchFilter}...`
                    }
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-secondary border-border"
                    autoFocus
                  />
                  <Button type="submit" className="px-6">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </form>

                {/* Quick Suggestions */}
                <div className="text-sm text-muted-foreground">
                  <span className="mr-2">Popular searches:</span>
                  {["Action", "Christopher Nolan", "Leonardo DiCaprio", "Dune"].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setSearchQuery(term);
                      }}
                      className="inline-block mr-2 px-2 py-1 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-border"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/profile"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="w-4 h-4" />
                My Profile
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
