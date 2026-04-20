import { Ban, Trash2, Droplets, FlaskConical, Scale } from 'lucide-react';
import { motion } from 'motion/react';

const crimes = [
  {
    icon: Ban,
    title: "Agressão Física",
    desc: "Bater, espancar, mutilar ou ferir animais de qualquer espécie (domésticos ou silvestres)."
  },
  {
    icon: Trash2,
    title: "Abandono",
    desc: "Deixar o animal em vias públicas ou imóveis desocupados sem assistência."
  },
  {
    icon: Droplets,
    title: "Privação Básica",
    desc: "Negar água potável, alimentação adequada ou abrigo contra intempéries."
  },
  {
    icon: FlaskConical,
    title: "Envenenamento",
    desc: "Utilizar substâncias tóxicas ou venenos em iscas, alimentos ou ambientes."
  }
];

interface WhatIsCrimeProps {
  onSeeAllRights: () => void;
}

export function WhatIsCrime({ onSeeAllRights }: WhatIsCrimeProps) {
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {/* Div 1: Cabeçalho e Introdução */}
        <div className="col-span-full mb-2 md:mb-6 text-center md:text-left">
          <div className="max-w-2xl mx-auto md:mx-0">
            <div className="flex items-center justify-center md:justify-start gap-1.5 text-royal font-bold text-[9px] md:text-xs uppercase tracking-widest mb-2">
              <Scale className="w-3.5 h-3.5 md:w-4 md:h-4 text-royal" />
              <span>Conhecimento é Defesa</span>
            </div>
            <h2 className="text-xl md:text-4xl font-black text-navy tracking-tight leading-none mb-3 md:mb-4">
              O que configura crime?
            </h2>
            <p className="text-xs md:text-base text-gray-400 font-medium leading-relaxed">
              A legislação protege os animais contra todas as formas de sofrimento.
            </p>
          </div>
        </div>

        {/* Div 2: Agressão Física */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-3 md:p-6 rounded-xl md:rounded-2xl border border-gray-100 bg-ice/50 hover:bg-white hover:shadow-2xl transition-all group flex flex-col"
        >
          <div className="w-8 h-8 md:w-12 md:h-12 bg-navy text-white rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-royal transition-colors">
            <Ban className="w-4 h-4 md:w-6 md:h-6" />
          </div>
          <h3 className="text-xs md:text-lg font-black text-navy mb-1.5 md:mb-3 tracking-tight leading-tight">Violência</h3>
          <p className="text-[9px] md:text-sm text-gray-400 md:text-gray-500 leading-tight md:leading-relaxed font-bold md:font-medium flex-grow">
            Bater, espancar ou ferir de qualquer forma.
          </p>
        </motion.div>

        {/* Div 3: Abandono */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.1 }}
           className="p-3 md:p-6 rounded-xl md:rounded-2xl border border-gray-100 bg-ice/50 hover:bg-white hover:shadow-2xl transition-all group flex flex-col"
        >
          <div className="w-8 h-8 md:w-12 md:h-12 bg-navy text-white rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-royal transition-colors">
            <Trash2 className="w-4 h-4 md:w-6 md:h-6" />
          </div>
          <h3 className="text-xs md:text-lg font-black text-navy mb-1.5 md:mb-3 tracking-tight leading-tight">Abandono</h3>
          <p className="text-[9px] md:text-sm text-gray-400 md:text-gray-500 leading-tight md:leading-relaxed font-bold md:font-medium flex-grow">
            Deixar em vias públicas ou imóveis desocupados.
          </p>
        </motion.div>

        {/* Div 4: Negligência */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="p-3 md:p-6 rounded-xl md:rounded-2xl border border-gray-100 bg-ice/50 hover:bg-white hover:shadow-2xl transition-all group flex flex-col"
        >
          <div className="w-8 h-8 md:w-12 md:h-12 bg-navy text-white rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-royal transition-colors">
            <Droplets className="w-4 h-4 md:w-6 md:h-6" />
          </div>
          <h3 className="text-xs md:text-lg font-black text-navy mb-1.5 md:mb-3 tracking-tight leading-tight">Negligência</h3>
          <p className="text-[9px] md:text-sm text-gray-400 md:text-gray-500 leading-tight md:leading-relaxed font-bold md:font-medium flex-grow">
            Negar água, comida, abrigo ou assistência básica.
          </p>
        </motion.div>

        {/* Div 5: Envenenamento */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.3 }}
           className="p-3 md:p-6 rounded-xl md:rounded-2xl border border-gray-100 bg-ice/50 hover:bg-white hover:shadow-2xl transition-all group flex flex-col"
        >
          <div className="w-8 h-8 md:w-12 md:h-12 bg-navy text-white rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-royal transition-colors">
            <FlaskConical className="w-4 h-4 md:w-6 md:h-6" />
          </div>
          <h3 className="text-xs md:text-lg font-black text-navy mb-1.5 md:mb-3 tracking-tight leading-tight">Química</h3>
          <p className="text-[9px] md:text-sm text-gray-400 md:text-gray-500 leading-tight md:leading-relaxed font-bold md:font-medium flex-grow">
            Uso de venenos ou substâncias tóxicas ilegais.
          </p>
        </motion.div>

        <div className="col-span-full mt-12 text-center">
          <button 
            onClick={onSeeAllRights}
            className="text-navy font-bold hover:text-royal flex items-center justify-center gap-2 underline underline-offset-8 transition-colors mx-auto"
          >
            Ver todas as infrações e leis
          </button>
        </div>
      </div>
    </section>
  );
}
