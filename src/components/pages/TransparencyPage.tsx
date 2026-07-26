import React, { useState } from 'react';
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  FileText, 
  Download, 
  ChevronRight, 
  Search,
  CheckCircle2,
  Clock,
  ExternalLink,
  PawPrint,
  HeartPulse,
  Scale
} from 'lucide-react';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

import { AnimalSheetModal } from '../ui/AnimalSheetModal';

const FINANCIAL_DATA = [
  { name: 'Saúde Animal', value: 4500, color: '#3154f3' }, // royal
  { name: 'Nutrição', value: 3200, color: '#0a192f' }, // navy
  { name: 'Operacional', value: 1800, color: '#64748b' },
  { name: 'Fundo Reserva', value: 1000, color: '#10b981' },
];

const TIMELINE = [
  { date: "20/04", title: "Resgate no Bairro Industrial", desc: "3 cães em situação crítica foram acolhidos e encaminhados ao ambulatório.", type: "rescue" },
  { date: "15/04", title: "Doação Corporativa", desc: "Recebimento de 150kg de ração premium da PetStore Brasil.", type: "donation" },
  { date: "12/04", title: "Protocolo MP-294/26", desc: "Dossiê completo de denúncia por maus-tratos coletivos enviado ao Ministério Público.", type: "legal" },
  { date: "08/04", title: "Mutirão de Castração", desc: "15 animais da comunidade local foram castrados e microchipados.", type: "health" },
];

const SUCCESS_STORIES = [
  { 
    id: "JUBILEU",
    name: "Jubileu", 
    date: "15/02/2026", 
    status: "Em Reabilitação", 
    desc: "Um pinto preto cheio de energia resgatado em via pública. Hoje é o xodó da equipe."
  },
  { 
    id: "MAX",
    name: "Max", 
    date: "10/03/2026", 
    status: "Pronto para Adoção", 
    desc: "Encontrado amarrado em terreno baldio. Hoje está 100% recuperado."
  },
  { 
    id: "LUNA",
    name: "Luna", 
    date: "25/03/2026", 
    status: "Em Fisioterapia", 
    desc: "Vítima de atropelamento sem socorro. Já voltou a dar os primeiros passos."
  }
];

