import { Shield, Award, Clock, Sparkles, Target, Zap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function WhyChooseUs() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section 
      ref={containerRef}
      className="col-span-12 bg-[#050505] p-8 md:p-12 xl:p-24 flex flex-col justify-center relative overflow-hidden border-t border-b border-white/5"
    >
      {/* Dynamic Animated Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 right-20 w-96 h-96 bg-red-600/5 blur-[100px] rounded-full pointer-events-none" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 blur-[100px] rounded-full pointer-events-none" 
      />
      <motion.div 
        style={{ rotate }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(220,38,38,0.03)_0%,transparent_70%)] pointer-events-none" 
      />
      
      {/* Header Section */}
      <div className="mb-16 relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.7 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <span className="h-[2px] w-12 bg-red-600"></span>
            <span className="text-xs uppercase tracking-[0.4em] font-black text-red-600">The A&M Difference</span>
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-[80px] font-black uppercase tracking-tighter mb-4 italic leading-[0.85] text-white">
            Why Choose <br className="hidden md:block" />
            <span className="text-transparent border-b-4 border-red-600 pb-2 inline-block" style={{ WebkitTextStroke: "1px white", backgroundImage: "linear-gradient(to bottom, white, #a1a1aa)", WebkitBackgroundClip: "text" }}>A&M</span>
          </h2>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-zinc-400 text-sm md:text-base max-w-lg leading-relaxed lg:text-right"
        >
          We refuse to compromise on quality. From the chemicals we select to the exhaustive hours we dedicate to your vehicle's perfection, our standards are in a league of their own.
        </motion.p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10 w-full">
        
        {/* Item 1: Masterful Expertise */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="col-span-1 bg-[#0a0a0a] border border-white/5 p-6 md:p-8 flex flex-col justify-between group hover:bg-[#111] transition-all duration-500 hover:border-red-600/50 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-bl-[100px] -mr-8 -mt-8 transition-all duration-500 group-hover:bg-red-600/20" />
          <Award className="w-8 h-8 text-red-600 mb-6 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]" />
          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-3">Unrivaled Mastership</h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Over a decade of refining our craft. Our technicians are artists, utilizing microscopic inspection lights and surgical precision to correct and perfect your vehicle's clear coat. We don't just clean; we restore.
            </p>
          </div>
        </motion.div>

        {/* Item 2: Certified Protection */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="col-span-1 bg-[#0a0a0a] border border-white/5 p-6 md:p-8 flex flex-col justify-between group hover:bg-[#111] transition-all duration-500 hover:border-white/30 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px] -mr-8 -mt-8 transition-all duration-500 group-hover:bg-white/10" />
          <Shield className="w-8 h-8 text-white mb-6 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-3">Certified Armor</h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Authorized installers for industry-leading ceramic coatings. True 9H hardness and impenetrable molecular bonds that defend against environmental fallout.
            </p>
          </div>
        </motion.div>

        {/* Item 3: Flawless Finishes */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="col-span-1 bg-[#0a0a0a] border border-white/5 p-6 md:p-8 flex flex-col justify-between group hover:bg-[#111] transition-all duration-500 hover:border-white/30 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px] -mr-8 -mt-8 transition-all duration-500 group-hover:bg-white/10" />
          <Sparkles className="w-8 h-8 text-white mb-6 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-3">Flawless Finishes</h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Say goodbye to swirl marks, oxidation, and factory defects. We utilize multi-stage paint correction to permanently restore paint integrity.
            </p>
          </div>
        </motion.div>

        {/* Item 4: The A&M Standard */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="col-span-1 bg-[#0a0a0a] border border-white/5 p-6 md:p-8 flex flex-col justify-between group hover:bg-[#111] hover:border-red-600/50 transition-all duration-500 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-bl-[100px] -mr-8 -mt-8 transition-all duration-500 group-hover:bg-red-600/20" />
          <Target className="w-8 h-8 text-red-600 mb-6 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]" />
          
          <div className="relative z-10 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-red-600 group-hover:text-white transition-colors duration-500">Established 2013</span>
              <span className="w-4 h-[1px] bg-red-600/50 group-hover:bg-white/50 transition-colors duration-500"></span>
            </div>
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-3">The Plainwell Legacy</h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              We built our reputation by refusing to cut corners, exercising obsessive transparency, and delivering jaw-dropping results that speak for themselves. Your vehicle isn't just another job; it's our next masterpiece.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

