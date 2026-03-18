"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, User, Send, MessageSquare, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

interface Review {
  id: string;
  author: string;
  content: string;
  rating: number;
  createdAt: string;
  likes: number;
  isExpert?: boolean;
}

interface MovieReviewsProps {
  movieId: number;
  movieTitle: string;
}

// Mock expert reviews
const expertReviews: Review[] = [
  {
    id: "expert-1",
    author: "Roger Ebert Jr.",
    content:
      "A masterful piece of cinema that pushes the boundaries of storytelling. The visual effects are breathtaking, and the performances are nothing short of extraordinary.",
    rating: 9,
    createdAt: "2024-02-15",
    likes: 245,
    isExpert: true,
  },
  {
    id: "expert-2",
    author: "Maria Chen - Film Weekly",
    content:
      "This film represents a bold vision brought to life with meticulous attention to detail. Every frame is crafted with purpose, making it a must-watch for cinema enthusiasts.",
    rating: 8,
    createdAt: "2024-02-10",
    likes: 189,
    isExpert: true,
  },
];

// Mock user reviews
const initialUserReviews: Review[] = [
  {
    id: "user-1",
    author: "MovieFan2024",
    content:
      "Absolutely loved this movie! The storyline kept me on the edge of my seat throughout. Highly recommend watching it on the big screen.",
    rating: 9,
    createdAt: "2024-03-01",
    likes: 42,
  },
  {
    id: "user-2",
    author: "CinematicJourney",
    content:
      "Great visuals and solid acting. The pacing felt a bit slow in the middle, but the ending made up for it. Overall a worthwhile watch.",
    rating: 7,
    createdAt: "2024-02-28",
    likes: 28,
  },
  {
    id: "user-3",
    author: "FilmCritic101",
    content:
      "One of the best films I have seen this year. The director's vision is clear, and every scene serves a purpose. The score is hauntingly beautiful.",
    rating: 10,
    createdAt: "2024-02-25",
    likes: 56,
  },
];

export function MovieReviews({ movieId, movieTitle }: MovieReviewsProps) {
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ author: "", content: "", rating: 0 });
  const [hoverRating, setHoverRating] = useState(0);
  const [likedReviews, setLikedReviews] = useState<Set<string>>(new Set());

  // Load reviews from localStorage on mount
  useEffect(() => {
    const storedReviews = localStorage.getItem(`reviews-${movieId}`);
    if (storedReviews) {
      setUserReviews(JSON.parse(storedReviews));
    } else {
      setUserReviews(initialUserReviews);
    }

    const storedLikes = localStorage.getItem(`liked-reviews-${movieId}`);
    if (storedLikes) {
      setLikedReviews(new Set(JSON.parse(storedLikes)));
    }
  }, [movieId]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author.trim() || !newReview.content.trim() || newReview.rating === 0) {
      return;
    }

    const review: Review = {
      id: `user-${Date.now()}`,
      author: newReview.author,
      content: newReview.content,
      rating: newReview.rating,
      createdAt: new Date().toISOString().split("T")[0],
      likes: 0,
    };

    const updatedReviews = [review, ...userReviews];
    setUserReviews(updatedReviews);
    localStorage.setItem(`reviews-${movieId}`, JSON.stringify(updatedReviews));

    setNewReview({ author: "", content: "", rating: 0 });
    setShowReviewForm(false);
  };

  const handleLike = (reviewId: string) => {
    if (likedReviews.has(reviewId)) return;

    const newLikedReviews = new Set(likedReviews);
    newLikedReviews.add(reviewId);
    setLikedReviews(newLikedReviews);
    localStorage.setItem(`liked-reviews-${movieId}`, JSON.stringify([...newLikedReviews]));

    // Update likes count
    const updatedReviews = userReviews.map((r) =>
      r.id === reviewId ? { ...r, likes: r.likes + 1 } : r
    );
    setUserReviews(updatedReviews);
    localStorage.setItem(`reviews-${movieId}`, JSON.stringify(updatedReviews));
  };

  const StarRating = ({
    rating,
    interactive = false,
    size = "sm",
  }: {
    rating: number;
    interactive?: boolean;
    size?: "sm" | "lg";
  }) => {
    const displayRating = interactive ? hoverRating || newReview.rating : rating;
    const starSize = size === "lg" ? "w-8 h-8" : "w-4 h-4";

    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && setNewReview({ ...newReview, rating: star })}
            onMouseEnter={() => interactive && setHoverRating(star)}
            onMouseLeave={() => interactive && setHoverRating(0)}
            className={`${interactive ? "cursor-pointer hover:scale-110" : ""} transition-transform`}
          >
            <Star
              className={`${starSize} ${
                star <= displayRating
                  ? "fill-accent text-accent"
                  : "text-muted-foreground/30"
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const ReviewCard = ({ review }: { review: Review }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-6 rounded-xl ${
        review.isExpert
          ? "bg-primary/10 border border-primary/20"
          : "bg-card border border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              review.isExpert ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">{review.author}</span>
              {review.isExpert && (
                <span className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                  Expert
                </span>
              )}
            </div>
            <span className="text-sm text-muted-foreground">{review.createdAt}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-accent text-accent" />
          <span className="font-bold text-foreground">{review.rating}</span>
          <span className="text-muted-foreground">/10</span>
        </div>
      </div>

      <p className="text-muted-foreground leading-relaxed mb-4">{review.content}</p>

      <div className="flex items-center gap-4">
        <button
          onClick={() => !review.isExpert && handleLike(review.id)}
          disabled={likedReviews.has(review.id) || review.isExpert}
          className={`flex items-center gap-2 text-sm transition-colors ${
            likedReviews.has(review.id)
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <ThumbsUp className={`w-4 h-4 ${likedReviews.has(review.id) ? "fill-primary" : ""}`} />
          <span>{review.likes}</span>
        </button>
      </div>
    </motion.div>
  );

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Reviews</h2>
        </div>
        <Button
          onClick={() => setShowReviewForm(!showReviewForm)}
          variant={showReviewForm ? "outline" : "default"}
        >
          {showReviewForm ? "Cancel" : "Write a Review"}
        </Button>
      </div>

      {/* Review Form */}
      <AnimatePresence>
        {showReviewForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmitReview}
            className="p-6 rounded-xl bg-card border border-border space-y-4"
          >
            <h3 className="text-lg font-semibold text-foreground">
              Share your thoughts on {movieTitle}
            </h3>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Your Rating
              </label>
              <StarRating rating={newReview.rating} interactive size="lg" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Your Name
              </label>
              <Input
                placeholder="Enter your name or username"
                value={newReview.author}
                onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                className="bg-secondary border-border"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Your Review
              </label>
              <Textarea
                placeholder="What did you think of the movie?"
                value={newReview.content}
                onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                className="bg-secondary border-border min-h-[120px]"
              />
            </div>

            <Button
              type="submit"
              disabled={!newReview.author || !newReview.content || newReview.rating === 0}
              className="w-full"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Review
            </Button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Expert Reviews */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Expert Reviews</h3>
        <div className="grid gap-4">
          {expertReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>

      {/* User Reviews */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">
          User Reviews ({userReviews.length})
        </h3>
        <div className="grid gap-4">
          {userReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
