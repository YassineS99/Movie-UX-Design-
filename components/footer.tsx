import Link from "next/link";
import { Film, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Film className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">IMDB Films</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your ultimate destination for discovering movies. Browse, search,
              and find your next favorite film.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#now-playing"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Now Playing
                </Link>
              </li>
              <li>
                <Link
                  href="/#popular"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Popular
                </Link>
              </li>
              <li>
                <Link
                  href="/#top-rated"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Top Rated
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/genre/28"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Action
                </Link>
              </li>
              <li>
                <Link
                  href="/genre/35"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Comedy
                </Link>
              </li>
              <li>
                <Link
                  href="/genre/18"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Drama
                </Link>
              </li>
              <li>
                <Link
                  href="/genre/878"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Science Fiction
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Data provided by{" "}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              TMDB
            </a>
            . This product uses the TMDB API but is not endorsed or certified by
            TMDB.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {new Date().getFullYear()} IMDB Films. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
