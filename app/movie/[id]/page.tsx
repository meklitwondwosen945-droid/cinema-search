import Link from 'next/link';
import MovieActions from './MovieActions';

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  // Fetching: Details + Cast + Videos + Similar Movies
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&append_to_response=credits,videos,similar`
  );
  const movie = await res.json();

  // Find the Official Trailer
  const trailer = movie.videos?.results?.find(
    (vid: any) => vid.type === "Trailer" && vid.site === "YouTube"
  );

  const cast = movie.credits?.cast?.slice(0, 10);
  const similarMovies = movie.similar?.results?.slice(0, 6);

  return (
    <main className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full">
        <Link href="/" className="absolute top-10 left-10 z-50 bg-black/50 hover:bg-orange-500 backdrop-blur-md px-4 py-2 rounded-full transition-all font-bold border border-white/10">
          ← Back
        </Link>
        
        <img 
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} 
          className="w-full h-full object-cover opacity-30" 
          alt="" 
        />
        
        <div className="absolute bottom-0 left-0 p-10 bg-gradient-to-t from-slate-950 to-transparent w-full">
          <h1 className="text-4xl md:text-6xl font-black mb-6">{movie.title}</h1>
          {/* This component handles the Watch/Download buttons safely on the client side */}
          <MovieActions movie={movie} homepage={movie.homepage} />
        </div>
      </div>

      <div className="p-10 max-w-6xl mx-auto">
        {/* Info & Trailer Section */}
        <div className="flex flex-col lg:flex-row gap-12 -mt-20 relative z-10 mb-20">
          <img 
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
            className="w-80 rounded-2xl shadow-2xl border border-slate-800" 
            alt={movie.title} 
          />
          
          <div className="flex-1 space-y-6 pt-24">
            <h2 className="text-sm font-bold uppercase tracking-widest text-orange-500">Overview</h2>
            <p className="text-xl text-gray-300 leading-relaxed">{movie.overview}</p>
            
            {/* Trailer Player */}
            {trailer ? (
              <div className="pt-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-orange-500 mb-4">Official Trailer</h2>
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="border-0"
                  ></iframe>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 italic">No trailer available for this movie.</p>
            )}
          </div>
        </div>

        {/* Cast Section */}
        <div className="mb-20">
           <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
             <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
             Top Cast
           </h2>
           <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
             {cast?.map((actor: any) => (
               <div key={actor.id} className="flex-shrink-0 w-32 text-center">
                 <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-slate-800 mb-3 mx-auto">
                   <img 
                     src={actor.profile_path ? `https://image.tmdb.org/t/p/w185${actor.profile_path}` : 'https://via.placeholder.com/185x185'} 
                     className="w-full h-full object-cover" 
                     alt={actor.name} 
                   />
                 </div>
                 <p className="font-bold text-sm truncate">{actor.name}</p>
               </div>
             ))}
           </div>
        </div>

        {/* Similar Movies Section */}
        <div>
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {similarMovies?.map((m: any) => (
              <Link href={`/movie/${m.id}`} key={m.id} className="hover:scale-105 transition-transform group">
                <img 
                  src={`https://image.tmdb.org/t/p/w342${m.poster_path}`} 
                  className="rounded-lg border border-slate-800 group-hover:border-orange-500 transition-colors" 
                  alt={m.title} 
                />
                <p className="text-xs mt-2 font-medium truncate">{m.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}