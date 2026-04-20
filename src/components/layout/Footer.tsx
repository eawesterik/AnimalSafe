import { Facebook, Instagram, Twitter, ShieldCheck, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'report' | 'about' | 'rights' | 'donations') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-navy text-white pt-16 pb-8 border-t-4 border-royal">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        <div className="col-span-1 md:col-span-2 flex flex-col items-center md:items-start">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity"
          >
            <div className="relative w-10 h-10 flex items-center justify-center">
               <div className="absolute inset-0 bg-royal rotate-45 rounded-lg" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}></div>
               <div className="relative z-10 text-white font-bold text-lg">A</div>
            </div>
            <span className="text-2xl font-black">AnimalSafe</span>
          </button>
          <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
            Plataforma dedicada à proteção animal e fiscalização do cumprimento da Lei 9.605/98. 
            Segurança, anonimato e autoridade no combate aos maus-tratos.
          </p>
          <div className="flex gap-4">
            <button className="bg-white/10 p-2 rounded-full hover:bg-royal transition-colors"><Instagram className="w-5 h-5" /></button>
            <button className="bg-white/10 p-2 rounded-full hover:bg-royal transition-colors"><Twitter className="w-5 h-5" /></button>
            <button className="bg-white/10 p-2 rounded-full hover:bg-royal transition-colors"><Facebook className="w-5 h-5" /></button>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6 text-royal">Institucional</h4>
          <ul className="space-y-4 text-gray-400 font-medium text-left">
            <li><button onClick={() => onNavigate('rights')} className="hover:text-white transition-colors">Guia de Direitos</button></li>
            <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">Sobre Nós</button></li>
            <li><button onClick={() => onNavigate('donations')} className="hover:text-white transition-colors">Doações</button></li>
            <li><button onClick={() => onNavigate('report')} className="hover:text-white transition-colors">Fazer Denúncia</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6 text-royal">Contato Oficial</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-gray-400">
              <Mail className="w-5 h-5 text-royal" />
              <span>contato@animalsafe.org</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <Phone className="w-5 h-5 text-royal" />
              <span>0800 123 4567</span>
            </li>
            <li className="flex items-center gap-2 mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <ShieldCheck className="w-6 h-6 text-green-400" />
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase">Conexão Segura</span>
                <span className="text-[10px] text-gray-400 tracking-tighter">Criptografia de Ponta a Ponta</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-8 md:mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        <p className="text-center md:text-left text-gray-500 text-xs">
          © 2026 AnimalSafe. "Art. 32 da Lei nº 9.605 - Pena: reclusão, de 2 a 5 anos, multa e proibição da guarda."
        </p>
        <div className="flex gap-4 md:gap-6 text-[10px] uppercase font-bold tracking-widest text-gray-500">
          <span>Brasil</span>
          <span className="w-1 h-1 bg-gray-700 rounded-full my-auto"></span>
          <span>Utilidade Pública</span>
        </div>
      </div>
    </footer>
  );
}
