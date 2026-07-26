import { useState, useMemo } from 'react';
import { 
  Map as MapIcon, 
  MapPin, 
  AlertTriangle, 
  TrendingUp, 
  Info, 
  ShieldCheck, 
  Syringe, 
  Truck, 
  Bus,
  ExternalLink,
  ChevronRight,
  Target,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NEIGHBORHOODS = [
  { 
    name: 'Village do Lago', 
    abuseCases: 24, 
    status: 'High', 
    coordinates: { x: 30, y: 40 }, 
    terminalId: 'T-VLG-01',
    address: 'Av. Sidney Chaves, saída para Pirapora',
    profile: 'Área com alto índice de abandono em lotes vagos.'
  },
  { 
    name: 'Todos os Santos', 
    abuseCases: 12, 
    status: 'Medium', 
    coordinates: { x: 50, y: 50 }, 
    terminalId: 'T-TAS-02',
    address: 'Rua Raul Corrêa, próximo ao Hospital Dilson Godinho',
    profile: 'Ocorrências de negligência em residências verticais.'
  },
  { 
    name: 'Major Prates', 
    abuseCases: 38, 
    status: 'Critical', 
    coordinates: { x: 60, y: 70 }, 
    terminalId: 'T-MJP-03',
    address: 'Av. Francisco Gaetani, entrocamento rodoviário',
    profile: 'Zona crítica de animais de tração e abandono doméstico.'
  },
  { 
    name: 'Delfino Magalhães', 
    abuseCases: 18, 
    status: 'Medium', 
    coordinates: { x: 80, y: 30 }, 
    terminalId: 'T-DFM-04',
    address: 'Av. Osmane Barbosa, região norte industrial',
    profile: 'Monitoramento preventivo em áreas de expansão.'
  },
  { 
    name: 'Independência', 
    abuseCases: 15, 
    status: 'Medium', 
    coordinates: { x: 40, y: 20 }, 
    terminalId: 'T-IND-05',
    address: 'Rua Barão de Campinas, setor histórico',
    profile: 'Casos isolados de maus-tratos em quintais fechados.'
  },
  { 
    name: 'Maracanã', 
    abuseCases: 29, 
    status: 'High', 
    coordinates: { x: 70, y: 80 }, 
    terminalId: 'T-MRC-06',
    address: 'Próximo ao Estádio, saída para Januária',
    profile: 'ALERTA: Foco de envenenamento e abandono de ninhadas.'
  },
  { 
    name: 'Centro', 
    abuseCases: 10, 
    status: 'Low', 
    coordinates: { x: 45, y: 45 }, 
    terminalId: 'T-CTR-07',
    address: 'Av. Sanitária / Praça da Matriz',
    profile: 'Animais de rua assistidos por protetores locais.'
  },
  { 
    name: 'Santos Dumont', 
    abuseCases: 22, 
    status: 'High', 
    coordinates: { x: 20, y: 60 }, 
    terminalId: 'T-SDM-08',
    address: 'Rua do Aeroporto, vizinhança Planalto',
    profile: 'Denúncias de confinamento indevido e barulho.'
  },
];

const ADS = [
  {
    category: 'Saúde Animal',
    title: 'Mutirão de Castração Gratuita',
    desc: 'O CCZ informa: Próxima etapa no bairro Village do Lago. Vagas limitadas.',
    icon: Syringe,
    color: 'bg-blue-600',
    link: '#'
  },
  {
    category: 'Infraestrutura',
    title: 'Nova Pavimentação no Village',
    desc: 'Programa de Asfalto Novo chega ao Village do Lago II e III. Fique atento às interdições.',
    icon: Truck,
    color: 'bg-emerald-600',
    link: '#'
  },
  {
    category: 'Mobilidade',
    title: 'Vistoria Escolar 2026',
    desc: 'MCTrans inicia período de vistorias obrigatórias para transporte escolar da rede municipal.',
    icon: Bus,
    color: 'bg-amber-500',
    link: '#'
  }
];

export function MapPage() {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<typeof NEIGHBORHOODS[0] | null>(null);
  const [showTerminals, setShowTerminals] = useState(true);
  const [isPrioritizing, setIsPrioritizing] = useState(false);
  const [prioritizeSuccess, setPrioritizeSuccess] = useState(false);

  const handlePrioritize = async () => {
    if (!selectedNeighborhood) return;
    setIsPrioritizing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsPrioritizing(false);
    setPrioritizeSuccess(true);
    setTimeout(() => setPrioritizeSuccess(false), 4000);
  };

  return (
    <div className="bg-ice min-h-screen pb-24">
      {/* Header Interativo */}
      <section className="bg-white border-b border-gray-100 pt-16 md:pt-20 pb-8 md:pb-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-ice/10 text-ice rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-3">
            <MapIcon className="w-3 h-3 md:w-3.5 md:h-3.5" />
            <span>Painel Inteligente MOC</span>
          </div>
          <h1 className="text-2xl md:text-5xl font-black text-navy leading-[0.9] tracking-tighter mb-3 text-center">
            Monitoramento <span className="text-royal">Georreferenciado.</span>
          </h1>
          <p className="text-[10px] md:text-lg text-gray-500 font-medium leading-relaxed max-w-2xl text-center">
            Visualize ocorrências e acione terminais inteligentes em tempo real.
          </p>
        </div>
      </section>

      {/* Main Map Interface */}
      <section className="max-w-7xl mx-auto px-4 md:px-5 py-6 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8">
        {/* Map Visualization Container */}
        <div className="lg:col-span-8 space-y-4 md:space-y-6">
           <div className="bg-[#f4f1ea] p-3 md:p-4 rounded-[1.5rem] md:rounded-[2.5rem] border border-gray-100 shadow-inner relative overflow-hidden h-[350px] md:h-[750px] group cursor-crosshair">
              {/* Simulated Map Background - Realistic Urban Grid */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'linear-gradient(#1c1917 1px, transparent 1px), linear-gradient(90deg, #1c1917 1px, transparent 1px)',
                backgroundSize: '80px 80px'
              }} />
              <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: 'linear-gradient(#1c1917 1px, transparent 1px), linear-gradient(90deg, #1c1917 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }} />
              
              {/* Geographic Path Simulation */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <path d="M0 150 Q 300 200 500 450 T 1000 600" stroke="#1c1917" strokeWidth="12" fill="none" strokeLinecap="round" />
                <path d="M200 0 Q 400 300 600 1000" stroke="#1c1917" strokeWidth="8" fill="none" strokeLinecap="round" />
                <path d="M0 800 L 1000 200" stroke="#1c1917" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.5" />
                <path d="M800 0 L 200 1000" stroke="#1c1917" strokeWidth="4" fill="none" strokeDasharray="10 10" />
              </svg>
              
              {/* Neighborhoods (Heatmap points) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                 {NEIGHBORHOODS.map((nb, i) => (
                   <motion.circle
                     key={i}
                     cx={`${nb.coordinates.x}%`}
                     cy={`${nb.coordinates.y}%`}
                     r={nb.abuseCases * 1.2}
                     initial={{ opacity: 0, scale: 0 }}
                     animate={{ 
                       opacity: [0.05, 0.15, 0.05], 
                       scale: 1,
                       fill: nb.status === 'Critical' ? '#ef4444' : nb.status === 'High' ? '#f97316' : '#3b82f6'
                     }}
                     transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                     className="pointer-events-none"
                   />
                 ))}
              </svg>

              <div className="relative z-10 w-full h-full">
                 {NEIGHBORHOODS.map((nb) => (
                   <div 
                    key={nb.name}
                    className="absolute group/pin"
                    style={{ left: `${nb.coordinates.x}%`, top: `${nb.coordinates.y}%`, transform: 'translate(-50%, -50%)' }}
                   >
                     {/* Neighborhood Marker */}
                     <button
                       onClick={() => setSelectedNeighborhood(nb)}
                       className={`w-6 h-6 rounded-full border-4 border-white shadow-lg transition-transform hover:scale-150 relative z-20 ${nb.status === 'Critical' ? 'bg-red-500 animate-pulse' : nb.status === 'High' ? 'bg-orange-500' : 'bg-blue-500'}`}
                     />
                     
                     <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap text-[6px] md:text-[7px] font-black text-navy/30 uppercase tracking-tighter pointer-events-none">
                        {nb.name}
                     </div>

                     <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap bg-navy text-white text-[9px] font-black px-2 py-1 rounded-lg backdrop-blur-md opacity-0 group-hover/pin:opacity-100 transition-opacity flex flex-col items-center z-30">
                        {nb.name}
                        <span className="text-[7px] text-white/60 font-bold uppercase">{nb.abuseCases} casos</span>
                     </div>

                     {/* Strategic Terminal per neighborhood */}
                     {showTerminals && (
                       <div 
                        className="absolute -top-6 left-6 z-10 flex flex-col items-center group/term cursor-help"
                       >
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-emerald-500 text-white p-1 rounded-md shadow-lg shadow-emerald-200 border border-white"
                          >
                             <Target className="w-3 h-3" />
                          </motion.div>
                          <div className="absolute top-full mt-1 bg-emerald-600 text-white text-[6px] font-black uppercase px-1 py-0.5 rounded opacity-0 group-hover/term:opacity-100 transition-opacity whitespace-nowrap">
                             Totem {nb.terminalId}
                          </div>
                       </div>
                     )}
                   </div>
                 ))}
              </div>

              {/* Map Floating UI */}
              <div className="absolute top-4 left-4 space-y-2">
                 <div className="bg-white/90 backdrop-blur-xl px-3 py-1.5 rounded-full border border-gray-100 shadow-sm flex items-center gap-2 w-fit">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] font-black text-navy uppercase tracking-widest leading-none">Monitoramento Live</span>
                 </div>
              </div>

              <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6">
                 <button 
                  onClick={() => setShowTerminals(!showTerminals)}
                  className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl font-bold text-[8px] md:text-[10px] uppercase tracking-widest flex items-center gap-1.5 md:gap-2 shadow-xl border md:border-2 transition-all ${showTerminals ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-white text-gray-400 border-gray-100 opacity-60'}`}
                 >
                    <Target className="w-3 md:w-3.5 h-3 md:h-3.5" />
                    {showTerminals ? 'Totens ON' : 'Totens OFF'}
                 </button>
              </div>

              <div className="absolute top-4 right-4 bg-white/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-sm flex items-center gap-4">
                 <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span className="text-[7px] md:text-[8px] font-black text-navy uppercase tracking-tighter">Crítico</span>
                 </div>
                 <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    <span className="text-[7px] md:text-[8px] font-black text-navy uppercase tracking-tighter">Alerta</span>
                 </div>
                 <div className="flex items-center gap-1.5 border-l border-navy/10 pl-3">
                    <Target className="w-2.5 md:w-3 h-2.5 md:h-3 text-emerald-600" />
                    <span className="text-[7px] md:text-[8px] font-black text-navy uppercase tracking-tighter">Totem</span>
                 </div>
              </div>
           </div>

           {/* Ads Section - Horizontal on mobile */}
           <div className="flex overflow-x-auto md:grid md:grid-cols-2 gap-3 pb-2 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
              {ADS.slice(0, 2).map((ad, i) => (
                <div 
                  key={i} 
                  onClick={() => alert(`Informativo ${ad.category}:\n${ad.title}\n\n${ad.desc}`)}
                  className="bg-white p-3 md:p-4 rounded-xl md:rounded-2xl border border-gray-100 shadow-sm flex gap-3 md:gap-4 items-center group cursor-pointer hover:border-royal transition-all min-w-[240px] md:min-w-0"
                >
                   <div className={`${ad.color} w-8 md:w-12 h-8 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-gray-200`}>
                      <ad.icon className="w-4 md:w-6 h-4 md:h-6" />
                   </div>
                   <div className="flex-grow">
                      <div className="flex justify-between items-center mb-0.5">
                         <span className="text-[6px] md:text-[8px] font-black text-ice uppercase tracking-widest">Prefeitura</span>
                         <ExternalLink className="w-2.5 md:w-3 h-2.5 md:h-3 text-gray-300" />
                      </div>
                      <h4 className="text-[10px] md:text-xs font-black text-navy leading-tight mb-0.5">{ad.title}</h4>
                      <p className="text-[8px] md:text-[10px] text-gray-400 font-medium leading-tight line-clamp-1">{ad.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Sidebar Info & Data Analysis */}
        <div className="lg:col-span-4 space-y-4 md:space-y-6">
           {/* Global Data Analysis Stats - Horizontal on mobile */}
           <div className="bg-navy p-4 md:p-6 rounded-[1.5rem] md:rounded-[2.5rem] text-white shadow-xl shadow-navy/20">
              <div className="flex justify-between items-center mb-3 md:mb-4">
                 <div className="flex flex-col">
                    <span className="text-[7px] md:text-[10px] font-bold uppercase tracking-widest opacity-60">Análise (MOC)</span>
                    <h4 className="text-xs md:text-lg font-black tracking-tighter uppercase whitespace-nowrap">Bio-Inteligência</h4>
                 </div>
                 <TrendingUp className="w-4 md:w-6 h-4 md:h-6 text-royal shrink-0" />
              </div>
              
              <div className="flex gap-4 md:grid md:grid-cols-2 mb-4 md:mb-6">
                 <div>
                    <span className="text-[6px] md:text-[8px] font-bold uppercase opacity-40 block mb-0.5">Casos</span>
                    <div className="text-xl md:text-3xl font-black italic tracking-tighter whitespace-nowrap">142 <span className="text-[8px] opacity-30 not-italic">ATV</span></div>
                 </div>
                 <div className="border-l border-white/10 pl-4 md:border-0 md:pl-0">
                    <span className="text-[6px] md:text-[8px] font-bold uppercase opacity-40 block mb-0.5">Resgates</span>
                    <div className="text-xl md:text-3xl font-black italic tracking-tighter text-royal whitespace-nowrap">89 <span className="text-[8px] opacity-30 not-italic">OK</span></div>
                 </div>
              </div>

              <div className="space-y-2 md:space-y-3">
                 <div className="flex items-center justify-between text-[7px] md:text-[10px] font-bold">
                    <span className="opacity-60">ALERTA</span>
                    <span className="text-red-400">78%</span>
                 </div>
                 <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 w-[78%]"></div>
                 </div>
              </div>
           </div>

           <AnimatePresence mode="wait">
             {selectedNeighborhood ? (
               <motion.div
                 key="details"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: 20 }}
                 className="bg-navy text-white p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl relative overflow-hidden h-fit"
               >
                 <button 
                  onClick={() => setSelectedNeighborhood(null)}
                  className="text-white/40 text-[8px] md:text-[10px] font-bold uppercase mb-4 md:mb-6 flex items-center gap-1"
                 >
                    <ChevronRight className="w-2.5 h-2.5 rotate-180" /> Voltar
                 </button>

                 <h3 className="text-xl md:text-3xl font-black tracking-tighter mb-1.5 md:mb-2 leading-none">{selectedNeighborhood.name}</h3>
                 <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[7px] md:text-[9px] font-black uppercase mb-3 ${selectedNeighborhood.status === 'Critical' ? 'bg-red-500' : 'bg-orange-500'}`}>
                    {selectedNeighborhood.status} RISCO
                 </div>
                 
                 <div className="mb-6">
                    <p className="text-[8px] md:text-[10px] text-white/50 font-black uppercase mb-1">Localização Base</p>
                    <p className="text-[10px] md:text-xs font-bold leading-tight">{selectedNeighborhood.address}</p>
                 </div>

                 <div className="p-3 bg-white/5 rounded-xl border border-white/10 mb-6">
                    <p className="text-[9px] text-royal font-black uppercase mb-1">Perfil de Incidência</p>
                    <p className="text-[11px] text-white/80 font-medium leading-relaxed italic">"{selectedNeighborhood.profile}"</p>
                 </div>

                 <div className="space-y-4 md:space-y-6 relative z-10">
                    <div className="flex items-center gap-3 md:gap-4 pb-4 border-b border-white/10">
                       <div className="bg-white/10 w-9 md:w-12 h-9 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center">
                          <AlertTriangle className="w-5 md:w-6 h-5 md:h-6 text-royal" />
                       </div>
                       <div>
                          <p className="text-[7px] md:text-[10px] font-bold text-white/40 uppercase">Ocorrências</p>
                          <p className="text-base md:text-xl font-black">{selectedNeighborhood.abuseCases}</p>
                       </div>
                    </div>

                    <button 
                      onClick={handlePrioritize}
                      disabled={isPrioritizing || prioritizeSuccess}
                      className={`w-full py-3 md:py-4 rounded-lg md:rounded-xl font-black text-[9px] md:text-xs transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 ${
                        prioritizeSuccess 
                          ? 'bg-green-500 text-white' 
                          : isPrioritizing 
                            ? 'bg-royal/50 cursor-wait' 
                            : 'bg-royal text-navy'
                      }`}
                    >
                       {prioritizeSuccess ? "ACIONADO OK" : isPrioritizing ? "..." : "FISCALIZAÇÃO JÁ"}
                    </button>
                 </div>
               </motion.div>
             ) : (
               <motion.div
                 key="placeholder"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="bg-white p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border border-gray-100 shadow-sm text-center"
               >
                  <Info className="w-6 md:w-10 h-6 md:h-10 text-royal mx-auto mb-4" />
                  <h3 className="text-sm md:text-xl font-black text-navy mb-2 tracking-tight whitespace-nowrap">Análise Regional</h3>
                  <p className="text-[10px] md:text-sm text-gray-500 font-medium leading-relaxed">
                    Toque no mapa para detalhes técnicos.
                  </p>
               </motion.div>
             )}
           </AnimatePresence>

           {/* Final Ad Sidebar - Compact horizontal on mobile */}
           <div 
            onClick={() => alert(`Informativo Mobilidade:\n${ADS[2].title}\n\n${ADS[2].desc}`)}
            className="bg-royal/10 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2.5rem] border border-royal/20 flex items-center gap-4 md:block cursor-pointer hover:bg-royal/20 transition-colors text-navy"
           >
              <div className="bg-white w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center text-ice shrink-0">
                 <Bus className="w-4 md:w-5 h-4 md:h-5" />
              </div>
              <div className="flex-grow">
                <h4 className="text-[10px] md:text-sm font-black text-navy mb-0.5 md:mb-2">{ADS[2].title}</h4>
                <p className="text-[8px] md:text-[10px] text-navy/75 font-medium hidden md:block md:mb-4">{ADS[2].desc}</p>
                <button className="text-navy font-bold text-[8px] md:text-[10px] flex items-center gap-1">
                  MCTrans <ChevronRight className="w-2.5 h-2.5" />
                </button>
              </div>
           </div>
        </div>
      </section>

      {/* Partners Footer - Compact horizontal */}
      <section className="max-w-7xl mx-auto px-5 py-6 border-t border-gray-100 mt-8 flex flex-row overflow-x-auto md:flex-wrap justify-start md:justify-center gap-6 md:gap-16 opacity-30 grayscale scrollbar-hide">
         <PartnerLogo label="MOC" name="Prefeitura" />
         <PartnerLogo label="TRNS" name="MCTrans" />
         <PartnerLogo label="DEMA" name="Civil" />
      </section>
    </div>
  );
}

function PartnerLogo({ label, name }: { label: string, name: string }) {
  return (
    <div className="flex flex-col items-center shrink-0">
      <span className="text-[7px] md:text-[8px] font-black uppercase tracking-tighter mb-0.5 opacity-50">{label}</span>
      <span className="text-xs md:text-lg font-black tracking-tighter text-navy uppercase whitespace-nowrap">{name}</span>
    </div>
  );
}
