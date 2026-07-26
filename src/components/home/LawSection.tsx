import { Gavel, CheckCircle2 } from 'lucide-react';

export function LawSection() {
  return (
    <section className="bg-navy py-12 md:py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="flex gap-16 whitespace-nowrap -rotate-12 mb-16">
            {[...Array(5)].map((_, j) => (
              <span key={j} className="text-6xl font-black text-white">ANIMALSAVE</span>
            ))}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="bg-white/5 backdrop-blur-xl p-6 md:p-12 rounded-[2rem] border border-white/10">
            <div className="inline-flex items-center gap-2 bg-royal px-3 py-1.5 rounded-full mb-6">
              <Gavel className="w-4 h-4 text-white" />
              <span className="text-white text-[10px] font-black uppercase tracking-widest leading-none">Lei Federal 9.605/98</span>
            </div>
            
            <h2 className="text-2xl md:text-5xl font-black text-white mb-6 leading-tight tracking-tighter">
              Amparo Legal e <br />Punição Rigorosa
            </h2>
            
            <p className="text-royal font-black text-lg mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Artigo 32 da Lei nº 9.605
            </p>
            
            <div className="text-white/70 text-base font-medium leading-relaxed mb-6 space-y-4">
              <p>
                "Praticar ato de abuso, maus-tratos, ferir ou mutilar animais."
              </p>
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <p className="text-white font-bold mb-1 text-sm">Pena Atualizada:</p>
                <p className="text-2xl font-black text-white tracking-tighter lg:text-4xl">
                  Prisão de 2 a 5 anos
                </p>
                <p className="text-[10px] text-royal font-bold uppercase mt-1">Além de multa e proibição da guarda.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
               <div className="shield-bullet text-white/80 text-[10px] md:text-sm font-bold">Encaminhamento Imediato</div>
               <div className="shield-bullet text-white/80 text-[10px] md:text-sm font-bold">Validade como Prova</div>
               <div className="shield-bullet text-white/80 text-[10px] md:text-sm font-bold">Sigilo Absoluto</div>
            </div>
          </div>

          <div>
             <h3 className="text-royal font-black text-[10px] md:text-sm uppercase tracking-[0.3em] mb-4">Processo</h3>
             <div className="space-y-8 md:space-y-12">
               {[
                 { step: "01", title: "Relate", text: "Preencha o formulário com detalhes do local." },
                 { step: "02", title: "Evidências", text: "Envie fotos ou vídeos da gravidade." },
                 { step: "03", title: "Triagem", text: "Organizamos os dados para a polícia." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-6 group">
                   <span className="text-3xl md:text-5xl font-black text-white/10 group-hover:text-royal transition-colors leading-none tracking-tighter font-mono">
                     {item.step}
                   </span>
                   <div>
                     <h4 className="text-sm md:text-xl font-black text-white mb-1.5 tracking-tight">{item.title}</h4>
                     <p className="text-[10px] md:text-base text-white/40 leading-tight md:leading-relaxed font-medium">{item.text}</p>
                   </div>
                 </div>
               ))}
             </div>
             
             <div className="mt-8 md:mt-12 p-6 bg-royal rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                   <Scale className="w-16 h-16 text-white" />
                </div>
                <p className="text-white font-black text-sm md:text-lg relative z-10 leading-tight">
                  Sua denúncia é criptografada e enviada para os órgãos oficiais.
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Scale } from 'lucide-react';
