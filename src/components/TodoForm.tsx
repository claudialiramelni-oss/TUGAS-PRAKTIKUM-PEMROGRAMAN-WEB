import { useState } from 'react';
import { Plus } from 'lucide-react';

interface TodoFormProps {
  onAdd: (text: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setIsSubmitting(true);
    
    // Simulate a brief loading state for the professional feel
    setTimeout(() => {
      onAdd(trimmed);
      setText('');
      setIsSubmitting(false);
    }, 150);
  };

  return (
    <form onSubmit={handleSubmit} className="relative mb-8 group">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Apa yang perlu dilakukan?"
        className="w-full bg-white/50 border border-transparent focus:border-[#007AFF]/30 focus:bg-white px-6 py-5 rounded-3xl text-lg font-light text-[#1D1D1F] outline-none transition-all duration-300 shadow-sm focus:shadow-md placeholder:text-[#86868B]/60 pr-16"
      />
      <button
        type="submit"
        disabled={!text.trim() || isSubmitting}
        className={`absolute right-3 top-3 bottom-3 aspect-square bg-[#007AFF] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 transition-transform duration-200 ${
          !text.trim() || isSubmitting
            ? 'opacity-50 cursor-not-allowed scale-95'
            : 'hover:scale-[1.05] active:scale-95'
        }`}
      >
        <Plus className={`w-6 h-6 ${isSubmitting ? 'animate-spin' : ''}`} strokeWidth={2.5} />
      </button>
    </form>
  );
}
