import { useState, useMemo } from 'react';
import { Scale, Gavel, ShieldAlert, Landmark, HelpCircle, ArrowRight, Search, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LAWS_DATA = [
  {
    id: "CF_225",
    title: "Constituição Federal (O Pilar Maior)",
    subtitle: "Artigo 225, § 1º, Inciso VII",
    content: "Incumbe ao poder público proteger a fauna e a flora, vedadas, na forma da lei, as práticas que coloquem em risco sua função ecológica, provoquem a extinção de espécies ou submetam os animais à crueldade.",
    details: "A nossa Constituição é uma das poucas no mundo que proíbe expressamente a crueldade contra animais.",
    tag: "Constituição",
    accent: "royal"
  },
  {
    id: "LEI_9605",
    title: "Lei de Crimes Ambientais",
    subtitle: "Lei nº 9.605/1998, Artigo 32",
    content: "Praticar ato de abuso, maus-tratos, ferir ou mutilar animais silvestres, domésticos ou domesticados, nativos ou exóticos.",
    details: "Pena: Detenção de 3 meses a 1 ano, e multa. LEI SANSÃO (2020): Para cães e gatos, a pena é de reclusão de 2 a 5 anos, multa e proibição da guarda.",
    tag: "Lei Federal",
    accent: "navy"
  },
  {
    id: "DEC_24645",
    title: "Decreto Federal nº 24.645/1934",
    subtitle: "Definição Detalhada de Maus-Tratos",
    content: "Artigo 3º: Enumera 31 formas de maus-tratos, como manter animais em lugares anti-higiênicos, obrigar a trabalhos excessivos, golpear ou abandonar feridos.",
    details: "Embora antigo, é fundamental juridicamente para listar condutas específicas que a lei de 98 define de forma mais genérica.",
    tag: "Decreto",
    accent: "royal"
  },
  {
    id: "CP_319",
    title: "Código Penal (Para as Autoridades)",
    subtitle: "Artigo 319 - Prevaricação",
    content: "Retardar ou deixar de praticar, indevidamente, ato de ofício... para satisfazer interesse ou sentimento pessoal.",
    details: "Use este artigo se um policial se recusar a registrar o B.O. ou negligenciar a investigação por questões pessoais.",
    tag: "Código Penal",
    accent: "navy"
  }
];

export function RightsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLaws = useMemo(() => {
    if (!searchQuery.trim()) return LAWS_DATA;
    const query = searchQuery.toLowerCase();
    return LAWS_DATA.filter(law => 
      law.title.toLowerCase().includes(query) || 
      law.subtitle.toLowerCase().includes(query) ||
      law.content.toLowerCase().includes(query) ||
      law.details.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="bg-ice min-h-screen pb-24">
      {/* Header */}
      <section className="bg-white border-b border-gray-100 pt-20 pb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full opacity-5 pointer-events-none">
            <Scale className="w-full h-full text-navy/10 translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-5 relative z-10 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 text-royal font-bold text-[10px] md:text-xs uppercase tracking-widest mb-4">
            <Scale className="w-4 h-4 md:w-5 md:h-5" />
            <span>Educação Cidadã</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-navy leading-tight tracking-tighter mb-4 max-w-3xl">
             Seu direito é a <span className="text-royal underline underline-offset-4 decoration-2">voz da justiça.</span>
          </h1>
          <p className="text-sm md:text-lg text-gray-500 font-medium max-w-xl">
            Conheça as leis que garantem a proteção e o resgate dos animais no Brasil.
          </p>
        </div>
      </section>

      {/* 1. Direitos Fundamentais */}
      <section className="py-12 max-w-7xl mx-auto px-5">
        <h2 className="text-xl font-black text-navy mb-8 flex items-center gap-2">
          <span className="w-8 h-8 bg-royal text-navy rounded-lg flex items-center justify-center text-sm">1</span>
          As 5 Liberdades do Bem-Estar
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 h-full">
           {[
             { title: "Nutrição", desc: "Água e comida." },
             { title: "Conforto", desc: "Abrigo adequado." },
             { title: "Saúde", desc: "Cuidados veterinários." },
             { title: "Segurança", desc: "Sem medo ou estresse." },
             { title: "Natureza", desc: "Expressar instintos." }
           ].map((lib, i) => (
             <motion.div 
               key={i} 
               className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm hover:border-royal/20 transition-all text-center flex flex-col"
             >
                <div className="w-8 h-8 bg-ice rounded-full flex items-center justify-center mx-auto mb-2 text-white font-black text-[10px]">{i+1}</div>
                <h4 className="font-black text-navy text-[10px] md:text-xs mb-1 uppercase tracking-tight">{lib.title}</h4>
                <p className="text-[9px] text-gray-400 font-medium leading-tight">{lib.desc}</p>
             </motion.div>
           ))}
        </div>
      </section>
      {/* 2. Base Jurídica */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-5">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black text-navy flex items-center gap-2">
                <span className="w-8 h-8 bg-navy text-white rounded-lg flex items-center justify-center text-sm">2</span>
                Leis e Artigos
              </h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredLaws.map((law) => (
                  <motion.div
                    key={law.id}
                    layout
                    className="flex flex-col bg-ice/30 rounded-2xl p-5 border border-gray-100 hover:border-royal/30 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-4">
                       <FileText className="w-4 h-4 text-navy group-hover:scale-110 transition-transform" />
                       <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">{law.tag}</span>
                    </div>
                    <h3 className="text-sm font-black text-navy mb-1 tracking-tight group-hover:text-royal transition-colors">
                      {law.title}
                    </h3>
                    <p className="text-navy font-black text-[9px] mb-3 uppercase tracking-tighter">
                      {law.subtitle}
                    </p>
                    <div className="bg-white p-3 rounded-lg border border-gray-100 italic font-medium text-gray-600 mb-4 text-[10px] leading-relaxed">
                      "{law.content}"
                    </div>
                    <p className="text-[10px] text-gray-400 font-bold leading-tight flex-grow">
                      {law.details}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredLaws.length === 0 && (
                <div className="col-span-full py-12 text-center bg-ice/20 rounded-2xl border-2 border-dashed border-gray-200">
                   <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                   <p className="text-sm text-gray-400 font-black">Nenhuma lei ou artigo encontrado.</p>
                   <button 
                     onClick={() => setSearchQuery('')}
                     className="mt-2 text-royal font-bold text-xs hover:underline"
                   >
                     Limpar filtros
                   </button>
                </div>
              )}
           </div>
        </div>
      </section>

      {/* 3. Canais Oficiais */}
      <section className="py-12 max-w-7xl mx-auto px-5">
        <h2 className="text-xl font-black text-navy mb-8 flex items-center gap-2">
          <span className="w-8 h-8 bg-royal text-navy rounded-lg flex items-center justify-center text-sm">3</span>
          Canais de Denúncia
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           {[
             { org: "PM (190)", type: "Urgência", desc: "Flagrantes e risco imediato.", icon: Landmark },
             { org: "DEMA", type: "Investigação", desc: "Formalizar denúncias com provas.", icon: Gavel },
             { org: "Min. Público", type: "Fiscalização", desc: "Casos coletivos e negligência.", icon: ShieldAlert }
           ].map((item, i) => (
             <div key={i} className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-ice rounded-xl flex items-center justify-center mb-4 text-white">
                   <item.icon className="w-5 h-5" />
                </div>
                <span className="bg-navy/5 text-navy text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full mb-2">{item.type}</span>
                <h4 className="text-sm font-black text-navy mb-2 tracking-tight">{item.org}</h4>
                <p className="text-gray-400 text-[11px] font-medium leading-tight mb-4">{item.desc}</p>
                <button 
                  onClick={() => alert(`Localizando unidades da ${item.org} em Montes Claros...`)}
                  className="text-ice font-bold text-[10px] flex items-center gap-1.5 hover:gap-2 transition-all"
                >
                   Ver Unidades <ArrowRight className="w-3 h-3" />
                </button>
             </div>
           ))}
        </div>
      </section>

      {/* FAQ rápido */}
      <section className="py-12 bg-white">
         <div className="max-w-xl mx-auto px-5">
            <h2 className="text-xl font-black text-navy mb-8 text-center uppercase tracking-tighter">Dúvidas Jurídicas</h2>
            <div className="grid grid-cols-1 gap-3">
               {[
                 { q: "Posso denunciar sem provas?", a: "Sim, mas provas dão força ao processo." },
                 { q: "O anonimato é garantido?", a: "Sim. O AnimalSave utiliza sigilo absoluto." },
                 { q: "Polícia pode entrar em casa?", a: "Sim, em caso de flagrante de maus-tratos." }
               ].map((faq, i) => (
                 <div key={i} className="p-4 bg-ice rounded-xl flex items-start gap-3">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <HelpCircle className="w-3 h-3 text-navy" />
                    </div>
                    <div>
                       <h4 className="font-bold text-navy text-xs mb-1">{faq.q}</h4>
                       <p className="text-[10px] text-white font-medium leading-tight">{faq.a}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
