'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import GenreFilter from './GenreFilter';

export default function MovieList({ initialMovies }: { initialMovies: any[] }) {
  const [movies, setMovies] = useState(initialMovies);
  const [activeGenre, setActiveGenre] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  // Function to handle Search or Genre changes
  const updateMovies = async (genreId: number | null, query: string) => {
    setLoading(true);
    const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    let url = '';

    if (query) {
      // If there is a search query, use the search endpoint
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=en-US`;
      setActiveGenre(null); // Clear genre when searching
    } else if (genreId) {
      // If a genre is selected
      url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`;
    } else {
      // Default: Top Rated
      url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;
    }

    const res = await fetch(url);
    const data = await res.json();
    setMovies(data.results || []);
    setLoading(false);
  };

  // Trigger search when user stops typing (Debouncing)
  useEffect(() => {
    const timeOutId = setTimeout(() => {
      if (searchQuery !== undefined) updateMovies(activeGenre, searchQuery);
    }, 500);
    return () => clearTimeout(timeOutId);
  }, [searchQuery]);

  return (
    <div>
      {/* 1. The Search Bar Area */}
      <div className="px-10 mb-8">
        <div className="relative max-w-xl">
          <input
            type="text"
            placeholder="Search for a fantastic movie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 text-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-gray-500"
          />
          <div className="absolute right-4 top-4 text-gray-500">
            🔍
          </div>
        </div>
      </div>

      {/* 2. The Genre Bar */}
      <GenreFilter 
        onSelect={(id) => {
          setSearchQuery(''); // Clear search when clicking genre
          updateMovies(id, '');
        }} 
        activeGenre={activeGenre} 
      />

      {/* 3. The Movie Grid */}
      <div className={`px-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 transition-opacity duration-300 ${loading ? 'opacity-50' : 'opacity-100'}`}>
        {movies.length > 0 ? (
          movies.map((movie: any) => (
            <Link href={`/movie/${movie.id}`} key={movie.id} className="group">
              <div className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-orange-500/20">
                <img 
                  src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                  alt={movie.title}
                  className="w-full h-auto object-cover aspect-[2/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                  <p className="text-orange-500 font-bold">⭐ {movie.vote_average?.toFixed(1)}</p>
                </div>
              </div>
              <h3 className="mt-3 text-white font-semibold truncate group-hover:text-orange-500 transition-colors">
                {movie.title}
              </h3>
            </Link>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <p className="text-gray-500 text-xl italic">No movies found matching that search...</p>
          </div>
        )}
      </div>
    </div>
  );
}