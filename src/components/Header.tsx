import { Check } from 'lucide-react';

export default function Header() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex flex-col">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-[#007AFF] rounded-full flex items-center justify-center shadow-lg shadow-blue-200">
            <Check className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F]">My Tasks</h1>
        </div>
        <p className="text-[#86868B] text-sm font-medium ml-11">Tetap fokus dan produktif.</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 bg-white/50 border border-white/60 rounded-full text-xs font-semibold text-[#007AFF] uppercase tracking-wider">Mode Fokus</span>
      </div>
    </div>
  );
}
