import { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Camera, 
  MapPin, 
  ShieldCheck, 
  UserCircle, 
  Clock,
  AlertCircle,
  CheckCircle2,
  Lock,
  EyeOff,
  Upload,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReportFormProps {
  onCancel: () => void;
}

type Step = 1 | 2 | 3 | 4;

interface FormData {
  animalType: string;
  occurrenceType: string;
  zipCode: string;
  description: string;
  reference: string;
  isAnonymous: boolean;
  name: string;
  phone: string;
}

const STORAGE_KEY = 'animalsave_report_draft';

export function ReportForm({ onCancel }: ReportFormProps) {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      animalType: '',
      occurrenceType: '',
      zipCode: '',
      description: '',
      reference: '',
      isAnonymous: true,
      name: '',
      phone: ''
    };
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [reportId] = useState(() => `AS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`);

  // Auto-save logic
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep((s) => (s < 4 ? (s + 1) as Step : s));
  const prevStep = () => setStep((s) => (s > 1 ? (s - 1) as Step : s));

  const handleSubmit = async () => {
    setIsPending(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200));
    localStorage.removeItem(STORAGE_KEY);
    setIsPending(false);
    setIsSubmitted(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(reportId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="relative w-32 h-32 mx-auto mb-8"
        >
          <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20"></div>
          <div className="relative w-full h-full bg-green-100 text-green-600 rounded-full flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
            <CheckCircle2 className="relative z-10 w-12 h-12" />
          </div>
        </motion.div>
        <h2 className="text-4xl font-black text-navy mb-4">Denúncia Registrada com Sucesso</h2>
        <p className="text-gray-500 font-medium mb-12">
          Seu relato foi criptografado e encaminhado às autoridades competentes. 
          {formData.isAnonymous ? " Sua identidade está protegida pelo sigilo absoluto." : " Você será contatado se houver necessidade de novos detalhes."}
        </p>
        <div className="p-6 bg-ice border border-gray-100 rounded-2xl mb-12 flex items-center justify-between gap-4 text-left">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-navy text-white rounded-lg flex items-center justify-center font-bold">
                 ID
              </div>
              <div>
                 <p className="text-[10px] uppercase font-bold text-navy/70">Protocolo de Rastreamento</p>
                 <p className="font-mono font-bold text-navy">{reportId}</p>
              </div>
           </div>
           <button 
            onClick={handleCopy}
            className="bg-white border border-gray-200 p-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2 font-bold text-xs text-navy"
           >
              {isCopied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              {isCopied ? "COPIADO" : "COPIAR"}
           </button>
        </div>
        <button 
          onClick={onCancel}
          className="bg-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-royal transition-all"
        >
          Voltar para a Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pb-24">
      {/* Header Form */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 md:mb-12">
        <div>
          <button 
            onClick={onCancel} 
            className="flex items-center gap-2 text-gray-400 hover:text-navy transition-colors mb-4 font-bold text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            CANCELAR E SAIR
          </button>
          <h2 className="text-3xl md:text-4xl font-black text-navy tracking-tight">Relatório de Ocorrência</h2>
          <p className="text-gray-500 font-medium text-sm md:text-base">Ambiente institucional seguro e criptografado</p>
        </div>
        <div className="flex items-center gap-4 p-4 bg-navy/5 rounded-2xl border border-navy/10 w-full md:w-auto">
           <Lock className="w-5 h-5 text-royal shrink-0" />
           <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-navy/40">Segurança de Dados</span>
              <span className="text-xs font-bold text-navy">Conformidade LGPD Ativa</span>
           </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-10 md:mb-16 px-2 md:px-0">
        <div className="flex justify-between mb-6">
          {[1, 2, 3, 4].map((s) => (
            <div 
              key={s} 
              className={`flex flex-col items-center gap-2 transition-all duration-300 ${step >= s ? 'opacity-100' : 'opacity-30'}`}
            >
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-xs md:text-sm ${step === s ? 'bg-royal text-navy ring-4 ring-royal/20' : step > s ? 'bg-navy text-white' : 'bg-gray-200 text-gray-500'}`}>
                {s}
              </div>
              <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-navy text-center">
                {s === 1 ? "Início" : s === 2 ? "Fatos" : s === 3 ? "Fotos" : "ID"}
              </span>
            </div>
          ))}
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-royal" 
            initial={{ width: '0%' }}
            animate={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-2xl md:rounded-[30px] shadow-2xl shadow-navy/5 border border-gray-100 p-5 md:p-10 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-[10px] md:text-sm font-black text-navy uppercase tracking-widest mb-3">Qual animal?</label>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                  {['Cão', 'Gato', 'Cavalos', 'Pássaros', 'Répteis', 'Outros'].map((animal) => (
                    <button 
                      key={animal} 
                      onClick={() => updateField('animalType', animal)}
                      className={`p-2.5 rounded-lg border-2 transition-all text-center text-[9px] md:text-sm font-black uppercase ${formData.animalType === animal ? 'border-royal bg-royal/5 text-royal' : 'border-gray-100 text-navy hover:border-royal/20'}`}
                    >
                      {animal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-8">
                <div>
                  <label className="block text-[10px] md:text-sm font-black text-navy uppercase tracking-widest mb-4">Ocorrência</label>
                  <select 
                    value={formData.occurrenceType}
                    onChange={(e) => updateField('occurrenceType', e.target.value)}
                    className="w-full bg-ice border-2 border-transparent focus:border-royal rounded-xl p-3 md:p-4 font-bold outline-none appearance-none cursor-pointer text-xs md:text-base"
                  >
                    <option value="">Selecione...</option>
                    <option value="abandon">Abandono</option>
                    <option value="aggression">Agressão</option>
                    <option value="poison">Veneno</option>
                    <option value="negligence">Negligência</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] md:text-sm font-black text-navy uppercase tracking-widest mb-4">CEP do Local</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={formData.zipCode}
                      onChange={(e) => updateField('zipCode', e.target.value)}
                      placeholder="00000-000" 
                      className="w-full bg-ice border-2 border-transparent focus:border-royal rounded-xl p-3 md:p-4 font-bold outline-none text-xs md:text-base" 
                    />
                    <MapPin className="absolute right-3 top-3 md:right-4 md:top-4 text-gray-300 w-4 h-4 md:w-5 md:h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <label className="block text-sm font-black text-navy uppercase tracking-widest mb-4">Descrição Detalhada</label>
                <textarea 
                  rows={6}
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Descreva o que está acontecendo com o máximo de detalhes. Mencione horários recorrentes, se houver."
                  className="w-full bg-ice border-2 border-transparent focus:border-royal rounded-2xl p-6 font-bold outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-black text-navy uppercase tracking-widest mb-4">Ponto de Referência</label>
                <input 
                  type="text" 
                  value={formData.reference}
                  onChange={(e) => updateField('reference', e.target.value)}
                  placeholder="Ex: Próximo à padaria, casa de portão azul" 
                  className="w-full bg-ice border-2 border-transparent focus:border-royal rounded-xl p-4 font-bold outline-none" 
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="bg-royal/5 border-2 border-dashed border-royal/20 rounded-3xl p-8 md:p-12 text-center relative group">
                <Camera className="w-16 h-16 text-royal mx-auto mb-6 opacity-30 group-hover:opacity-100 transition-opacity" />
                <h4 className="text-xl font-black text-navy mb-4">Anexar Fotos e Vídeos</h4>
                <p className="text-gray-500 max-w-sm mx-auto mb-8 font-medium">
                  Evidências visuais aumentam em até 80% a velocidade da ação policial.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <label className="w-full sm:w-auto bg-navy text-white px-8 py-3 rounded-xl font-black hover:bg-royal transition-all cursor-pointer flex items-center justify-center gap-2">
                    <Camera className="w-5 h-5" />
                    USAR CÂMERA
                    <input type="file" accept="image/*" capture="environment" className="hidden" />
                  </label>
                  <label className="w-full sm:w-auto bg-white text-navy border-2 border-navy px-8 py-3 rounded-xl font-black hover:bg-navy hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2">
                    <Upload className="w-5 h-5" />
                    GALERIA
                    <input type="file" accept="image/*,video/*" multiple className="hidden" />
                  </label>
                </div>
              </div>
              
              <div className="p-6 bg-amber-50 border border-amber-100 rounded-2xl flex items-start gap-4">
                 <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
                 <div>
                    <h5 className="font-bold text-amber-700 text-sm mb-1 uppercase">Dica de Segurança Pública</h5>
                    <p className="text-sm text-amber-600 leading-relaxed font-medium">
                      Capture imagens que mostrem o animal e o ambiente ao redor para ajudar na identificação do local, mas <strong>nunca se coloque em situação de risco</strong> para obter as fotos.
                    </p>
                 </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:row items-center gap-8 justify-between p-8 bg-ice rounded-3xl border border-gray-100">
                <div className="flex items-center gap-6">
                  {formData.isAnonymous ? (
                    <div className="w-16 h-16 bg-navy text-white rounded-full flex items-center justify-center">
                      <EyeOff className="w-8 h-8" />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-royal text-navy rounded-full flex items-center justify-center">
                      <UserCircle className="w-8 h-8" />
                    </div>
                  )}
                  <div>
                    <h4 className="text-xl font-black text-navy">{formData.isAnonymous ? "Denúncia Anônima" : "Denúncia Identificada"}</h4>
                    <p className="text-sm text-navy/70 font-medium">
                      {formData.isAnonymous ? "Seus dados não serão registrados." : "Seus dados serão compartilhados com sigilo."}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => updateField('isAnonymous', !formData.isAnonymous)}
                  className={`relative w-16 h-8 rounded-full transition-colors flex items-center px-1 ${formData.isAnonymous ? 'bg-navy' : 'bg-royal'}`}
                >
                  <motion.div 
                    layout
                    className="w-6 h-6 bg-white rounded-full shadow-lg"
                    animate={{ x: formData.isAnonymous ? 0 : 32 }}
                  />
                </button>
              </div>

              {!formData.isAnonymous && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Nome Completo" 
                    className="bg-ice rounded-xl p-4 font-bold outline-none border-2 border-transparent focus:border-royal" 
                  />
                  <input 
                    type="text" 
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="Telefone / WhatsApp" 
                    className="bg-ice rounded-xl p-4 font-bold outline-none border-2 border-transparent focus:border-royal" 
                  />
                </div>
              )}

              <div className="p-8 bg-royal rounded-[32px] text-white">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-6 h-6" />
                  <span className="font-black uppercase tracking-widest text-sm">Garantia AnimalSave</span>
                </div>
                <p className="text-white/80 font-medium leading-relaxed">
                  Todos os dados são submetidos a um túnel de criptografia militar antes de chegarem à central do <strong>DEMA (Delegacia do Meio Ambiente)</strong>. O anonimato é garantido pelo Art. 5º da CF/88.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Actions */}
        <div className="mt-8 flex flex-col md:row items-center justify-between gap-4 pt-8 border-t border-gray-100">
           <div className="flex items-center gap-2 text-gray-400">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-[9px] font-bold uppercase tracking-widest">Tempo estimado: 3 min</span>
           </div>
           
           <div className="flex items-center gap-3 w-full md:w-auto">
             {step > 1 && (
               <button 
                 onClick={prevStep}
                 className="flex-1 md:flex-none px-6 py-3 rounded-lg font-bold text-navy hover:bg-gray-100 transition-colors text-xs"
               >
                 Voltar
               </button>
             )}
             <button 
                onClick={step === 4 ? handleSubmit : nextStep}
                disabled={isPending}
                className={`flex-1 md:flex-none px-8 py-3 rounded-lg font-black flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 text-xs ${
                  isPending 
                    ? 'bg-green-500 text-white shadow-green-200' 
                    : 'bg-royal text-navy hover:bg-navy hover:text-white shadow-royal/20'
                }`}
              >
                {step === 4 ? (
                  isPending ? (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      ENVIANDO...
                    </motion.div>
                  ) : "ENVIAR DENÚNCIA"
                ) : "PRÓXIMO"}
                {!isPending && <ChevronRight className="w-4 h-4" />}
              </button>
           </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Ambiente criptografado 256-bit SSL</p>
      </div>
    </div>
  );
}
