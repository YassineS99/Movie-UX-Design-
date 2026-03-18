// Types
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids?: number[];
  genres?: Genre[];
  runtime?: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number;
  tagline?: string;
}

// Genre map for mock data
export const genreMap: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

// Mock data for when API key is not available
export const mockMovies: Movie[] = [
  {
    id: 1,
    title: "Dune: Part Two",
    overview: "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family.",
    poster_path: "/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
    backdrop_path: "/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    release_date: "2024-02-27",
    vote_average: 8.3,
    genre_ids: [878, 12],
  },
  {
    id: 2,
    title: "Oppenheimer",
    overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop_path: "/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    release_date: "2023-07-19",
    vote_average: 8.1,
    genre_ids: [18, 36],
  },
  {
    id: 3,
    title: "The Batman",
    overview: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
    poster_path: "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    backdrop_path: "/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    release_date: "2022-03-01",
    vote_average: 7.7,
    genre_ids: [80, 9648, 53],
  },
  {
    id: 4,
    title: "Avatar: The Way of Water",
    overview: "Set more than a decade after the events of the first film, learn the story of the Sully family, the trouble that follows them, and the lengths they go to keep each other safe.",
    poster_path: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    backdrop_path: "/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
    release_date: "2022-12-14",
    vote_average: 7.6,
    genre_ids: [878, 12, 28],
  },
  {
    id: 5,
    title: "Spider-Man: Across the Spider-Verse",
    overview: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    poster_path: "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    backdrop_path: "/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    release_date: "2023-05-31",
    vote_average: 8.4,
    genre_ids: [16, 28, 12],
  },
  {
    id: 6,
    title: "Interstellar",
    overview: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop_path: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    release_date: "2014-11-05",
    vote_average: 8.4,
    genre_ids: [12, 18, 878],
  },
  {
    id: 7,
    title: "The Dark Knight",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
    release_date: "2008-07-16",
    vote_average: 8.5,
    genre_ids: [18, 28, 80, 53],
  },
  {
    id: 8,
    title: "Inception",
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop_path: "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    release_date: "2010-07-15",
    vote_average: 8.4,
    genre_ids: [28, 878, 12],
  },
  {
    id: 9,
    title: "Gladiator II",
    overview: "Years after witnessing the death of Maximus at the hands of his uncle, Lucius must enter the Colosseum after the powerful Emperors of Rome conquer his home.",
    poster_path: "/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg",
    backdrop_path: "/417tYZ4XUyJrtyZXj7HpvWf1E8f.jpg",
    release_date: "2024-11-13",
    vote_average: 6.8,
    genre_ids: [28, 12, 18],
  },
  {
    id: 10,
    title: "Deadpool & Wolverine",
    overview: "Deadpool is offered a place in the Marvel Cinematic Universe by the Time Variance Authority, but instead recruits a variant of Wolverine to save his universe from extinction.",
    poster_path: "/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    backdrop_path: "/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
    release_date: "2024-07-24",
    vote_average: 7.7,
    genre_ids: [28, 35, 878],
  },
];

