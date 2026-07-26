import { useState } from 'react';
import { 
  Heart, 
  CreditCard, 
  QrCode, 
  FileText, 
  ShieldCheck, 
  TrendingUp, 
  Utensils, 
  Medal, 
  Stethoscope, 
  ArrowRight,
  Target,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function DonationPage() {
  const [method, setMethod] = useState<'px' | 'cc' | 'bl'>('px');
  const [amount, setAmount] = useState<number>(50);

  const impacts = [
    { value: 20, icon: Utensils, label: "Ração p/ 3 dias" },
    { value: 50, icon: Stethoscope, label: "Consultas e Vacinas" },
    { value: 100, icon: Medal, label: "Medicamentos Críticos" },
    { value: 200, icon: Heart, label: "Cirurgias e Reabilitação" }
  ];

  const [isDonating, setIsDonating] = useState(false);
  const [donateSuccess, setDonateSuccess] = useState(false);

  const handleDonate = async () => {
    setIsDonating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsDonating(false);
    setDonateSuccess(true);
    setTimeout(() => setDonateSuccess(false), 5000);
  };

  return (
    <div className="bg-ice min-h-screen pb-24">
      {/* Header Impacto */}
      <section className="bg-navy text-white pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <Heart key={i} className="absolute text-royal" style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`, 
              width: `${Math.random() * 60 + 30}px`,
              height: 'auto',
              transform: `rotate(${Math.random() * 360}deg)`
            }} />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="inline-flex items-center gap-1.5 bg-royal px-3 py-1.5 rounded-full mb-6 text-navy">
                <Target className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Nossa Meta Ativa</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter leading-none">
                Sua ajuda <span className="text-royal">salva vidas.</span>
              </h1>
              <p className="text-base text-gray-300 font-medium leading-relaxed mb-8">
                Resgatar é apenas o começo. Manter a dignidade de centenas de animais requer apoio.
              </p>
              
              <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-4">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '75%' }}
                   className="h-full bg-royal"
                 />
              </div>
              <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-white/50">
                 <span>R$ 15.420 arrecadados</span>
                 <span className="text-royal">Meta: R$ 20.000 / mês</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl md:rounded-[2.5rem] shadow-2xl p-6 md:p-10 text-navy"
            >
              <h3 className="text-xl md:text-2xl font-black mb-6 tracking-tight">Onde sua ajuda atua?</h3>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {impacts.map((impact) => (
                  <button 
                    key={impact.value}
                    onClick={() => setAmount(impact.value)}
                    className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-3 group ${amount === impact.value ? 'border-royal bg-royal/10 text-navy' : 'border-gray-100 bg-ice text-white hover:border-royal/20'}`}
                  >
                    <impact.icon className={`w-6 h-6 transition-colors ${amount === impact.value ? 'text-navy' : 'text-white group-hover:text-navy'}`} />
                    <div>
                      <span className={`block text-lg md:text-xl font-black ${amount === impact.value ? 'text-navy' : 'text-white'}`}>R$ {impact.value}</span>
                      <span className={`text-[9px] font-bold uppercase ${amount === impact.value ? 'text-navy/60' : 'text-white/80'}`}>{impact.label}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex bg-ice p-1.5 rounded-xl gap-1.5 mb-6">
                 {[
                   { id: 'px', icon: QrCode, label: 'Pix' },
                   { id: 'cc', icon: CreditCard, label: 'Cartão' },
                   { id: 'bl', icon: FileText, label: 'Boleto' }
                 ].map((m) => (
                   <button 
                     key={m.id}
                     onClick={() => setMethod(m.id as any)}
                     className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-bold transition-all text-xs ${method === m.id ? 'bg-white text-navy shadow-sm' : 'text-white/80 hover:text-navy'}`}
                   >
                     <m.icon className="w-3.5 h-3.5" />
                     {m.label}
                   </button>
                 ))}
              </div>

              <button 
                onClick={handleDonate}
                disabled={isDonating || donateSuccess}
                className={`w-full py-4 rounded-xl font-black text-base transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 ${
                  donateSuccess 
                    ? 'bg-green-600 text-white' 
                    : isDonating 
                      ? 'bg-navy/70 text-white cursor-wait' 
                      : 'bg-navy text-white hover:bg-royal shadow-navy/20'
                }`}
              >
                 {donateSuccess ? "DOAÇÃO REALIZADA!" : isDonating ? "PROCESSANDO..." : `DOAR R$ ${amount},00 AGORA`}
                 {!donateSuccess && !isDonating && <ArrowRight className="w-5 h-5" />}
                 {donateSuccess && <CheckCircle2 className="w-5 h-5" />}
              </button>
              
              <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-6">Ambiente de Pagamento Seguro 100% Auditado</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Diferenciais de Confiança */}
      <section className="py-12 md:py-24 max-w-7xl mx-auto px-5">
        <div className="text-center mb-10 md:mb-16">
           <h2 className="text-2xl md:text-4xl font-black text-navy mb-3 tracking-tight">Por que doar?</h2>
           <p className="text-white font-medium max-w-2xl mx-auto text-sm md:text-base">Sua doação é tratada com transparência absoluta.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8">
           {[
             { title: "Transparência", desc: "Relatórios reais e rastreados.", icon: ShieldCheck },
             { title: "Foco Resgate", desc: "Animais em situações críticas.", icon: Heart },
             { title: "Auditoria", desc: "Validado por conselho fiscal.", icon: Landmark }
           ].map((card, i) => (
             <div key={i} className={`bg-white p-4 md:p-10 rounded-xl md:rounded-[2.5rem] border border-gray-100 shadow-sm transition-all flex flex-col ${i === 2 ? 'col-span-2 md:col-span-1' : ''}`}>
                <div className="w-8 h-8 md:w-16 md:h-16 bg-ice text-royal rounded-lg md:rounded-2xl flex items-center justify-center mb-3 md:mb-6">
                   <card.icon className="w-4 h-4 md:w-8 md:h-8" />
                </div>
                <h3 className="text-xs md:text-2xl font-black text-navy mb-1.5 md:mb-4 tracking-tight">{card.title}</h3>
                <p className="text-[9px] md:text-sm text-gray-400 md:text-gray-500 leading-tight md:leading-relaxed font-bold md:font-medium">{card.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Storytelling Impacto - Updated to be text-only */}
      <section className="bg-white py-12 md:py-24 mb-16 rounded-2xl md:rounded-[3rem] max-w-7xl mx-auto px-5 border border-gray-100 shadow-sm overflow-hidden text-center md:text-left">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="relative p-8 md:p-12 rounded-2xl bg-navy text-white shadow-2xl flex flex-col justify-center items-center text-center">
               <div className="bg-white/10 p-5 md:p-8 rounded-full mb-6 md:mb-8">
                  <Heart className="w-10 h-10 md:w-16 md:h-16 text-royal" />
               </div>
               <h3 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 tracking-tighter">Impacto Real</h3>
               <p className="text-white/60 font-medium mb-6 text-sm md:text-base">
                  <span className="text-white font-black">450 resgates</span> realizados em 2025.
               </p>
               <div className="bg-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20">
                  <span className="text-white font-black text-[9px] md:text-xs uppercase">Caso #224 - Max</span>
               </div>
            </div>
            <div>
               <h2 className="text-2xl md:text-4xl font-black text-navy mb-4 md:mb-8 tracking-tighter">O "Max" sobreviveu.</h2>
               <p className="text-base md:text-lg text-gray-500 font-medium leading-relaxed mb-6 italic">
                  "Max foi resgatado após 3 anos preso. Sua história inspira nossa rede a nunca desistir."
               </p>
               <div className="flex items-center gap-4 text-navy justify-center md:justify-start">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy/10 text-navy rounded-full text-[9px] md:text-xs font-black uppercase">
                     <TrendingUp className="w-3.5 h-3.5" />
                     <span>Sua doação salva</span>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

import { Landmark } from 'lucide-react';
