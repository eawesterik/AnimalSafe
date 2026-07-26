import { ArrowRight, ShieldCheck, FileText, PawPrint, Syringe, Truck, Landmark, Scale } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimalSaveLogo } from '../ui/AnimalSaveLogo';

interface HeroProps {
  onStartReport: () => void;
  onNavigateRights: () => void;
}

export function Hero({ onStartReport, onNavigateRights }: HeroProps) {
  return (
    <section className="relative pt-8 pb-10 md:pt-24 md:pb-24 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-navy/5 md:-skew-x-12 md:translate-x-1/4 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <div className="inline-flex items-center gap-1.5 bg-royal/10 text-royal px-3 py-1.5 rounded-full mb-4 md:mb-8 border border-royal/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="text-[9px] md:text-xs font-black uppercase tracking-widest leading-none">Proteção Garantida</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-navy leading-[1] md:leading-[0.95] mb-4 md:mb-8 tracking-tighter">
            Sua voz é a <br className="hidden md:block" />
            <span className="text-royal">proteção deles.</span>
          </h1>
          
          <p className="text-base md:text-lg text-white font-medium mb-6 md:mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Maus-tratos a animais é crime federal sob a Lei 9.605/98. Use este portal para denunciar abusos com segurança e anonimato.
          </p>
          
          <div className="flex flex-row items-center gap-2.5 justify-center md:justify-start">
            <button 
              onClick={onStartReport}
              className="bg-black text-white px-6 py-3 rounded-full font-bold text-[10px] md:text-sm transition-all hover:bg-black/80 active:scale-95 shadow-lg shadow-black/10"
            >
              Fazer Denúncia
            </button>
            <button 
              onClick={onNavigateRights}
              className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-full font-bold text-white border border-white/20 hover:bg-white/10 transition-colors text-[10px] md:text-sm"
              aria-label="Conhecer a legislação de protection animal"
            >
              Conheça a Lei
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 saturate-0 opacity-40">
             <span className="text-[10px] font-black uppercase tracking-widest text-navy">Monitorado por:</span>
             <div className="h-4 w-px bg-navy/20 hidden md:block"></div>
             <div className="flex flex-wrap gap-6 items-center">
               <div className="flex flex-col items-center">
                 <ShieldCheck className="w-5 h-5 mb-1" />
                 <span className="text-[8px] font-black">POLÍCIA MILITAR</span>
               </div>
               <div className="flex flex-col items-center">
                 <Landmark className="w-5 h-5 mb-1" />
                 <span className="text-[8px] font-black">PREFEITURA MOC</span>
               </div>
               <div className="flex flex-col items-center">
                 <Scale className="w-5 h-5 mb-1" />
                 <span className="text-[8px] font-black">MINISTÉRIO PÚBLICO</span>
               </div>
             </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="relative flex flex-col items-center lg:items-end gap-6"
        >
          {/* Main Visual Frame - Updated to be text-only */}
          <div className="relative w-full max-w-md aspect-square bg-navy rounded-3xl shadow-2xl overflow-hidden border border-white/10 group flex flex-col justify-center items-center p-12 text-center">
             <div className="absolute inset-0 bg-royal opacity-5 -skew-x-12 translate-x-1/4"></div>
             
             <AnimalSaveLogo size={110} className="mx-auto mb-8 relative z-10 filter drop-shadow-lg" />
             
             <h3 className="text-3xl font-black text-white mb-6 leading-tight tracking-tighter relative z-10">
                Sua denúncia já ajudou <span className="text-royal">1.200 animais</span> este ano em Montes Claros.
             </h3>

             <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-left relative z-10">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                   <span className="text-[10px] uppercase font-black text-white/80">Monitoramento Ativo 24h</span>
                </div>
                <p className="text-white text-sm font-medium leading-snug">
                  "O compromisso com a vida animal começa com a sua coragem de relatar o que está errado."
                </p>
             </div>
          </div>
          
          {/* Concentrated Banners */}
          <div className="w-full max-w-md grid grid-cols-1 gap-3">
             {[
               { icon: Syringe, text: "Vacinação Antirrábica no Major Prates: Próximo Sábado.", tag: "Saúde MOC" },
               { icon: Truck, text: "Obras de Drenagem: Village do Lago recebe melhorias.", tag: "Infraestrutura" },
               { icon: FileText, text: "Novo Decreto: Fiscalização rigorosa em loteamentos.", tag: "Legislação" }
             ].map((ad, i) => (
               <div key={i} className="bg-white border border-gray-100 p-3 rounded-2xl flex items-center gap-3 shadow-sm hover:border-royal/30 transition-all cursor-pointer">
                  <div className="bg-royal/10 p-2 rounded-lg text-royal">
                     <ad.icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[7px] font-black text-royal uppercase tracking-widest">{ad.tag}</span>
                     <p className="text-[10px] text-navy font-bold leading-tight">{ad.text}</p>
                  </div>
               </div>
             ))}
          </div>

          {/* Badge */}
          <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center z-20">
             <span className="text-navy font-black text-2xl tracking-tighter leading-none">100%</span>
             <span className="text-[8px] uppercase font-bold text-gray-400 tracking-wider">Seguro</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