export const mockMovieDetails: Record<number, MovieDetails> = {
  1: {
    ...mockMovies[0],
    genres: [{ id: 878, name: "Science Fiction" }, { id: 12, name: "Adventure" }],
    runtime: 166,
    tagline: "Long live the fighters.",
  },
  2: {
    ...mockMovies[1],
    genres: [{ id: 18, name: "Drama" }, { id: 36, name: "History" }],
    runtime: 181,
    tagline: "The world forever changes.",
  },
  3: {
    ...mockMovies[2],
    genres: [{ id: 80, name: "Crime" }, { id: 9648, name: "Mystery" }, { id: 53, name: "Thriller" }],
    runtime: 176,
    tagline: "Unmask the truth.",
  },
  4: {
    ...mockMovies[3],
    genres: [{ id: 878, name: "Science Fiction" }, { id: 12, name: "Adventure" }, { id: 28, name: "Action" }],
    runtime: 192,
    tagline: "Return to Pandora.",
  },
  5: {
    ...mockMovies[4],
    genres: [{ id: 16, name: "Animation" }, { id: 28, name: "Action" }, { id: 12, name: "Adventure" }],
    runtime: 140,
    tagline: "It's how you wear the mask that matters.",
  },
  6: {
    ...mockMovies[5],
    genres: [{ id: 12, name: "Adventure" }, { id: 18, name: "Drama" }, { id: 878, name: "Science Fiction" }],
    runtime: 169,
    tagline: "Mankind was born on Earth. It was never meant to die here.",
  },
  7: {
    ...mockMovies[6],
    genres: [{ id: 18, name: "Drama" }, { id: 28, name: "Action" }, { id: 80, name: "Crime" }, { id: 53, name: "Thriller" }],
    runtime: 152,
    tagline: "Why so serious?",
  },
  8: {
    ...mockMovies[7],
    genres: [{ id: 28, name: "Action" }, { id: 878, name: "Science Fiction" }, { id: 12, name: "Adventure" }],
    runtime: 148,
    tagline: "Your mind is the scene of the crime.",
  },
  9: {
    ...mockMovies[8],
    genres: [{ id: 28, name: "Action" }, { id: 12, name: "Adventure" }, { id: 18, name: "Drama" }],
    runtime: 148,
    tagline: "Prepare to be entertained.",
  },
  10: {
    ...mockMovies[9],
    genres: [{ id: 28, name: "Action" }, { id: 35, name: "Comedy" }, { id: 878, name: "Science Fiction" }],
    runtime: 127,
    tagline: "Come together.",
  },
};

