import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';

const images = [
  { id: 1, url: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2000&auto=format&fit=crop', alt: 'Midnight Reflections' },
  { id: 2, url: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop', alt: '9H Ceramic Shield' },
  { id: 3, url: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=2115&auto=format&fit=crop', alt: 'Paint Correction' },
  { id: 4, url: 'https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?q=80&w=1925&auto=format&fit=crop', alt: 'Luxury Care' },
  { id: 5, url: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1936&auto=format&fit=crop', alt: 'Mirror Finish' },
  { id: 6, url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2000&auto=format&fit=crop', alt: 'Pristine Interior' }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);

  useEffect(() => {
    const scrollContainer = containerRef.current;
    if (!scrollContainer) return;
    
    let animationId: number;
    let scrollPos = 0;
    
    const scroll = () => {
      if (!isHovered.current) {
        scrollPos += 1;
        if (scrollPos >= scrollContainer.scrollWidth / 2) {
          scrollPos -= scrollContainer.scrollWidth / 2;
        }
        scrollContainer.scrollLeft = scrollPos;
      }
      animationId = requestAnimationFrame(scroll);
    };
    
    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section id="gallery" className="col-span-12 flex flex-col gap-1 bg-[#050505] py-24 relative overflow-hidden group border-t border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none group-hover:bg-red-600/10 transition-colors duration-1000" />
      
      <div className="flex flex-col items-center justify-center relative z-10 text-center mb-12">
         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
         >
           <div className="flex items-center justify-center space-x-3 mb-6">
             <span className="h-[2px] w-8 bg-red-600"></span>
             <span className="text-xs uppercase tracking-[0.4em] font-black text-red-600">Portfolio</span>
             <span className="h-[2px] w-8 bg-red-600"></span>
           </div>
           <h2 className="text-5xl md:text-7xl lg:text-[80px] font-black uppercase tracking-tighter mb-4 italic leading-[0.85] text-white">
             Our <span className="text-transparent border-b-4 border-red-600 pb-2 inline-block" style={{ WebkitTextStroke: "1px white", backgroundImage: "linear-gradient(to bottom, white, #a1a1aa)", WebkitBackgroundClip: "text" }}>Masterpieces</span>
           </h2>
         </motion.div>
      </div>

      <div className="w-full relative py-8">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />
        
        <div 
          ref={containerRef}
          className="flex gap-4 overflow-x-hidden whitespace-nowrap px-4 py-8"
          style={{ willChange: 'transform' }}
        >
          {[...images, ...images].map((img, index) => (
            <div
              key={`${img.id}-${index}`}
              className={`relative overflow-hidden group cursor-crosshair bg-[#0a0a0a] min-w-[280px] md:min-w-[400px] h-[300px] md:h-[400px] flex-shrink-0 rounded-sm border border-white/5 transition-colors hover:border-red-600/50 hover:shadow-[0_20px_60px_-15px_rgba(220,38,38,0.3)] hover:-translate-y-2 duration-500`}
              onClick={() => setSelectedImage(img.url)}
              onMouseEnter={() => (isHovered.current = true)}
              onMouseLeave={() => (isHovered.current = false)}
            >
              <img 
                src={img.url} 
                alt={img.alt} 
                loading="lazy"
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="w-16 h-16 bg-red-600/80 flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-500 ease-out border border-red-500">
                  <ZoomIn className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out w-full bg-gradient-to-t from-black/90 to-transparent pointer-events-none">
                 <p className="text-sm md:text-base font-black tracking-widest uppercase text-white m-0 drop-shadow-lg whitespace-normal">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors bg-white/10 rounded-full p-3 hover:bg-white/20"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
