import { FilterType } from '../App';

interface FooterProps {
  remainingCount: number;
  completedCount: number;
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

export default function Footer({ remainingCount, completedCount, filter, setFilter }: FooterProps) {
  return (
    <div className="mt-8 pt-6 border-t border-[#D2D2D7]/30 flex items-center justify-between">
      <div className="flex gap-6">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider mb-1">Tersisa</span>
          <span className="text-xl font-bold text-[#1D1D1F]">{remainingCount} Tugas</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider mb-1">Selesai</span>
          <span className="text-xl font-bold text-[#34C759]">{completedCount}</span>
        </div>
      </div>
      <div className="flex gap-1 hidden sm:flex">
        <button 
          onClick={() => setFilter('all')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors ${
            filter === 'all' 
              ? 'bg-[#F5F5F7] text-[#1D1D1F] border border-[#D2D2D7]' 
              : 'text-[#86868B] border border-transparent hover:bg-white/50'
          }`}
        >
          Semua
        </button>
        <button 
          onClick={() => setFilter('active')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors ${
            filter === 'active' 
              ? 'bg-[#F5F5F7] text-[#1D1D1F] border border-[#D2D2D7]' 
              : 'text-[#86868B] border border-transparent hover:bg-white/50'
          }`}
        >
          Aktif
        </button>
        <button 
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors ${
            filter === 'completed' 
              ? 'bg-[#F5F5F7] text-[#1D1D1F] border border-[#D2D2D7]' 
              : 'text-[#86868B] border border-transparent hover:bg-white/50'
          }`}
        >
          Selesai
        </button>
      </div>
    </div>
  );
}