// Cast data per movie
export const mockCastByMovie: Record<number, Cast[]> = {
  1: [ // Dune: Part Two
    { id: 1, name: "Timothée Chalamet", character: "Paul Atreides", profile_path: "/BE2sdjpgsa2rNTFa66f7upkaOP.jpg" },
    { id: 2, name: "Zendaya", character: "Chani", profile_path: "/oGIAZWMbdL5EKcJRLlH0oAu0NWi.jpg" },
    { id: 3, name: "Rebecca Ferguson", character: "Lady Jessica", profile_path: "/lJloTOheuQSirSLXNA3JHsrMNfH.jpg" },
    { id: 4, name: "Josh Brolin", character: "Gurney Halleck", profile_path: "/sX2etBbIkxRaCsATyw5ZpOVMPTD.jpg" },
    { id: 5, name: "Austin Butler", character: "Feyd-Rautha", profile_path: "/jSU5zzPL2xa7mashFBPaohbM0Ci.jpg" },
    { id: 6, name: "Florence Pugh", character: "Princess Irulan", profile_path: "/fhEsn35uAwUfCLABKHxs0RkYnah.jpg" },
  ],
  2: [ // Oppenheimer
    { id: 10, name: "Cillian Murphy", character: "J. Robert Oppenheimer", profile_path: "/llkbyWKwpfowZ6C8gvOxm6PIvAa.jpg" },
    { id: 11, name: "Emily Blunt", character: "Kitty Oppenheimer", profile_path: "/5nCSG5TL1bP1geD8aaBfaLnLLCD.jpg" },
    { id: 12, name: "Matt Damon", character: "Leslie Groves", profile_path: "/ehBZFfWrmyeQJxooVEgqaLXHerM.jpg" },
    { id: 13, name: "Robert Downey Jr.", character: "Lewis Strauss", profile_path: "/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg" },
    { id: 14, name: "Florence Pugh", character: "Jean Tatlock", profile_path: "/fhEsn35uAwUfCLABKHxs0RkYnah.jpg" },
    { id: 15, name: "Josh Hartnett", character: "Ernest Lawrence", profile_path: "/lhjsTWdAMEuTLTJGJGnqLpFqNGz.jpg" },
  ],
  3: [ // The Batman
    { id: 20, name: "Robert Pattinson", character: "Bruce Wayne / Batman", profile_path: "/8A4PS5XHSKBiibXEkRAVQUHvbWY.jpg" },
    { id: 21, name: "Zoë Kravitz", character: "Selina Kyle / Catwoman", profile_path: "/qjfj8sN8cFhQKEO4I1jrEpRk2MV.jpg" },
    { id: 22, name: "Paul Dano", character: "Edward Nashton / Riddler", profile_path: "/t9ppALTIBhCNoLGRN3pqfjJqvUn.jpg" },
    { id: 23, name: "Jeffrey Wright", character: "Lt. James Gordon", profile_path: "/wJAMXGkK8ai9IVQCmkhdcXv3VLQ.jpg" },
    { id: 24, name: "Colin Farrell", character: "Oz / Penguin", profile_path: "/lSC3bnrFR6NdJmgz5sXMrPbqWL5.jpg" },
    { id: 25, name: "Andy Serkis", character: "Alfred Pennyworth", profile_path: "/eNGBMIhnITMqwTtNxWPZv1nrk7x.jpg" },
  ],
  4: [ // Avatar: The Way of Water
    { id: 30, name: "Sam Worthington", character: "Jake Sully", profile_path: "/mflBcox36s9ZPbsZPVocvscDiPG.jpg" },
    { id: 31, name: "Zoe Saldaña", character: "Neytiri", profile_path: "/vQWpLbGhqrfbdQnkhsR0jc0uAqL.jpg" },
    { id: 32, name: "Sigourney Weaver", character: "Kiri", profile_path: "/flfhep27iBxseZIlxQlSF31A3Ub.jpg" },
    { id: 33, name: "Stephen Lang", character: "Colonel Miles Quaritch", profile_path: "/8Ti77Y4JdeUQGz8FVMB8pLovl2h.jpg" },
    { id: 34, name: "Kate Winslet", character: "Ronal", profile_path: "/e3tdop3WhseRnn8KwMVLAV25Ybv.jpg" },
    { id: 35, name: "Cliff Curtis", character: "Tonowari", profile_path: "/7qYVPYjGmk2uQGZzYzMTAHvGHE8.jpg" },
  ],
  5: [ // Spider-Man: Across the Spider-Verse
    { id: 40, name: "Shameik Moore", character: "Miles Morales (voice)", profile_path: "/uJNaSTz4jPNnMknoVpRIN5JMBZl.jpg" },
    { id: 41, name: "Hailee Steinfeld", character: "Gwen Stacy (voice)", profile_path: "/dxSDWkiVaC6JYjrV3XRAZI7HOSS.jpg" },
    { id: 42, name: "Oscar Isaac", character: "Miguel O'Hara (voice)", profile_path: "/dW5U5yrIIPmMjRThR9KT2xH6nTz.jpg" },
    { id: 43, name: "Jake Johnson", character: "Peter B. Parker (voice)", profile_path: "/bGb0V22fBpflMB8UvOOiAGxCVjG.jpg" },
    { id: 44, name: "Daniel Kaluuya", character: "Hobie Brown (voice)", profile_path: "/iJM01a4RBpuXiL4mhWQ1rRs2qdj.jpg" },
    { id: 45, name: "Issa Rae", character: "Jessica Drew (voice)", profile_path: "/v6bz8SnG0G3bOOkm9SClxdH5EIb.jpg" },
  ],
  6: [ // Interstellar
    { id: 50, name: "Matthew McConaughey", character: "Joseph Cooper", profile_path: "/sY2mwpafcwqyYS1sOxyIWDl65PG.jpg" },
    { id: 51, name: "Anne Hathaway", character: "Dr. Amelia Brand", profile_path: "/tLelKoPNiyJCSEtQTz1FGv4TLGc.jpg" },
    { id: 52, name: "Jessica Chastain", character: "Murphy Cooper", profile_path: "/lodMzLKSdrPcBry6TdoDsMN3Vge.jpg" },
    { id: 53, name: "Michael Caine", character: "Professor Brand", profile_path: "/bVZRMlpjTAO2pJK6v90buFgVbSW.jpg" },
    { id: 54, name: "Matt Damon", character: "Dr. Mann", profile_path: "/ehBZFfWrmyeQJxooVEgqaLXHerM.jpg" },
    { id: 55, name: "Mackenzie Foy", character: "Young Murphy", profile_path: "/vVs2sxZ4Q7LmOmSbfKRPNblb2bK.jpg" },
  ],
  7: [ // The Dark Knight
    { id: 60, name: "Christian Bale", character: "Bruce Wayne / Batman", profile_path: "/qCpZn2e3dimwbryLnqxZuI88PTi.jpg" },
    { id: 61, name: "Heath Ledger", character: "Joker", profile_path: "/5Y9HnYYa9jF4NunY9lSgJGjSe8E.jpg" },
    { id: 62, name: "Aaron Eckhart", character: "Harvey Dent", profile_path: "/ayTr3SIYLlon6A1YDWK58cOLIRX.jpg" },
    { id: 63, name: "Michael Caine", character: "Alfred", profile_path: "/bVZRMlpjTAO2pJK6v90buFgVbSW.jpg" },
    { id: 64, name: "Gary Oldman", character: "Jim Gordon", profile_path: "/8PgFRsP4qsXBnz7IwRV6OjGu3Ru.jpg" },
    { id: 65, name: "Morgan Freeman", character: "Lucius Fox", profile_path: "/oIciQWr8VwKoR8TmAw1owaiZFyb.jpg" },
  ],
  8: [ // Inception
    { id: 70, name: "Leonardo DiCaprio", character: "Dom Cobb", profile_path: "/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg" },
    { id: 71, name: "Joseph Gordon-Levitt", character: "Arthur", profile_path: "/zSuXCR6xCKIgo7wvbpXSqGlVb45.jpg" },
    { id: 72, name: "Elliot Page", character: "Ariadne", profile_path: "/qX3G33hXCnKLNnmZ8xYFdbKiOJv.jpg" },
    { id: 73, name: "Tom Hardy", character: "Eames", profile_path: "/9LGFkxJkkyVYYgyB3RMcpzD5XKH.jpg" },
    { id: 74, name: "Marion Cotillard", character: "Mal", profile_path: "/lopgxJjT7vBzEtNZskqfPs6KDGQ.jpg" },
    { id: 75, name: "Ken Watanabe", character: "Saito", profile_path: "/psAXOYp9SBOXvg6AXzARDedNQ9P.jpg" },
  ],
  9: [ // Gladiator II
    { id: 80, name: "Paul Mescal", character: "Lucius", profile_path: "/re3FdI3HmwCCekFGbq1SQQCm7p4.jpg" },
    { id: 81, name: "Pedro Pascal", character: "General Marcus Acacius", profile_path: "/9VYK7oxcqhjd5LAH6ZFJxsBVANq.jpg" },
    { id: 82, name: "Denzel Washington", character: "Macrinus", profile_path: "/khMq8LLTtppJlK4u7bLULkpSFru.jpg" },
    { id: 83, name: "Connie Nielsen", character: "Lucilla", profile_path: "/bi1GlT1SqZkbXGXaRv3Y2mGg5vD.jpg" },
    { id: 84, name: "Joseph Quinn", character: "Emperor Geta", profile_path: "/cWkQT7Fz6bZWzLfN4xqChGh3VjB.jpg" },
    { id: 85, name: "Fred Hechinger", character: "Emperor Caracalla", profile_path: "/r4HCAACgkxBJA81lkf5kF2kexl.jpg" },
  ],
  10: [ // Deadpool & Wolverine
    { id: 90, name: "Ryan Reynolds", character: "Wade Wilson / Deadpool", profile_path: "/2Orm6l3z3zukF1q0AgIOUqvwLeB.jpg" },
    { id: 91, name: "Hugh Jackman", character: "Logan / Wolverine", profile_path: "/oX6CpXmnXCHLyqsa4NEed1DZAKx.jpg" },
    { id: 92, name: "Emma Corrin", character: "Cassandra Nova", profile_path: "/wqGOVOsHzZaHeHymIS40elHriik.jpg" },
    { id: 93, name: "Morena Baccarin", character: "Vanessa", profile_path: "/kBSKKaOtsqIzZPhtEeHfCBmhWl9.jpg" },
    { id: 94, name: "Matthew Macfadyen", character: "Mr. Paradox", profile_path: "/2FF3Yjxd7DYR4EEXL1aU2zdxazH.jpg" },
    { id: 95, name: "Jennifer Garner", character: "Elektra", profile_path: "/zqwEqnJJALSEf2HjDzlj0JKtEJk.jpg" },
  ],
};

