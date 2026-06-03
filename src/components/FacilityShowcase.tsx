import { motion } from 'motion/react';

export default function FacilityShowcase() {
  return (
    <section id="facility" className="col-span-12 bg-[#050505] p-8 md:p-16 flex flex-col items-center text-center relative overflow-hidden group border-t border-b border-white/5">
      
      {/* Animated Background Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none group-hover:bg-red-600/10 transition-colors duration-1000" />
      
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="flex flex-col items-center"
        >
          <div className="flex items-center space-x-3 mb-6">
            <span className="h-[2px] w-8 bg-red-600"></span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-black text-red-600">Our Environment</span>
            <span className="h-[2px] w-8 bg-red-600"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-8 leading-[0.9] italic text-white drop-shadow-md">
             A Facility Built <br className="hidden md:block" />
             For <span className="text-transparent border-b-2 border-red-600 pb-1 inline-block" style={{ WebkitTextStroke: "1px white", backgroundImage: "linear-gradient(to bottom, white, #a1a1aa)", WebkitBackgroundClip: "text" }}>Perfection</span>
           </h2>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-zinc-400 text-sm md:text-base leading-relaxed mb-10 font-medium max-w-2xl"
        >
          True perfection cannot be achieved without the right environment. Our dedicated facility was designed specifically for high-end automotive care.
        </motion.p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {[
            "Professional-grade lighting for precise paint correction",
            "Ideal temperature and humidity for ceramic coating bonding",
            "Consistent quality and flawless execution"
          ].map((item, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + (i * 0.1) }}
              key={i} 
              className="flex flex-col items-center text-center p-6 bg-[#0a0a0a] border border-white/5 hover:border-red-600/30 transition-colors group/item rounded-sm shadow-xl"
            >
              <div className="w-8 h-8 rounded-full bg-red-600/10 flex items-center justify-center mb-4 group-hover/item:scale-110 transition-transform">
                 <span className="w-2 h-2 bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
              </div>
              <span className="text-[11px] md:text-xs font-black uppercase tracking-widest text-zinc-300 group-hover/item:text-white transition-colors">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}
