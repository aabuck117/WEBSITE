import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="col-span-12 bg-[#0a0a0a] relative overflow-hidden flex flex-col justify-center items-center text-center p-8 md:p-12 xl:p-16 xl:py-40 group min-h-[600px] xl:min-h-[800px]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/10 blur-[150px] rounded-full z-10 pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 group-hover:scale-105 group-hover:opacity-60 transition-all duration-1000"
      >
        <img 
          src="/facility-bg.jpg" 
          alt="Premium Ceramic Coating and Detailing Facility" 
          className="w-full h-full object-cover object-center grayscale mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#0a0a0a]/60 to-[#0a0a0a]/80" />
        {/* Tech Grid Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djI2aDJWMzRoLzJ6bTAtMjRIOHYyaDI4VjEweiIvPjwvZz48L2c+PC9zdmc+')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      </motion.div>

      <div className="relative z-20 flex flex-col items-center mt-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-center justify-center gap-4 mb-8"
        >
          <div className="flex items-center space-x-3">
            <span className="h-[2px] w-8 bg-red-600"></span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-black text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">Since 2013</span>
            <span className="h-[2px] w-8 bg-red-600"></span>
          </div>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-7xl xl:text-[110px] font-black uppercase tracking-tighter mb-8 italic text-white drop-shadow-2xl leading-[0.85] max-w-5xl mx-auto"
        >
          Premium Auto <br />
          Detailing & <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800 pb-2 inline-block border-b-4 border-red-600" style={{ WebkitTextStroke: "1px white" }}>
            Ceramic Coating
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-zinc-400 text-sm md:text-lg max-w-2xl leading-relaxed mb-12 font-bold mx-auto"
        >
          Protecting and restoring vehicles throughout Plainwell with professional grade paint correction and premium vehicle protection services.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a href="#services" className="px-10 py-5 bg-white text-black font-black uppercase text-xs md:text-sm tracking-widest text-center hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Explore Services
          </a>
          <a href="#booking" className="px-10 py-5 border border-white/20 text-white font-black uppercase text-xs md:text-sm tracking-widest text-center hover:border-red-600 hover:bg-red-600/10 transition-colors">
            Book Online
          </a>
        </motion.div>
      </div>
    </section>
  );
}
