import { AlertTriangle, Phone } from 'lucide-react';

export function EmergencyBar() {
  return (
    <div className="bg-white border-y border-black/[0.03] py-1.5">
      <div className="max-w-7xl mx-auto px-6 flex flex-row items-center justify-center gap-3">
        <div className="flex items-center gap-1 text-red-500 font-bold text-[9px] md:text-xs uppercase tracking-tight">
          <AlertTriangle className="w-3 h-3" />
          <span>Emergência?</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-black font-black text-[10px] md:text-sm">
            <Phone className="w-2.5 h-2.5 text-red-500" />
            <span>190</span>
          </div>
          <div className="flex items-center gap-1 text-black font-black text-[10px] md:text-sm">
            <Phone className="w-2.5 h-2.5 text-red-500" />
            <span>181</span>
          </div>
        </div>
      </div>
    </div>
  );
}
