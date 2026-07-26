import { Home, Scale, Heart, HelpCircle, Map } from 'lucide-react';

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'report' | 'about' | 'rights' | 'donations' | 'transparency' | 'map') => void;
}

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'rights', icon: Scale, label: 'Leis' },
    { id: 'map', icon: Map, label: 'Mapa' },
    { id: 'donations', icon: Heart, label: 'Doar' },
    { id: 'about', icon: HelpCircle, label: 'Sobre' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-2xl border-t border-black/[0.05] pb-safe">
      <div className="flex items-center justify-between px-5 h-12">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as any)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all duration-300 ${
              currentPage === item.id 
                ? 'bg-black/5 text-black' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon className={`w-3.5 h-3.5 ${currentPage === item.id ? 'stroke-[2.5px]' : 'stroke-[2px]'}`} />
            <span className={`text-[10px] font-semibold tracking-tight transition-all ${
              currentPage === item.id ? 'opacity-100' : 'opacity-80'
            }`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
