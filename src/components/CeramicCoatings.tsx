import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function CeramicCoatings() {
  const tiers = [
    { year: "3", name: "Silver" },
    { year: "5", name: "Gold" },
    { year: "7", name: "Platinum" },
  ];

  return (
    <section className="col-span-12 lg:col-span-8 bg-[#0a0a0a] p-8 md:p-12 xl:p-16 relative overflow-hidden group flex flex-col justify-center border hover:border hover:border-red-600/30 transition-colors">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-red-600/5 blur-[100px] pointer-events-none transition-colors group-hover:bg-red-600/10" />

      <div className="relative z-10 flex flex-col xl:flex-row gap-12 xl:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="xl:w-1/2 w-full"
        >
          <div className="flex items-center space-x-3 mb-6">
            <span className="h-[2px] w-8 bg-red-600"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-red-600">Ultimate Protection</span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-[70px] font-black uppercase tracking-tighter mb-6 leading-[0.85] italic text-white drop-shadow-lg">
            Certified <br className="hidden md:block" />
            <span className="text-transparent border-b-4 border-red-600 pb-1 inline-block" style={{ WebkitTextStroke: "1px white", backgroundImage: "linear-gradient(to bottom, white, #a1a1aa)", WebkitBackgroundClip: "text" }}>Coatings</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-10 max-w-md font-bold">
            Form a semi-permanent bond with your vehicle's paint, creating a sacrificial layer that offers unparalleled protection, extreme gloss, and chemical resistance.
          </p>
          <ul className="space-y-4 mb-4 xl:mb-0">
            {['Extreme Hydrophobics', 'Enhanced Deep Gloss', 'Chemical Resistance'].map((item, i) => (
              <motion.li 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + (i * 0.1) }}
                key={i} 
                className="flex items-center text-xs md:text-sm text-zinc-300 font-black uppercase tracking-widest group/item"
              >
                <div className="w-8 h-8 bg-red-600/10 flex items-center justify-center mr-4 group-hover/item:bg-red-600/20 transition-colors">
                  <ShieldCheck className="w-4 h-4 text-red-600 group-hover/item:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
                </div>
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <div className="xl:w-1/2 w-full flex flex-col gap-1 relative z-10">
          {tiers.map((tier, index) => (
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
              key={index} 
              className="bg-[#111] border border-white/5 p-6 lg:p-8 flex items-center hover:bg-[#151515] hover:border-red-600/80 transition-all duration-300 cursor-pointer group/tier"
            >
              <div className="text-4xl md:text-5xl font-black italic text-zinc-700 group-hover/tier:text-red-600 transition-colors w-20 flex-shrink-0 drop-shadow-[0_0_10px_rgba(220,38,38,0)] group-hover/tier:drop-shadow-[0_0_15px_rgba(220,38,38,0.3)]">
                {tier.year}<span className="text-xl uppercase ml-1 font-bold">yr</span>
              </div>
              <div className="ml-2 md:ml-6 flex-1">
                <h3 className="font-black text-sm md:text-base tracking-widest uppercase text-white group-hover/tier:translate-x-2 transition-transform">{tier.name} Protection</h3>
                <p className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest mt-2 font-bold">{tier.year}-Year Guarantee</p>
              </div>
              <div className="w-10 h-10 bg-white/5 flex items-center justify-center group-hover/tier:bg-red-600 transition-colors">
                <svg className="group-hover/tier:translate-x-1 transition-transform text-zinc-400 group-hover/tier:text-white" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
