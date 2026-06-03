import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

const testimonials = [
  { rating: 5, text: "AJ did a great job the truck looked better that it did from the dealership after they ceramic coated it when it was new. Will definitely be back!", author: "David Rindfield" },
  { rating: 5, text: "Best detail company in Michigan! AJ and his crew are the best and take the extra step to make sure everything is perfect.", author: "Travis Davidson" },
  { rating: 5, text: "I've taken 2 vehicles here. Both turned absolutely perfect. Their attention to detail was phenomenal. I will be taking all of my automobiles here...", author: "Christopher S." },
  { rating: 5, text: "Amazing job and service! We appreciate the quick communication and scheduling. Car looks brand new!", author: "Joshua S." },
  { rating: 5, text: "Only place I will take my vehicles. Amazing work, understood everything I wanted and exceeded the expectations by far.", author: "Dustin Powell" },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = containerRef.current;
    if (!scrollContainer) return;
    
    let animationId: number;
    let scrollPos = 0;
    
    const scroll = () => {
      scrollPos += 1;
      if (scrollPos >= scrollContainer.scrollWidth / 2) {
        scrollPos -= scrollContainer.scrollWidth / 2;
      }
      scrollContainer.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(scroll);
    };
    
    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section id="reviews" className="col-span-12 bg-[#050505] flex flex-col relative overflow-hidden py-16 lg:py-24 border-t border-b border-white/5">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.03),transparent_50%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Header Area */}
      <motion.div 
         initial={{ opacity: 0, y: 30 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.7 }}
         className="w-full max-w-7xl mx-auto px-4 md:px-12 mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-12 relative z-10"
      >
        <div className="max-w-2xl">
          <div className="flex items-center space-x-3 mb-6">
            <span className="h-[2px] w-12 bg-red-600"></span>
            <span className="text-xs uppercase tracking-[0.4em] font-black text-red-600">Uncompromised Quality</span>
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-[80px] font-black uppercase tracking-tighter mb-4 italic leading-[0.85] text-white">
            Client <br className="hidden md:block" />
            <span className="text-transparent border-b-4 border-red-600 pb-2 inline-block" style={{ WebkitTextStroke: "1px white", backgroundImage: "linear-gradient(to bottom, white, #a1a1aa)", WebkitBackgroundClip: "text" }}>Excellence</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed tracking-wide font-medium">
            Don't just take our word for it. See what our clients have to say about the A&M detailing experience, ceramic coating transformations, and our relentless pursuit of perfection.
          </p>
        </div>

        {/* Rating Badge */}
        <div className="flex flex-col items-start lg:items-end gap-2 text-left lg:text-right bg-[#0a0a0a] p-8 border border-white/5 relative overflow-hidden shrink-0">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.5)]" />
          <div className="flex items-center gap-2 text-red-600 mb-2">
             <Star className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
             <Star className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
             <Star className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
             <Star className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
             <Star className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
          </div>
          <div className="text-4xl md:text-5xl font-black italic tracking-tighter text-white">4.9<span className="text-red-600 text-3xl font-medium">/</span>5.0</div>
          <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Average Google Rating</div>
        </div>
      </motion.div>

      <div className="w-full relative py-8">
        {/* Fade overlays for the scrolling track */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />
        
        <div 
          ref={containerRef}
          className="flex gap-4 overflow-x-hidden whitespace-nowrap px-4 py-8"
          style={{ willChange: 'transform' }}
        >
          {/* Duplicated array for seamless endless scrolling */}
          {[...testimonials, ...testimonials].map((item, idx) => (
            <div 
              key={idx} 
              className="bg-[#0a0a0a] border border-white/5 p-8 md:p-10 min-w-[340px] md:min-w-[420px] max-w-[420px] whitespace-normal flex flex-col flex-shrink-0 relative group transition-all duration-500 hover:-translate-y-2 hover:border-red-600/50 hover:bg-[#111] hover:shadow-[0_20px_60px_-15px_rgba(220,38,38,0.3)] hover:z-30 cursor-crosshair"
            >
              <div className="absolute right-6 top-6 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-500 group-hover:text-red-600 transform group-hover:scale-110 pointer-events-none z-0">
                <Quote className="w-24 h-24 rotate-180" />
              </div>
              
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex text-red-600 gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
                  ))}
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 group-hover:border-red-600/30 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                  <span className="text-[9px] uppercase tracking-[0.2em] font-black text-zinc-400 group-hover:text-white transition-colors">Verified</span>
                </div>
              </div>

              <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-10 flex-grow relative z-10 group-hover:text-white transition-colors duration-300 font-bold italic">
                "{item.text}"
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-white/5 relative z-10 group-hover:border-white/20 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 flex items-center justify-center font-black text-sm text-zinc-400 group-hover:text-white group-hover:bg-red-600 transition-colors border border-white/10 group-hover:border-red-500">
                    {item.author.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-black tracking-[0.1em] uppercase text-[10px] text-white">
                      {item.author}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-500">Client</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
