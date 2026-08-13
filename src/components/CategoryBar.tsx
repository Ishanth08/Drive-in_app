import React from 'react';
import { 
  Utensils, 
  Sparkles, 
  Flame, 
  Drumstick, 
  Popcorn, 
  Coffee, 
  IceCream, 
  Smile, 
  Sun 
} from 'lucide-react';
import { CATEGORIES } from '../data/menuData';
import { CategoryId } from '../types';

interface CategoryBarProps {
  darkMode: boolean;
  selectedCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  categoryCounts: Record<CategoryId, number>;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Utensils,
  Sparkles,
  Flame,
  Drumstick,
  Popcorn,
  Coffee,
  IceCream,
  Smile,
  Sun,
};

export const CategoryBar: React.FC<CategoryBarProps> = ({
  darkMode,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}) => {
  return (
    <div className="my-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
        {CATEGORIES.map((cat) => {
          const IconComponent = ICON_MAP[cat.iconName] || Utensils;
          const isSelected = selectedCategory === cat.id;
          const count = categoryCounts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl whitespace-nowrap text-xs sm:text-sm font-bold transition-all transform active:scale-95 border ${
                isSelected
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-amber-500 shadow-md shadow-orange-500/20 scale-[1.02]'
                  : darkMode
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white'
                  : 'bg-white border-zinc-200 text-zinc-700 hover:bg-amber-50 hover:border-amber-300 shadow-2xs'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-amber-500'}`} />
              <span>{cat.name}</span>
              <span
                className={`ml-1 px-1.8 py-0.2 rounded-full text-[10px] font-extrabold ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : darkMode
                    ? 'bg-zinc-800 text-zinc-400'
                    : 'bg-zinc-100 text-zinc-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
