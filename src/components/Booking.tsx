import { motion } from 'motion/react';
import { Calendar as CalendarIcon } from 'lucide-react';

export default function Booking() {
  return (
    <section id="booking" className="col-span-12 lg:col-span-4 bg-red-600 flex flex-col items-center justify-center text-center p-8 md:p-12 relative overflow-hidden group">
      <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[50px] pointer-events-none group-hover:scale-150 transition-transform duration-700" />
      
      <div className="relative z-10 w-full">
        <div className="w-16 h-16 bg-black/20 flex items-center justify-center mb-6 mx-auto transform group-hover:rotate-12 transition-transform duration-500 border border-white/20">
          <CalendarIcon className="w-6 h-6 text-white" />
        </div>
        
        <h3 className="text-3xl lg:text-5xl font-black uppercase italic mb-2 tracking-tighter text-white">
          Schedule Your <br/><span className="text-transparent border-b-4 border-black pb-1 inline-block" style={{ WebkitTextStroke: "1px black", backgroundImage: "linear-gradient(to bottom, black, #333)", WebkitBackgroundClip: "text" }}>Experience</span>
        </h3>
        
        <p className="text-[10px] md:text-xs uppercase tracking-widest font-black mb-10 text-white/80">
          Availability Is Limited
        </p>

        {/* Placeholder Calendly Button */}
        <a href="#empty" className="block w-full xl:w-10/12 mx-auto py-5 bg-[#050505] text-white font-black uppercase text-xs md:text-sm tracking-widest hover:bg-white hover:text-black transition-colors shadow-2xl">
          Book Appointment Online
        </a>
      </div>
    </section>
  );
}