// Trailer data per movie (YouTube video keys)
export const mockTrailersByMovie: Record<number, Video[]> = {
  1: [{ id: "1", key: "Way9Dexny3w", name: "Dune: Part Two Official Trailer", site: "YouTube", type: "Trailer" }],
  2: [{ id: "2", key: "uYPbbksJxIg", name: "Oppenheimer Official Trailer", site: "YouTube", type: "Trailer" }],
  3: [{ id: "3", key: "mqqft2x_Aa4", name: "The Batman Official Trailer", site: "YouTube", type: "Trailer" }],
  4: [{ id: "4", key: "d9MyW72ELq0", name: "Avatar: The Way of Water Official Trailer", site: "YouTube", type: "Trailer" }],
  5: [{ id: "5", key: "cqGjhVJWtEg", name: "Spider-Man: Across the Spider-Verse Official Trailer", site: "YouTube", type: "Trailer" }],
  6: [{ id: "6", key: "zSWdZVtXT7E", name: "Interstellar Official Trailer", site: "YouTube", type: "Trailer" }],
  7: [{ id: "7", key: "EXeTwQWrcwY", name: "The Dark Knight Official Trailer", site: "YouTube", type: "Trailer" }],
  8: [{ id: "8", key: "YoHD9XEInc0", name: "Inception Official Trailer", site: "YouTube", type: "Trailer" }],
  9: [{ id: "9", key: "4rgYUipGJNo", name: "Gladiator II Official Trailer", site: "YouTube", type: "Trailer" }],
  10: [{ id: "10", key: "73_1biulkYk", name: "Deadpool & Wolverine Official Trailer", site: "YouTube", type: "Trailer" }],
};

