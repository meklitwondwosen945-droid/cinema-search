'use client';

const genres = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
];

export default function GenreFilter({ onSelect, activeGenre }: { onSelect: (id: number | null) => void, activeGenre: number | null }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-6 px-10 scrollbar-hide">
      <button
        onClick={() => onSelect(null)}
        className={`px-6 py-2 rounded-full font-bold transition-all border ${
          activeGenre === null 
          ? 'bg-orange-500 border-orange-500 text-white' 
          : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-orange-500'
        }`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onSelect(genre.id)}
          className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all border ${
            activeGenre === genre.id 
            ? 'bg-orange-500 border-orange-500 text-white' 
            : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-orange-500'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}