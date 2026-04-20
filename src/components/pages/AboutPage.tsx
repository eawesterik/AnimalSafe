import { Heart, Shield, Users, Activity, Target, Landmark, PawPrint } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutPage({ onNavigateTransparency }: { onNavigateTransparency: () => void }) {
  return (
    <div className="bg-ice min-h-screen pb-24">
      {/* Hero Section */}
      <section className="bg-navy text-white pt-24 md:pt-32 pb-20 md:pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-royal opacity-10 md:-skew-x-12 md:translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto md:mx-0"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 md:mb-8 tracking-tighter leading-none">
              Resgate, Proteção e <span className="text-royal">Segunda Chance.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed">
              O AnimalSafe nasceu da urgência em profissionalizar o combate aos maus-tratos. 
              Somos uma instituição que une tecnologia de denúncia com acolhimento real e transparente.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Nossa Estrutura */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-royal font-bold text-sm uppercase tracking-widest mb-4">
              <Users className="w-5 h-5" />
              <span>Nossa Estrutura</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-navy mb-6 md:mb-8 tracking-tight">Capacidade Técnica e Amor no Cuidado.</h2>
            <p className="text-base md:text-lg text-gray-500 font-medium leading-relaxed mb-8">
              Contamos com uma sede equipada para o primeiro atendimento. Todos os animais resgatados passam por triagem veterinária imediata antes de serem integrados ao nosso núcleo de reabilitação.
            </p>
            <div className="space-y-6">
              {[
                { title: "Ambulatório 24h", text: "Equipe veterinária pronta para casos críticos de maus-tratos." },
                { title: "Espaço de Convivência", text: "Áreas amplas para recuperação física e psicológica dos animais." },
                { title: "Núcleo de Adoção Técnica", text: "Processo rigoroso para garantir que o animal nunca mais sofra abusos." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-royal/10 text-royal rounded-xl flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
             <div className="bg-navy p-6 md:p-12 rounded-[2rem] md:rounded-[3rem] text-white flex flex-col justify-center">
                <PawPrint className="w-8 h-8 md:w-12 md:h-12 text-royal mb-4 md:mb-6 opacity-30" />
                <h3 className="text-sm md:text-2xl font-black mb-2 md:mb-4 tracking-tighter">Triagem</h3>
                <p className="text-white/60 text-[10px] md:text-sm font-medium leading-tight md:leading-relaxed">
                   Avaliação imediata e estabilização de animais críticos.
                </p>
             </div>
             <div className="bg-royal p-6 md:p-12 rounded-[2rem] md:rounded-[3rem] text-white flex flex-col justify-center">
                <Heart className="w-8 h-8 md:w-12 md:h-12 text-white mb-4 md:mb-6 opacity-30" />
                <h3 className="text-sm md:text-2xl font-black mb-2 md:mb-4 tracking-tighter">Reabilitação</h3>
                <p className="text-white/80 text-[10px] md:text-sm font-medium leading-tight md:leading-relaxed">
                   Ambiente controlado para recuperação física e psicológica.
                </p>
             </div>
             <div className="col-span-2 bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-sm flex flex-col items-center text-center">
                <Target className="w-8 h-8 md:w-12 md:h-12 text-royal mb-4 opacity-20" />
                <h3 className="text-lg md:text-3xl font-black text-navy mb-2 tracking-tighter">Proteção</h3>
                <p className="text-gray-500 text-[10px] md:text-base font-medium leading-tight">
                   "Damos voz aos que foram silenciados pela crueldade."
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Processo de Reabilitação */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-navy mb-6 tracking-tight">O Ciclo do Recomeço</h2>
            <p className="text-gray-500 font-medium">Cada animal resgatado segue um protocolo rigoroso para garantir sua recuperação plena.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Activity, title: "01. Recuperação Clínica", text: "Tratamento de feridas, desnutrição e doenças crônicas decorrentes de negligência." },
              { icon: Heart, title: "02. Recuperação Emocional", text: "Trabalho com etólogos para superar traumas e agressividade gerados pelo medo." },
              { icon: Target, title: "03. Ressocialização", text: "Interação monitorada com outros animais e humanos para preparo para o novo lar." }
            ].map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-ice text-royal rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-royal group-hover:text-white transition-all transform group-hover:rotate-6">
                  <step.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-4">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparência */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="bg-navy rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute bottom-0 right-0 p-8 opacity-10">
             <Landmark className="w-48 h-48" />
          </div>
          <div className="max-w-2xl relative z-10">
            <h2 className="text-4xl font-black mb-8">Transparência e Prestação de Contas</h2>
            <p className="text-white/70 text-lg mb-12 font-medium">
              Acreditamos que a confiança é a base da nossa rede. Publicamos balancetes mensais e relatórios técnicos de impacto de cada denúncia encaminhada e cada animal reabilitado.
            </p>
            <button 
              onClick={onNavigateTransparency}
              className="bg-royal text-white px-8 py-4 rounded-xl font-black hover:bg-white hover:text-navy transition-all"
            >
              Acessar Portal da Transparência
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
