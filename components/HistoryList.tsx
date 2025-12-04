import React from 'react';
import { GeneratedImage } from '../types';
import { Clock, Trash2 } from 'lucide-react';

interface HistoryListProps {
  history: GeneratedImage[];
  onSelect: (image: GeneratedImage) => void;
  onClear: () => void;
  selectedId?: string;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect, onClear, selectedId }) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full lg:w-80 lg:border-l border-slate-800 bg-slate-900/50 p-4 lg:h-[calc(100vh-64px)] overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-300 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          History
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 px-2 py-1 rounded hover:bg-red-400/10 transition-colors"
        >
          <Trash2 className="w-3 h-3" />
          Clear
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
        {history.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelect(item)}
            className={`group relative cursor-pointer rounded-xl overflow-hidden border transition-all ${
              selectedId === item.id 
                ? 'border-indigo-500 ring-2 ring-indigo-500/20' 
                : 'border-slate-800 hover:border-slate-600'
            }`}
          >
            <div className="aspect-square bg-slate-800">
               <img 
                 src={`data:image/png;base64,${item.base64}`} 
                 alt="thumbnail" 
                 className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                 loading="lazy"
               />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 backdrop-blur-[2px]">
                <p className="text-[10px] text-slate-300 line-clamp-2 leading-tight">
                    {item.prompt}
                </p>
                <p className="text-[9px] text-slate-500 mt-1">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};