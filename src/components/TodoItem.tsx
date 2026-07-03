import { useState, useRef, useEffect } from 'react';
import { Todo } from '../types';
import { Check, Edit2, Trash2 } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <>
      {isEditing ? (
        <div className="flex items-center justify-between p-4 bg-white border border-[#007AFF]/30 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-6 h-6 border-2 border-[#007AFF] rounded-full flex-shrink-0"></div>
            <input
              ref={inputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              className="flex-1 bg-transparent text-[#1D1D1F] font-medium outline-none"
            />
          </div>
          <div className="flex gap-2 items-center flex-shrink-0 ml-4">
            <span className="text-[10px] text-[#86868B] font-bold uppercase tracking-widest mr-2 hidden sm:inline">Esc untuk batal</span>
            <button
              onMouseDown={(e) => { e.preventDefault(); handleSave(); }}
              className="px-3 py-1 bg-[#007AFF] text-white text-xs font-bold rounded-lg"
            >
              Simpan
            </button>
          </div>
        </div>
      ) : (
        <div className={`group flex items-center justify-between p-4 border rounded-2xl transition-all duration-200 ${
          todo.completed 
            ? 'bg-white/20 border-white/10' 
            : 'bg-white/40 hover:bg-white/80 border-white/20'
        }`}>
          <div className="flex items-center gap-4 flex-1 min-w-0 cursor-pointer" onClick={() => onToggle(todo.id)}>
            <div className="relative w-6 h-6 flex-shrink-0">
              {todo.completed ? (
                <>
                  <div className="absolute inset-0 bg-[#34C759] border-2 border-[#34C759] rounded-full"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <Check className="w-3.5 h-3.5" strokeWidth={4} />
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 border-2 border-[#D2D2D7] rounded-full transition-colors duration-200 group-hover:border-[#007AFF]/50"></div>
              )}
            </div>
            <span
              onDoubleClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
              className={`flex-1 truncate ${
                todo.completed 
                  ? 'text-[#86868B] font-light line-through decoration-1' 
                  : 'text-[#1D1D1F] font-medium'
              }`}
            >
              {todo.text}
            </span>
          </div>

          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-4 flex-shrink-0">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-[#86868B] hover:text-[#1D1D1F] hover:bg-white rounded-lg transition-all"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-[#FF3B30] hover:bg-[#FF3B30]/10 rounded-lg transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
