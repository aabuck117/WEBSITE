import { Star, ShieldCheck } from 'lucide-react';

export default function TrustBar() {
  return (
    <section className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-1">
      {/* Top Half: Stats */}
      <div className="bg-[#0a0a0a] p-8 md:p-12 flex flex-col justify-center relative overflow-hidden group hover:border hover:border-red-600/30 transition-colors">
        <div className="absolute rotate-45 -right-20 -bottom-20 w-64 h-64 bg-red-600/5 blur-[50px] pointer-events-none group-hover:bg-red-600/10 transition-colors" />
        <div className="grid grid-cols-2 gap-8 relative z-10">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="text-5xl md:text-7xl font-black italic text-white tracking-tighter mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">4.9<span className="text-red-600 text-3xl md:text-5xl">/5</span></div>
            <div className="flex space-x-1 my-3">
              {[...Array(5)].map((_, i) => <Star fill="currentColor" key={i} className="w-5 h-5 text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />)}
            </div>
            <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-zinc-500 font-black">57 Google Reviews</div>
          </div>
          <div className="flex flex-col items-center justify-center text-center border-l border-white/5 pl-8">
            <div className="text-5xl md:text-7xl font-black italic text-white tracking-tighter mb-4">11<span className="text-red-600">+</span></div>
            <div className="h-[2px] w-full max-w-[40px] bg-red-600 mb-4"></div>
            <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-zinc-500 font-black">Years of Trust</div>
          </div>
        </div>
      </div>

      {/* Bottom Half: Brand Promise */}
      <div className="bg-[#0a0a0a] p-8 md:p-12 flex flex-col justify-center relative overflow-hidden group hover:border hover:border-red-600/30 transition-colors">
        <div className="absolute inset-0 bg-[#0c0c0c] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-out" />
        <div className="relative z-10">
          <div className="w-12 h-12 bg-red-600/10 flex items-center justify-center mb-6 group-hover:bg-red-600/20 transition-colors transform group-hover:scale-110 duration-300">
            <ShieldCheck className="w-6 h-6 text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
          </div>
          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white italic mb-4">Uncompromising <span className="text-transparent border-b-2 border-red-600 pb-1" style={{ WebkitTextStroke: "1px white", backgroundImage: "linear-gradient(to bottom, white, #a1a1aa)", WebkitBackgroundClip: "text" }}>Standard</span></h3>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl font-bold">
            Every vehicle that enters our facility is treated as our next masterpiece. We refuse to cut corners, exercising obsessive transparency and delivering jaw-dropping results.
          </p>
        </div>
      </div>
    </section>
  );
}
