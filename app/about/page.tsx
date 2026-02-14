import Link from 'next/link';

export default function AboutPage() {
  return (
    /* We use a simple container here. 
       The global padding from layout.tsx handles the Navbar clearance, 
       so pt-10 here is just for a clean inner margin.
    */
    <div className="max-w-4xl mx-auto px-10 pt-10 pb-20 bg-slate-950">
      
      {/* Back Button - Positioned high and tight */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-bold mb-8 transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span> 
        Back to Movies
      </Link>

      <div className="space-y-8">
        <header>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4">
            About <span className="text-orange-500">CineSearch</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
            A premium discovery platform for film lovers. We cut through the noise 
            to bring you the most exciting cinema from around the globe.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {/* Feature Card 1 */}
          <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 hover:border-orange-500/30 transition-colors">
            <div className="text-3xl mb-4">🚀</div>
            <h2 className="text-2xl font-bold text-white mb-2">Real-time Data</h2>
            <p className="text-gray-400">
              Powered by the TMDB API, providing instant access to trending, 
              top-rated, and now-playing cinema worldwide.
            </p>
          </div>
          
          {/* Feature Card 2 */}
          <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 hover:border-orange-500/30 transition-colors">
            <div className="text-3xl mb-4">⚡</div>
            <h2 className="text-2xl font-bold text-white mb-2">Modern Stack</h2>
            <p className="text-gray-400">
              Built with Next.js 15 and Tailwind CSS for a lightning-fast 
              experience that feels native on any device.
            </p>
          </div>
        </div>

        <footer className="pt-10 border-t border-white/5">
          <p className="text-gray-500 text-sm italic">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </footer>
      </div>
    </div>
  );
}