import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const services = [
    { num: "01", title: "Ceramic Coatings", desc: "Long-lasting protection and unrivaled gloss for your vehicle's paint with industry-leading ceramic technology." },
    { num: "02", title: "Paint Correction", desc: "Permanent removal of swirl marks, scratches, and oxidation to restore flawless clarity to your clear coat." },
    { num: "03", title: "Exterior Detail", desc: "Meticulous hand washing, chemical decontamination, and high-quality sealant application for a brilliant finish." },
    { num: "04", title: "Interior Detail", desc: "Deep cleaning, steaming, and conditioning of all interior surfaces, leathers, and fabrics." },
    { num: "05", title: "Fabric Protect", desc: "Hydrophobic defense barriers against spills, stains, and UV fading for your vehicle's upholstery." },
    { num: "06", title: "Windshield", desc: "Improved visibility in inclement weather with ultra-durable rain-repellent glass coatings." }
  ];

  return (
    <section id="services" className="col-span-12 flex flex-col py-24 px-4 md:px-12 relative overflow-hidden bg-[#050505] border-t border-b border-white/5">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-16 relative z-10">
        
        {/* Left Side: Sticky Title */}
        <div className="lg:w-1/3 flex flex-col items-start lg:sticky lg:top-32 h-fit mb-12 lg:mb-0">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="h-[2px] w-8 bg-red-600"></span>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-black text-red-600">Expertise</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-[80px] font-black uppercase tracking-tighter text-white italic leading-[0.85] mb-8">
               Our <br className="hidden lg:block" />
               <span className="text-transparent border-b-4 border-red-600 pb-2 inline-block" style={{ WebkitTextStroke: "1px white", backgroundImage: "linear-gradient(to bottom, white, #a1a1aa)", WebkitBackgroundClip: "text" }}>Services</span>
            </h2>
            <p className="text-zinc-400 font-medium leading-relaxed max-w-sm text-sm md:text-base">
              We offer comprehensive auto detailing services designed to restore, protect, and maintain your vehicle's pristine condition with surgical precision.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Typographic List */}
        <div className="lg:w-2/3 flex flex-col w-full">
          {services.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={index}
              className="group flex flex-col py-8 border-b border-white/5 hover:border-red-600/50 transition-colors cursor-crosshair first:border-t first:lg:border-t-0"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 w-full">
                <div className="flex items-start gap-4 md:gap-8 lg:gap-12 w-full">
                  <span className="text-sm md:text-base font-black text-zinc-600 group-hover:text-red-600 transition-colors tracking-widest mt-2">{service.num}</span>
                  <div className="flex flex-col flex-1">
                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-zinc-600 group-hover:text-white transition-colors duration-300 italic break-words leading-none">
                      {service.title}
                    </h3>
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                      <div className="overflow-hidden">
                        <p className="text-zinc-400 text-[10px] md:text-xs tracking-[0.2em] uppercase font-black leading-relaxed pt-6 max-w-xl">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-x-8 group-hover:translate-x-0 transition-all duration-500 ease-out mt-2">
                  <ArrowRight className="w-8 h-8 text-red-600" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