export function TransparencyPage() {
  const [protocolRef, setProtocolRef] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (protocolRef.trim()) {
      setSearchResult("Recebida -> Em Triagem -> Evidências Enviadas à Polícia (Protocolo Ativo)");
    }
  };

  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  const handleDownload = (name: string) => {
    setIsDownloading(name);
    setTimeout(() => {
      setIsDownloading(null);
      alert(`Download de "${name}" iniciado com sucesso.`);
    }, 1500);
  };

  return (
    <div className="bg-ice min-h-screen pb-24">
      <AnimalSheetModal animalKey={selectedAnimal} onClose={() => setSelectedAnimal(null)} />
      {/* 1. Cabeçalho de Impacto */}
      <section className="bg-navy text-white pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-royal opacity-5 -skew-x-12 translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter leading-none">
              Transparência: Nosso <br/>
              <span className="text-royal underline decoration-white/10 underline-offset-4">compromisso.</span>
            </h1>
            <p className="text-base text-gray-300 font-medium max-w-xl leading-relaxed">
              Gestão eficiente para uma rede de proteção animal sólida.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { icon: PawPrint, label: "Resgates", val: "42", label2: "este mês" },
               { icon: Scale, label: "Denúncias", val: "128", label2: "encaminhadas" },
               { icon: TrendingUp, label: "Ração", val: "1.2t", label2: "distribuídas" },
               { icon: HeartPulse, label: "Cuidados", val: "86", label2: "veterinários" }
             ].map((stat, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.1 }}
                 className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl"
               >
                  <stat.icon className="w-6 h-6 text-royal mb-4" />
                  <div className="text-3xl font-black mb-1">{stat.val}</div>
                  <div className="text-[10px] uppercase font-black text-white/50 tracking-widest leading-none">
                     {stat.label} <br/> {stat.label2}
                  </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-[-3rem] md:mt-[-4rem] relative z-20">
        
        {/* 2. Fluxo Financeiro */}
        <div className="lg:col-span-2 space-y-8">
           <section className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-navy/5 border border-gray-100">
              <div className="flex items-center justify-between mb-12">
                 <h2 className="text-2xl font-black text-navy flex items-center gap-3">
                    <PieChartIcon className="w-6 h-6 text-ice" />
                    Fluxo Financeiro Mensal
                 </h2>
                 <div className="text-right">
                    <span className="text-[10px] font-black uppercase text-gray-400 block tracking-widest">Saldo Atual</span>
                    <span className="text-xl font-black text-green-600">R$ 1.000,00</span>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                 <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                          <Pie
                            data={FINANCIAL_DATA}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {FINANCIAL_DATA.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                       </PieChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="space-y-4">
                    <div className="p-4 bg-ice rounded-2xl border border-gray-100">
                       <div className="flex justify-between items-center text-sm font-bold text-navy mb-1">
                          <span>Entradas (Doações/PIX)</span>
                          <span className="text-green-600">R$ 10.500,00</span>
                       </div>
                    </div>
                    {FINANCIAL_DATA.map((item, i) => (
                       <div key={i} className="flex justify-between items-center text-sm font-medium text-gray-500 px-4">
                          <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full" style={{ background: item.color }}></div>
                             <span>{item.name}</span>
                          </div>
                          <span>- R$ {item.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                       </div>
                    ))}
                 </div>
              </div>
           </section>

           {/* 4. Seção de Documentos */}
           <section className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-navy/5 border border-gray-100 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <FileText className="w-24 h-24" />
              </div>
              <h2 className="text-2xl font-black text-navy mb-8 flex items-center gap-3">
                 <ShieldCheck className="w-6 h-6 text-ice" />
                 Auditoria e Documentos
              </h2>
              <p className="text-gray-500 font-medium mb-10 leading-relaxed max-w-xl">
                 Todos os dados pessoais são omitidos em conformidade com a <strong className="text-navy">LGPD</strong>. Mantemos a prova social e jurídica de cada centavo investido.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <button 
                  onClick={() => handleDownload('Relatório Mensal PDF')}
                  disabled={isDownloading !== null}
                  className="flex items-center justify-between p-6 bg-navy text-white rounded-2xl hover:bg-royal transition-all group font-bold disabled:opacity-50"
                 >
                    <div className="flex items-center gap-4">
                       <Download className={`w-5 h-5 opacity-50 group-hover:opacity-100 ${isDownloading === 'Relatório Mensal PDF' ? 'animate-bounce' : ''}`} />
                       <span>{isDownloading === 'Relatório Mensal PDF' ? 'Preparando...' : 'Relatório Mensal PDF'}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                 </button>
                 <button 
                  onClick={() => handleDownload('Notas Fiscais (Drive)')}
                  disabled={isDownloading !== null}
                  className="flex items-center justify-between p-6 bg-ice text-navy rounded-2xl hover:bg-gray-100 transition-all group font-bold border border-gray-100 disabled:opacity-50"
                 >
                    <div className="flex items-center gap-4">
                       <ExternalLink className={`w-5 h-5 text-royal opacity-50 group-hover:opacity-100 ${isDownloading === 'Notas Fiscais (Drive)' ? 'animate-pulse' : ''}`} />
                       <span>{isDownloading === 'Notas Fiscais (Drive)' ? 'Acessando...' : 'Notas Fiscais (Drive)'}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                 </button>
              </div>
           </section>
        </div>

        {/* 3. Timeline de Ações */}
        <aside className="space-y-8">
           <section className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-navy/5 border border-gray-100">
              <h3 className="text-xl font-black text-navy mb-8 flex items-center gap-3">
                 <Clock className="w-5 h-5 text-ice" />
                 Ações Recentes
              </h3>
              <div className="space-y-8 relative">
                 <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-gray-100"></div>
                 {TIMELINE.map((item, i) => (
                    <div key={i} className="relative pl-12">
                       <div className="absolute left-4 top-1.5 w-4 h-4 bg-white border-2 border-ice rounded-full z-10"></div>
                       <span className="text-[10px] font-black text-ice uppercase tracking-widest mb-1 block">{item.date}</span>
                       <h4 className="font-bold text-navy text-sm mb-1">{item.title}</h4>
                       <p className="text-xs text-gray-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                 ))}
              </div>
           </section>

           {/* 6. Protocolo de Rastreamento (TI Extra) */}
           <section className="bg-royal rounded-[2.5rem] p-8 text-navy shadow-xl shadow-royal/20">
              <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                 <Search className="w-5 h-5" />
                 Rastrear Denúncia
              </h3>
              <form onSubmit={handleTrack} className="space-y-4">
                 <input 
                   type="text" 
                   value={protocolRef}
                   onChange={(e) => setProtocolRef(e.target.value)}
                   placeholder="Ex: AS-2026-X89" 
                   className="w-full bg-navy/5 border border-navy/10 rounded-xl p-4 text-sm font-bold placeholder:text-navy/40 outline-none focus:bg-navy/10 text-navy transition-all"
                 />
                 <button className="w-full bg-navy text-white rounded-xl p-4 font-black text-sm hover:bg-white hover:text-navy hover:border hover:border-navy/15 transition-all">
                    Consultar Status
                 </button>
              </form>
              {searchResult && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 p-4 bg-navy/10 rounded-xl border border-navy/10 text-xs font-bold leading-relaxed"
                >
                   {searchResult}
                </motion.div>
              )}
           </section>
        </aside>

        {/* 5. Mural de Antes e Depois - Updated to be text-only */}
        <section className="lg:col-span-3 py-12 md:py-24">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-navy mb-4 tracking-tight">O Resultado Real</h2>
              <p className="text-white font-medium">Histórico detalhado de reabilitação financiado pela comunidade.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SUCCESS_STORIES.map((story, i) => (
                 <div key={i} className="bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100 flex flex-col group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                       <PawPrint className="w-32 h-32 text-navy" />
                    </div>
                    <div className="flex items-center justify-between mb-8">
                       <div className="bg-ice px-4 py-1.5 rounded-full text-[10px] font-black uppercase text-navy border border-gray-100">
                          {story.status}
                       </div>
                       <span className="text-royal font-black text-xs uppercase tracking-widest flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" /> Caso {story.id}
                       </span>
                    </div>
                    <h3 className="text-3xl font-black text-navy mb-4 tracking-tighter">Histórico: {story.name}</h3>
                    <p className="text-gray-500 font-medium leading-relaxed mb-8 relative z-10">
                       {story.desc} Entrada registrada em {story.date}. O tratamento envolveu triagem clínica completa e protocolo de ressocialização monitorada.
                    </p>
                    <button 
                      onClick={() => setSelectedAnimal(story.id)}
                      className="bg-navy text-white px-8 py-4 rounded-2xl font-bold hover:bg-royal transition-all text-sm self-start mt-auto relative z-10 flex items-center gap-2 active:scale-95"
                    >
                       Ver Ficha Técnica Completa
                       <ChevronRight className="w-4 h-4" />
                    </button>
                 </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
}
