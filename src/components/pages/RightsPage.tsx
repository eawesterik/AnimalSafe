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
      <section className="bg-white border-b border-gray-100 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
            <Scale className="w-full h-full text-navy/10 translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center flex flex-col items-center">
          <div className="flex items-center gap-3 text-royal font-bold text-sm uppercase tracking-widest mb-6">
            <Scale className="w-6 h-6" />
            <span>Educação Cidadã</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-navy leading-none tracking-tighter mb-8 max-w-4xl">
             Seu direito é a <span className="text-royal underline underline-offset-8">voz da justiça</span> para eles.
          </h1>
          <div className="flex flex-col md:flex-row items-center gap-6 justify-center">
             <p className="text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
               Entender a legislação é o primeiro passo para uma denúncia eficaz. Conheça as leis que protegem os animais no Brasil.
             </p>
          </div>
        </div>
      </section>

      {/* 1. Direitos Fundamentais */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-black text-navy mb-12 flex items-center gap-3">
          <span className="w-10 h-10 bg-royal text-white rounded-lg flex items-center justify-center text-xl">1</span>
          Direitos Fundamentais (As 5 Liberdades)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
           {[
             { title: "Livre de Sede e Fome", desc: "Acesso permanente a água e comida." },
             { title: "Livre de Desconforto", desc: "Ambiente adequado com abrigo." },
             { title: "Livre de Dor e Doença", desc: "Prevenção e tratamento veterinário." },
             { title: "Livre de Medo", desc: "Evitar sofrimento psicológico e estresse." },
             { title: "Livre para Expressar", desc: "Espaço para comportamento natural." }
           ].map((lib, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-royal/20 transition-all text-center"
             >
                <div className="w-12 h-12 bg-ice rounded-full flex items-center justify-center mx-auto mb-4 text-royal font-bold">{i+1}</div>
                <h4 className="font-black text-navy text-sm mb-2">{lib.title}</h4>
                <p className="text-[11px] text-gray-500 font-medium">{lib.desc}</p>
             </motion.div>
           ))}
        </div>
      </section>

      {/* 2. Base Jurídica e Busca Avançada */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
           <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-black text-navy flex items-center gap-3">
                <span className="w-10 h-10 bg-navy text-white rounded-lg flex items-center justify-center text-xl">2</span>
                Compilado Legislativo
              </h2>
              {searchQuery && (
                <span className="bg-ice text-navy px-4 py-1.5 rounded-full text-xs font-bold">
                  {filteredLaws.length} resultado(s) encontrados
                </span>
              )}
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredLaws.map((law) => (
                  <motion.div
                    key={law.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col bg-ice/30 rounded-3xl p-8 border border-gray-100 hover:border-royal/30 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-6">
                       <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center text-royal border border-gray-100 group-hover:bg-royal group-hover:text-white transition-all">
                          <FileText className="w-6 h-6" />
                       </div>
                       <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{law.tag}</span>
                    </div>
                    <h3 className="text-xl font-black text-navy mb-2 tracking-tight group-hover:text-royal transition-colors">
                      {law.title}
                    </h3>
                    <p className="text-royal font-black text-xs mb-4 uppercase tracking-tighter">
                      {law.subtitle}
                    </p>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 italic font-medium text-gray-600 mb-6 leading-relaxed">
                      "{law.content}"
                    </div>
                    <p className="text-sm text-gray-500 font-bold leading-relaxed flex-grow">
                      {law.details}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredLaws.length === 0 && (
                <div className="col-span-full py-20 text-center bg-ice/20 rounded-[3rem] border-2 border-dashed border-gray-200">
                   <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                   <p className="text-xl text-gray-400 font-black">Nenhuma lei ou artigo encontrado para sua busca.</p>
                   <button 
                     onClick={() => setSearchQuery('')}
                     className="mt-4 text-royal font-bold hover:underline"
                   >
                     Limpar filtros de busca
                   </button>
                </div>
              )}
           </div>
        </div>
      </section>

      {/* 3. Onde e como cada Órgão atua */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-black text-navy mb-12 flex items-center gap-3">
          <span className="w-10 h-10 bg-royal text-white rounded-lg flex items-center justify-center text-xl">3</span>
          Canais Oficiais de Denúncia
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { 
               org: "Polícia Militar (190)", 
               type: "Urgência", 
               desc: "Para flagrantes e situações de risco imediato de vida do animal.",
               icon: Landmark
             },
             { 
               org: "Delegacias do Meio Ambiente (DEMA)", 
               type: "Investigação", 
               desc: "Para formalizar denúncias com provas, onde será instaurado inquérito.",
               icon: Gavel
             },
             { 
               org: "Ministério Público", 
               type: "Fiscalização", 
               desc: "Pode ser acionado via Promotoria de Justiça do Meio Ambiente em casos coletivos.",
               icon: ShieldAlert
             }
           ].map((item, i) => (
             <div key={i} className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all">
                <div className="w-12 h-12 bg-ice rounded-xl flex items-center justify-center mb-6 text-royal">
                   <item.icon className="w-6 h-6" />
                </div>
                <span className="bg-navy/5 text-navy text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4 inline-block">{item.type}</span>
                <h4 className="text-xl font-black text-navy mb-4 tracking-tight">{item.org}</h4>
                <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6">{item.desc}</p>
                <button className="text-royal font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                   Ver Unidades em meu Estado <ArrowRight className="w-4 h-4" />
                </button>
             </div>
           ))}
        </div>
      </section>

      {/* FAQ rápido */}
      <section className="py-24 bg-white">
         <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-black text-navy mb-12 text-center">Dúvidas Jurídicas Frequentes</h2>
            <div className="space-y-4">
               {[
                 { q: "Posso denunciar sem provas?", a: "Sim, mas fotos, vídeos e testemunhas dão celeridade e força ao processo investigativo." },
                 { q: "O anonimato é realmente garantido?", a: "Sim. A Constituição e o site AnimalSafe utilizam protocolos de sigilo absoluto da fonte." },
                 { q: "A Polícia pode entrar em casa para resgatar?", a: "Sim. Em caso de flagrante delito de maus-tratos, o domicílio pode ser invadido sem mandado." }
               ].map((faq, i) => (
                 <div key={i} className="p-6 bg-ice rounded-2xl flex items-start gap-4">
                    <HelpCircle className="w-6 h-6 text-royal shrink-0" />
                    <div>
                       <h4 className="font-bold text-navy mb-2">{faq.q}</h4>
                       <p className="text-sm text-gray-500 font-medium">{faq.a}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
