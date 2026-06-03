import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Ceramic Coating', href: '#services' },
    { name: 'Paint Correction', href: '#services' },
    { name: 'Services', href: '#services' },
    { name: 'View Our Work', href: '#gallery' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505] border-b border-white/5 py-3 h-[80px] flex items-center">
      <div className="w-full px-4 md:px-8 flex items-center justify-between">
        <a href="#" className="block w-40 md:w-48 text-white hover:text-red-600 transition-colors">
          <Logo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center space-x-8 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
          {navLinks.map((link, i) => (
            <a 
              key={i} 
              href={link.href}
              className="hover:text-red-600 transition-colors last:text-white"
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex items-center space-x-6 ml-4 pl-4 border-l border-white/5">
            <div className="flex space-x-4 text-zinc-500">
              <a href="https://www.instagram.com/am_detailing_aj" target="_blank" rel="noreferrer" className="hover:text-red-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/amdetailingllc" target="_blank" rel="noreferrer" className="hover:text-red-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
            <a href="#booking" className="bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold px-6 py-3 rounded-sm transition-all uppercase tracking-widest leading-none">
              Book Appointment
            </a>
          </div>
        </nav>

        {/* Mobile menu button */}
        <button 
          className="xl:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden absolute top-[80px] left-0 right-0 bg-[#0a0a0a] border-b border-white/5 overflow-hidden"
          >
            <div className="px-8 py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <a 
                  key={i} 
                  href={link.href}
                  className="text-sm font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors py-2 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex gap-6 py-4 text-zinc-500">
                <a href="https://www.instagram.com/am_detailing_aj" target="_blank" rel="noreferrer" className="hover:text-red-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/amdetailingllc" target="_blank" rel="noreferrer" className="hover:text-red-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
              <a href="#booking" onClick={() => setMobileMenuOpen(false)} className="bg-red-600 text-white text-center py-4 font-black uppercase text-xs tracking-widest mt-2">
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