// Director data per movie
export const mockDirectorsByMovie: Record<number, string> = {
  1: "Denis Villeneuve",
  2: "Christopher Nolan",
  3: "Matt Reeves",
  4: "James Cameron",
  5: "Joaquim Dos Santos",
  6: "Christopher Nolan",
  7: "Christopher Nolan",
  8: "Christopher Nolan",
  9: "Ridley Scott",
  10: "Shawn Levy",
};

// Default cast for movies not in the list
export const mockCast: Cast[] = mockCastByMovie[1];

// TMDB API configuration
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// Check if API key is available
export function hasApiKey(): boolean {
  return !!process.env.TMDB_API_KEY;
}

// API fetcher with mock fallback
async function fetchFromTMDB<T>(endpoint: string, mockData: T): Promise<T> {
  const apiKey = process.env.TMDB_API_KEY;
  
  if (!apiKey) {
    console.log("[v0] No TMDB API key found, using mock data");
    return mockData;
  }

  try {
    const response = await fetch(`${TMDB_BASE_URL}${endpoint}?api_key=${apiKey}`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      console.log("[v0] TMDB API error, falling back to mock data");
      return mockData;
    }

    return response.json();
  } catch {
    console.log("[v0] Failed to fetch from TMDB, using mock data");
    return mockData;
  }
}

// API functions
export async function getNowPlayingMovies(): Promise<{ results: Movie[] }> {
  return fetchFromTMDB("/movie/now_playing", { results: mockMovies });
}

export async function getPopularMovies(): Promise<{ results: Movie[] }> {
  return fetchFromTMDB("/movie/popular", { results: mockMovies });
}

export async function getTopRatedMovies(): Promise<{ results: Movie[] }> {
  return fetchFromTMDB("/movie/top_rated", { results: mockMovies.slice().sort((a, b) => b.vote_average - a.vote_average) });
}

export async function getUpcomingMovies(): Promise<{ results: Movie[] }> {
  return fetchFromTMDB("/movie/upcoming", { results: mockMovies });
}

export async function getMovieDetails(movieId: number): Promise<MovieDetails> {
  const mockDetail = mockMovieDetails[movieId] || {
    ...mockMovies[0],
    id: movieId,
    genres: [{ id: 28, name: "Action" }],
    runtime: 120,
  };
  return fetchFromTMDB(`/movie/${movieId}`, mockDetail);
}

