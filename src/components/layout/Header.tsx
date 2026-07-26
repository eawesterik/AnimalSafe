import { Shield, Menu, X, Heart, Dog } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AnimalSaveLogo } from '../ui/AnimalSaveLogo';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'report' | 'about' | 'rights' | 'donations' | 'transparency' | 'map') => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigate = (page: any) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  const navLinks = [
    { id: 'rights', label: 'Guia de Direitos' },
    { id: 'map', label: 'Mapa' },
    { id: 'about', label: 'Sobre' },
    { id: 'transparency', label: 'Transparência' },
    { id: 'donations', label: 'Doações' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-5 h-12 md:h-14 flex items-center justify-between">
        <button 
          onClick={() => handleNavigate('home')}
          className="flex items-center gap-2.5 transition-transform active:scale-95 group"
        >
          <AnimalSaveLogo size={36} className="shrink-0" />
          <div className="flex flex-col items-start leading-none text-left">
            <span className="text-navy text-sm font-black tracking-tight group-hover:text-royal transition-colors underline decoration-royal/30 decoration-2 underline-offset-2">AnimalSave</span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button 
              key={link.id}
              onClick={() => handleNavigate(link.id)}
              className={`font-semibold text-[13px] tracking-tight transition-colors ${currentPage === link.id ? 'text-black' : 'text-gray-400 hover:text-black'}`}
            >
              {link.label}
            </button>
          ))}
        </nav>

      </div>

      {/* Mobile Menu - Only shown if needed, but BottomNav is preferred */}
      <AnimatePresence>
        {isMenuOpen && false && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <button 
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`text-left font-black text-2xl transition-colors ${currentPage === link.id ? 'text-royal' : 'text-navy'}`}
                >
                  {link.label}
                </button>
              ))}
              <hr className="border-gray-100" />
              <button 
                onClick={() => handleNavigate('report')}
                className="w-full bg-navy text-white px-8 py-4 rounded-xl font-black text-lg shadow-xl shadow-navy/20 active:scale-95"
              >
                DENUNCIAR AGORA
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
