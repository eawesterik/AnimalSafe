import { Megaphone } from 'lucide-react';
import { motion } from 'motion/react';

interface FloatingReportButtonProps {
  onClick: () => void;
  isVisible: boolean;
}

export function FloatingReportButton({ onClick, isVisible }: FloatingReportButtonProps) {
  if (!isVisible) return null;

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0, opacity: 0, y: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-16 right-5 z-50 bg-royal text-white p-3 md:p-4 rounded-xl md:rounded-2xl shadow-2xl shadow-royal/40 flex items-center gap-2 active:bg-navy transition-colors md:bottom-10"
    >
      <div className="bg-white/20 p-1 rounded-lg">
        <Megaphone className="w-4 h-4 " />
      </div>
      <span className="font-black text-[10px] uppercase tracking-widest pr-1">Denunciar</span>
    </motion.button>
  );
}
