import { X, Heart, Shield, Award, Calendar, Activity, ClipboardList, Share2, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface Animal {
  name: string;
  species: string;
  breed: string;
  age: string;
  rescueDate: string;
  status: string;
  story: string;
  medical: string;
  color: string;
  caseId: string;
}

const ANIMAL_DATA: Record<string, Animal> = {
  JUBILEU: {
    name: 'Jubileu',
    species: 'Pinto',
    breed: 'Galo Preto',
    age: '2 meses',
    rescueDate: '15/02/2026',
    status: 'Em Reabilitação',
    story: 'Jubileu foi resgatado após ser encontrado sozinho em uma via movimentada. É um pinto preto cheio de energia que conquistou a todos com sua vivacidade.',
    medical: 'Suplementação vitamínica em curso. Monitoramento de crescimento e plumagem.',
    color: 'bg-black',
    caseId: '#0034'
  },
  MAX: {
    name: 'Max',
    species: 'Cão',
    breed: 'SRD',
    age: '5 anos',
    rescueDate: '10/03/2026',
    status: 'Pronto para Adoção',
    story: 'Encontrado amarrado em terreno baldio. Hoje está 100% recuperado e aguarda um lar amoroso.',
    medical: 'Protocolo de Engorda Concluído, Vacina V10 OK, Castrado.',
    color: 'bg-navy',
    caseId: '#0021'
  },
  LUNA: {
    name: 'Luna',
    species: 'Gato',
    breed: 'Siamês Mix',
    age: '6 meses',
    rescueDate: '25/03/2026',
    status: 'Em Fisioterapia',
    story: 'Vítima de atropelamento sem socorro. Já voltou a dar os primeiros passos após cirurgia complexa.',
    medical: 'Tratamento Respiratório em curso, Teste FIV/FeLV Negativo.',
    color: 'bg-royal',
    caseId: '#0045'
  }
};

interface AnimalSheetModalProps {
  animalKey: string | null;
  onClose: () => void;
}

export function AnimalSheetModal({ animalKey, onClose }: AnimalSheetModalProps) {
  const [isSponsored, setIsSponsored] = useState(false);
  const animal = animalKey ? ANIMAL_DATA[animalKey.toUpperCase()] : null;

  const handleSponsor = () => {
    setIsSponsored(true);
    setTimeout(() => {
      setIsSponsored(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {animal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/60 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Left side: Hero & Status */}
            <div className={`${animal.color} w-full md:w-2/5 p-8 md:p-12 text-white flex flex-col justify-between relative`}>
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Heart className="w-48 h-48" />
              </div>
              
              <div className="relative z-10">
                <button 
                  onClick={onClose}
                  className="mb-8 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors md:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full mb-6 border border-white/20">
                  <Award className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Destaque de Resgate</span>
                </div>
                
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-2 leading-none">{animal.name}</h2>
                <p className="text-xl font-bold opacity-80 mb-8">{animal.species} • {animal.breed}</p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="font-bold">{animal.status}</span>
                  </div>
                  <div className="flex items-center gap-3 opacity-60">
                    <Shield className="w-5 h-5" />
                    <span className="font-bold">Caso {animal.caseId}</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 relative z-10 hidden md:block">
                <p className="text-sm font-medium opacity-60 italic">
                  "Todo animal merece uma segunda chance. Sua denúncia torna isso possível."
                </p>
              </div>
            </div>

            {/* Right side: Details */}
            <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto bg-ice">
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 p-3 bg-navy/5 hover:bg-navy/10 text-navy rounded-full transition-colors hidden md:block"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {isSponsored ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="h-full flex flex-col items-center justify-center text-center p-8"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                      <Heart className="w-10 h-10 fill-current" />
                    </div>
                    <h3 className="text-3xl font-black text-navy mb-4">Obrigado por Ajudar!</h3>
                    <p className="text-gray-500 font-medium leading-relaxed">
                      Seu interesse em apadrinhar o(a) <strong>{animal.name}</strong> foi registrado. 
                      Nossa equipe entrará em contato para formalizar este ato de amor.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-2 gap-6 mb-12">
                      <div className="bg-white p-5 rounded-2xl shadow-sm border border-navy/5">
                        <Calendar className="w-5 h-5 text-ice mb-2" />
                        <span className="text-[10px] font-black text-gray-400 uppercase block mb-1">Data de Resgate</span>
                        <span className="text-sm font-bold text-navy">{animal.rescueDate}</span>
                      </div>
                      <div className="bg-white p-5 rounded-2xl shadow-sm border border-navy/5">
                        <Activity className="w-5 h-5 text-ice mb-2" />
                        <span className="text-[10px] font-black text-gray-400 uppercase block mb-1">Faixa Etária</span>
                        <span className="text-sm font-bold text-navy">{animal.age}</span>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div>
                        <h4 className="text-[11px] font-black text-navy uppercase tracking-widest mb-4 flex items-center gap-2">
                          <ClipboardList className="w-4 h-4 text-navy" />
                          Histórico Técnico
                        </h4>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed bg-white p-6 rounded-2xl border border-navy/5">
                          {animal.story}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-[11px] font-black text-navy uppercase tracking-widest mb-4 flex items-center gap-2">
                          <Heart className="w-4 h-4 text-navy" />
                          Prontuário Médico
                        </h4>
                        <div className="bg-navy p-6 rounded-2xl text-white">
                          <p className="text-xs font-bold leading-relaxed opacity-90">
                            {animal.medical}
                          </p>
                        </div>
                      </div>

                      <div className="pt-8 border-t border-navy/5 flex gap-4">
                        <button 
                          onClick={handleSponsor}
                          className="flex-grow bg-royal text-navy py-4 rounded-xl font-black text-sm hover:shadow-xl hover:shadow-royal/20 transition-all active:scale-95"
                        >
                          QUERO APADRINHAR
                        </button>
                        <button className="p-4 bg-white border border-navy/10 text-navy rounded-xl hover:bg-navy hover:text-white transition-all">
                          <Share2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
