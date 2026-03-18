"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  User,
  Star,
  Clock,
  Heart,
  Settings,
  MessageSquare,
  Film,
  Sparkles,
  Check,
  Trash2,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MovieCard } from "@/components/movie-card";
import { Movie, genreMap, mockMovies, mockCastByMovie, mockDirectorsByMovie } from "@/lib/tmdb";

interface Review {
  id: string;
  movieId: number;
  movieTitle: string;
  author: string;
  content: string;
  rating: number;
  createdAt: string;
}

interface WatchedMovie {
  movieId: number;
  watchedAt: string;
}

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

type Tab = "overview" | "reviews" | "watchlist" | "preferences";

export function ProfileContent() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [preferredGenres, setPreferredGenres] = useState<number[]>([]);
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [recentlyWatched, setRecentlyWatched] = useState<WatchedMovie[]>([]);
  const [watchlist, setWatchlist] = useState<number[]>([]);
  const [userName, setUserName] = useState("Movie Lover");
  const [isEditingName, setIsEditingName] = useState(false);

  // Load all user data from localStorage
  useEffect(() => {
    // Load preferences
    const storedPrefs = localStorage.getItem("movie-preferences");
    if (storedPrefs) {
      setPreferredGenres(JSON.parse(storedPrefs));
    }

    // Load user name
    const storedName = localStorage.getItem("user-name");
    if (storedName) {
      setUserName(storedName);
    }

    // Load watchlist
    const storedWatchlist = localStorage.getItem("watchlist");
    if (storedWatchlist) {
      setWatchlist(JSON.parse(storedWatchlist));
    }

    // Load recently watched
    const storedWatched = localStorage.getItem("recently-watched");
    if (storedWatched) {
      setRecentlyWatched(JSON.parse(storedWatched));
    }

    // Aggregate reviews from all movies
    const allReviews: Review[] = [];
    mockMovies.forEach((movie) => {
      const movieReviews = localStorage.getItem(`reviews-${movie.id}`);
      if (movieReviews) {
        const reviews = JSON.parse(movieReviews);
        reviews.forEach((review: Review & { isExpert?: boolean }) => {
          if (!review.isExpert && review.id.startsWith("user-")) {
            allReviews.push({
              ...review,
              movieId: movie.id,
              movieTitle: movie.title,
            });
          }
        });
      }
    });
    setUserReviews(allReviews.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ));
  }, []);

  const toggleGenre = (genreId: number) => {
    const newPreferences = preferredGenres.includes(genreId)
      ? preferredGenres.filter((id) => id !== genreId)
      : [...preferredGenres, genreId];

    setPreferredGenres(newPreferences);
    localStorage.setItem("movie-preferences", JSON.stringify(newPreferences));
  };

  const removeFromWatchlist = (movieId: number) => {
    const newWatchlist = watchlist.filter((id) => id !== movieId);
    setWatchlist(newWatchlist);
    localStorage.setItem("watchlist", JSON.stringify(newWatchlist));
  };

  const clearRecentlyWatched = () => {
    setRecentlyWatched([]);
    localStorage.removeItem("recently-watched");
  };

  const saveName = () => {
    localStorage.setItem("user-name", userName);
    setIsEditingName(false);
  };

  const getRecommendations = (): Movie[] => {
    if (preferredGenres.length === 0) {
      return mockMovies.slice(0, 6);
    }
    return mockMovies
      .filter((movie) => movie.genre_ids?.some((id) => preferredGenres.includes(id)))
      .sort((a, b) => b.vote_average - a.vote_average)
      .slice(0, 6);
  };

  const getWatchlistMovies = (): Movie[] => {
    return mockMovies.filter((movie) => watchlist.includes(movie.id));
  };

  const getRecentlyWatchedMovies = (): Movie[] => {
    return recentlyWatched
      .map((w) => mockMovies.find((m) => m.id === w.movieId))
      .filter((m): m is Movie => m !== undefined)
      .slice(0, 10);
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <User className="w-4 h-4" /> },
    { id: "reviews", label: "My Reviews", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "watchlist", label: "Watchlist", icon: <Heart className="w-4 h-4" /> },
    { id: "preferences", label: "Preferences", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="mb-8">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-12 h-12 text-primary" />
          </div>
          <div>
            {isEditingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="text-2xl font-bold bg-secondary border border-border rounded px-3 py-1 text-foreground"
                  autoFocus
                />
                <Button size="sm" onClick={saveName}>
                  Save
                </Button>
                <Button size="sm" variant="outline" onClick={() => setIsEditingName(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <h1
                className="text-2xl md:text-3xl font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
                onClick={() => setIsEditingName(true)}
              >
                {userName}
              </h1>
            )}
            <p className="text-muted-foreground mt-1">
              {userReviews.length} reviews written
              {preferredGenres.length > 0 && ` | ${preferredGenres.length} favorite genres`}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-4">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2"
            >
              {tab.icon}
              {tab.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-10">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-xl bg-card border border-border text-center">
              <MessageSquare className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{userReviews.length}</div>
              <div className="text-sm text-muted-foreground">Reviews</div>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border text-center">
              <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{watchlist.length}</div>
              <div className="text-sm text-muted-foreground">Watchlist</div>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border text-center">
              <Eye className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{recentlyWatched.length}</div>
              <div className="text-sm text-muted-foreground">Watched</div>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border text-center">
              <Film className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{preferredGenres.length}</div>
              <div className="text-sm text-muted-foreground">Favorite Genres</div>
            </div>
          </div>

          {/* Recently Watched */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-foreground">Recently Watched</h2>
              </div>
              {recentlyWatched.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearRecentlyWatched}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear History
                </Button>
              )}
            </div>
            {getRecentlyWatchedMovies().length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {getRecentlyWatchedMovies().map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-xl border border-border">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No movies watched yet</p>
                <Link href="/">
                  <Button variant="link" className="mt-2">
                    Browse movies
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            )}
          </section>

          {/* Personalized Recommendations */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold text-foreground">Recommended For You</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {getRecommendations().map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            {preferredGenres.length > 0 && (
              <p className="text-sm text-muted-foreground mt-4 text-center">
                Based on: {preferredGenres.map((id) => genreMap[id]).join(", ")}
              </p>
            )}
          </section>

          {/* Recent Reviews */}
          {userReviews.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-bold text-foreground">Your Recent Reviews</h2>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab("reviews")}>
                  View all
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              <div className="grid gap-4">
                {userReviews.slice(0, 2).map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground mb-4">
            All Your Reviews ({userReviews.length})
          </h2>
          {userReviews.length > 0 ? (
            <div className="grid gap-4">
              {userReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-xl border border-border">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">You haven&apos;t written any reviews yet</p>
              <Link href="/">
                <Button>
                  Browse movies to review
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}

      {activeTab === "watchlist" && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Your Watchlist ({watchlist.length})
          </h2>
          {getWatchlistMovies().length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {getWatchlistMovies().map((movie) => (
                <div key={movie.id} className="relative group">
                  <MovieCard movie={movie} />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeFromWatchlist(movie.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-xl border border-border">
              <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Your watchlist is empty</p>
              <Link href="/">
                <Button>
                  Discover movies to add
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}

      {activeTab === "preferences" && (
        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Favorite Genres
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Select genres you enjoy to get better movie recommendations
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
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Profile Name
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              This name will be displayed on your reviews
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="flex-1 max-w-xs bg-secondary border border-border rounded px-3 py-2 text-foreground"
              />
              <Button onClick={saveName}>Save</Button>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Clear Data
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Reset your profile data stored in this browser
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  localStorage.removeItem("recently-watched");
                  setRecentlyWatched([]);
                }}
              >
                Clear Watch History
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  localStorage.removeItem("watchlist");
                  setWatchlist([]);
                }}
              >
                Clear Watchlist
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const movie = mockMovies.find((m) => m.id === review.movieId);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-xl bg-card border border-border"
    >
      <div className="flex gap-4">
        {movie && (
          <Link href={`/movie/${movie.id}`} className="shrink-0">
            <Image
              src={movie.poster_path ? `https://image.tmdb.org/t/p/w92${movie.poster_path}` : "/placeholder.svg"}
              alt={movie.title}
              width={60}
              height={90}
              className="rounded-lg object-cover"
            />
          </Link>
        )}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <Link
                href={`/movie/${review.movieId}`}
                className="font-semibold text-foreground hover:text-primary transition-colors"
              >
                {review.movieTitle}
              </Link>
              <p className="text-sm text-muted-foreground">{review.createdAt}</p>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-accent text-accent" />
              <span className="font-bold text-foreground">{review.rating}</span>
              <span className="text-muted-foreground">/10</span>
            </div>
          </div>
          <p className="text-muted-foreground line-clamp-2">{review.content}</p>
        </div>
      </div>
    </motion.div>
  );
}
