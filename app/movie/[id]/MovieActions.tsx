'use client'; // This tells Next.js this file is for the browser

export default function MovieActions({ movie, homepage }: { movie: any, homepage: string }) {
  return (
    <div className="flex flex-wrap gap-4">
      <a 
        href={homepage || `https://www.themoviedb.org/movie/${movie.id}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-orange-500/40"
      >
        <span className="text-xl">▶</span> Watch Now
      </a>
      
      <button 
        onClick={() => alert("Searching for available high-quality downloads...")}
        className="bg-slate-100 hover:bg-white text-slate-950 px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-all active:scale-95"
      >
        <span className="text-xl">↓</span> Download
      </button>
    </div>
  );
}