export async function getMovieVideos(movieId: number): Promise<{ results: Video[] }> {
  const mockVideos = {
    results: mockTrailersByMovie[movieId] || [
      {
        id: "default",
        key: "dQw4w9WgXcQ", // Fallback video
        name: "Movie Trailer",
        site: "YouTube",
        type: "Trailer",
      },
    ],
  };
  return fetchFromTMDB(`/movie/${movieId}/videos`, mockVideos);
}

export async function getMovieCredits(movieId: number): Promise<{ cast: Cast[] }> {
  const castForMovie = mockCastByMovie[movieId] || mockCast;
  return fetchFromTMDB(`/movie/${movieId}/credits`, { cast: castForMovie });
}

export async function getRecommendedMovies(movieId: number): Promise<{ results: Movie[] }> {
  const shuffled = [...mockMovies].sort(() => 0.5 - Math.random());
  return fetchFromTMDB(`/movie/${movieId}/recommendations`, { results: shuffled.slice(0, 6) });
}

export type SearchFilter = "all" | "title" | "genre" | "director" | "cast";

export async function searchMovies(query: string, filter: SearchFilter = "all"): Promise<{ results: Movie[] }> {
  const searchTerm = query.toLowerCase();
  
  const mockResults = mockMovies.filter((movie) => {
    // Filter by title only
    if (filter === "title") {
      return movie.title.toLowerCase().includes(searchTerm);
    }
    
    // Filter by genre only
    if (filter === "genre") {
      if (movie.genre_ids) {
        return movie.genre_ids.some((genreId) => {
          const genreName = genreMap[genreId];
          return genreName && genreName.toLowerCase().includes(searchTerm);
        });
      }
      return false;
    }
    
    // Filter by director only
    if (filter === "director") {
      const director = mockDirectorsByMovie[movie.id];
      return director && director.toLowerCase().includes(searchTerm);
    }
    
    // Filter by cast only
    if (filter === "cast") {
      const castForMovie = mockCastByMovie[movie.id];
      if (castForMovie) {
        return castForMovie.some(
          (member) => member.name.toLowerCase().includes(searchTerm)
        );
      }
      return false;
    }
    
    // Filter "all" - search across all fields
    // Match by title
    if (movie.title.toLowerCase().includes(searchTerm)) return true;
    
    // Match by overview/plot
    if (movie.overview.toLowerCase().includes(searchTerm)) return true;
    
    // Match by genre name
    if (movie.genre_ids) {
      const genreMatches = movie.genre_ids.some((genreId) => {
        const genreName = genreMap[genreId];
        return genreName && genreName.toLowerCase().includes(searchTerm);
      });
      if (genreMatches) return true;
    }
    
    // Match by cast member name
    const castForMovie = mockCastByMovie[movie.id];
    if (castForMovie) {
      const castMatches = castForMovie.some(
        (member) => member.name.toLowerCase().includes(searchTerm)
      );
      if (castMatches) return true;
    }
    
    // Match by director (using mock directors)
    const director = mockDirectorsByMovie[movie.id];
    if (director && director.toLowerCase().includes(searchTerm)) return true;
    
    return false;
  });
  
  return fetchFromTMDB(`/search/movie&query=${encodeURIComponent(query)}`, { results: mockResults.length > 0 ? mockResults : mockMovies });
}

// Helper to get image URL with fallback
export function getImageUrl(path: string | null, size: "w200" | "w300" | "w500" | "w780" | "original" = "w500"): string {
  if (!path) {
    return `https://placehold.co/500x750/1a1a1a/666666?text=No+Image`;
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

// Helper to get backdrop URL
export function getBackdropUrl(path: string | null, size: "w780" | "w1280" | "original" = "original"): string {
  if (!path) {
    return `https://placehold.co/1920x1080/1a1a1a/666666?text=No+Backdrop`;
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

// Helper to get genre names from IDs
export function getGenreNames(genreIds: number[]): string[] {
  return genreIds.map((id) => genreMap[id] || "Unknown").slice(0, 3);
}
