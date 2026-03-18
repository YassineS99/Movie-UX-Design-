import { Metadata } from "next";
import { ProfileContent } from "@/components/profile-content";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "My Profile - IMDB Films",
  description: "View your preferences, reviews, watchlist, and recently watched movies",
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        <ProfileContent />
      </div>
      <Footer />
    </main>
  );
}
