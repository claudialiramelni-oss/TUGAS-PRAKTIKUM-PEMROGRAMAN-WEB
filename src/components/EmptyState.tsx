import { CheckCircle2 } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center h-full">
      <div className="w-20 h-20 bg-white/40 rounded-full flex items-center justify-center mb-4 shadow-sm border border-white/50">
        <CheckCircle2 className="w-10 h-10 text-[#007AFF]/50" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-[#1D1D1F] mb-1">Belum Ada Tugas</h3>
      <p className="text-[#86868B] text-sm">Mulai dengan menambahkan tugas pertama Anda.</p>
    </div>
  );
}
