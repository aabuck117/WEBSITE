import { Instagram, Facebook, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="col-span-12 w-full flex flex-col mx-auto bg-[#0a0a0a]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1 p-1">
        
        {/* Brand Showcase - Spans 2 cols */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="col-span-1 md:col-span-2 bg-[#0a0a0a] border border-white/5 p-8 md:p-12 flex flex-col justify-between relative overflow-hidden group min-h-[400px] hover:border-red-600/30 transition-colors"
        >
          {/* Background effects */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 blur-[100px] rounded-full pointer-events-none transition-colors duration-1000 group-hover:bg-red-600/10" />
          <div className="absolute -bottom-16 -left-16 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-1000 pointer-events-none">
            <span className="text-[250px] font-black italic uppercase leading-none tracking-tighter text-white">A&M</span>
          </div>

          <div className="relative z-10 flex flex-col gap-6 items-start">
            <Logo className="w-48 text-white mb-2" />
            <div className="flex flex-col gap-1">
              <h3 className="text-4xl md:text-5xl xl:text-6xl font-black uppercase tracking-tighter italic text-white/40 group-hover:text-white/60 transition-colors duration-500 leading-none">Driven By</h3>
              <h3 className="text-5xl md:text-6xl xl:text-[80px] font-black uppercase tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800 pb-2 leading-none" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}>
                Perfection
              </h3>
            </div>
          </div>

          <div className="relative z-10 mt-16 flex flex-col xl:flex-row xl:items-end justify-between gap-8">
            <p className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 max-w-sm leading-relaxed">
              Premium Automotive Detailing & Certified Ceramic Coating Specialists serving Plainwell, MI and surrounding areas.
            </p>
            <div className="flex gap-3 shrink-0">
              <a href="https://www.instagram.com/am_detailing_aj" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] transition-all duration-300 text-white group/icon">
                <Instagram className="w-5 h-5 text-zinc-400 group-hover/icon:text-white transition-colors" />
              </a>
              <a href="https://www.facebook.com/amdetailingllc" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] transition-all duration-300 text-white group/icon">
                <Facebook className="w-5 h-5 text-zinc-400 group-hover/icon:text-white transition-colors" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#0a0a0a] border border-white/5 p-8 md:p-12 flex flex-col justify-between hover:bg-[#111] hover:border-white/30 transition-colors group"
        >
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <span className="w-8 h-[2px] bg-red-600" />
              <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.3em]">Connect</span>
            </div>
            
            <a href="tel:269-998-8259" className="text-3xl lg:text-4xl font-black italic tracking-tighter hover:text-red-500 transition-colors block mb-6 text-white">
              269.998.8259
            </a>
            <div className="flex flex-col gap-1 text-[11px] md:text-xs font-black uppercase tracking-widest text-zinc-500">
              <span className="text-white">623 11th St</span>
              <span>Plainwell, MI 49080</span>
            </div>
          </div>
          
          <a href="https://maps.google.com/?q=623+11th+St+Plainwell+MI+49080" target="_blank" rel="noreferrer" className="text-[10px] md:text-xs uppercase tracking-widest font-black text-red-600 hover:text-white transition-colors mt-12 flex items-center gap-3">
            Get Directions <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
          </a>
        </motion.div>

        {/* Hours Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-[#0a0a0a] border border-white/5 p-8 md:p-12 flex flex-col justify-between hover:bg-[#111] hover:border-white/30 transition-colors group"
        >
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <span className="w-8 h-[2px] bg-red-600" />
              <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.3em]">Availability</span>
            </div>
            
            <ul className="space-y-4 text-[10px] md:text-xs font-black uppercase tracking-widest text-zinc-500 w-full mb-8">
              <li className="flex justify-between items-center border-b border-white/5 pb-4 group-hover:border-white/20 transition-colors">
                <span className="text-zinc-400">Mon - Fri</span> 
                <span className="text-white">8:00am - 6:00pm</span>
              </li>
              <li className="flex justify-between items-center border-b border-white/5 pb-4 group-hover:border-white/20 transition-colors">
                <span className="text-zinc-600">Saturday</span> 
                <span className="text-zinc-400">By Appt</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-zinc-600">Sunday</span> 
                <span className="text-red-600">Closed</span>
              </li>
            </ul>
          </div>
          
          <a href="#booking" className="block w-full text-xs uppercase tracking-widest font-black text-black bg-white py-4 text-center hover:bg-red-600 hover:text-white transition-colors mt-auto border border-white/10">
            Book Online
          </a>
        </motion.div>

      </div>

      {/* Bottom Info Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-8 xl:px-16 py-8 flex flex-col lg:flex-row items-center justify-between gap-6 border-t border-white/5 mt-1"
      >
        <p className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-600 text-center lg:text-left">
          &copy; {new Date().getFullYear()} A&M DETAILING LLC. <span className="text-zinc-500">ALL RIGHTS RESERVED.</span>
        </p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-[10px] font-black tracking-[0.2em] uppercase text-zinc-600">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#facility" className="hover:text-white transition-colors">Facility</a>
          <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
          <a href="https://www.google.com/search?q=A%26M+Detailing+Plainwell+MI" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2 group/links">
            <span className="w-1.5 h-1.5 bg-red-600 group-hover/links:scale-150 transition-transform shadow-[0_0_8px_rgba(220,38,38,0.5)]" /> Google Reviews
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
