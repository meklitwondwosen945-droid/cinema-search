// app/page.tsx
import MovieList from './MovieList';

export default async function Home() {
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  
  // Initial fetch: Top Rated movies
  const res = await fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`);
  const data = await res.json();

  return (
  <main className="min-h-screen bg-slate-950">
    <div className="px-10 mb-6"> {/* Reduced from mb-10 to mb-6 */}
      <h1 className="text-5xl font-black text-white mb-1">CineSearch</h1>
      <p className="text-gray-400">Discover the world's most exciting cinema.</p>
    </div>
    
    <MovieList initialMovies={data.results} />
  </main>
  );
}