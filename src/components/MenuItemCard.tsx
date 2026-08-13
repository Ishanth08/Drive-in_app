import React from 'react';
import { Flame, Clock, Plus, Sliders, Sparkles, Leaf, Zap, ShieldCheck } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuItemCardProps {
  darkMode: boolean;
  item: MenuItem;
  onQuickAdd: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  darkMode,
  item,
  onQuickAdd,
  onCustomize,
}) => {
  return (
    <div className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between hover:shadow-xl ${
      darkMode 
        ? 'bg-zinc-900/80 border-zinc-800 hover:border-amber-500/50 hover:shadow-amber-500/5' 
        : 'bg-white border-zinc-200/80 hover:border-amber-400 hover:shadow-orange-500/10'
    }`}>
      {/* Top Image Section with Badges */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-zinc-800">
        <img
          src={item.image}
          alt={item.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            {item.isPopular && (
              <span className="px-2.5 py-1 rounded-full bg-red-600/90 text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1 backdrop-blur-xs">
                <Flame className="w-3 h-3 fill-white" />
                Popular
              </span>
            )}
            {item.isSpicy && (
              <span className="px-2.5 py-1 rounded-full bg-orange-600/90 text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1 backdrop-blur-xs">
                🌶️ Spicy
              </span>
            )}
            {item.isNew && (
              <span className="px-2.5 py-1 rounded-full bg-purple-600/90 text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1 backdrop-blur-xs">
                <Sparkles className="w-3 h-3" />
                New
              </span>
            )}
            {item.isVegetarian && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1 backdrop-blur-xs">
                <Leaf className="w-3 h-3" />
                Veg
              </span>
            )}
          </div>

          {/* Prep Time Tag */}
          <span className="px-2 py-0.8 rounded-lg bg-black/60 text-amber-300 text-[10px] font-bold flex items-center gap-1 backdrop-blur-md border border-white/10">
            <Clock className="w-3 h-3 text-amber-400" />
            {item.prepTimeMinutes}m
          </span>
        </div>

        {/* Bottom Image Info (Calories + Combo Tag) */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="bg-black/60 px-2 py-0.5 rounded-md text-[11px] font-medium backdrop-blur-xs text-zinc-300">
            {item.calories} kcal
          </span>

          {item.comboConfig && (
            <span className="bg-amber-500 text-zinc-950 font-extrabold px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider shadow-sm flex items-center gap-1">
              <Zap className="w-3 h-3 fill-zinc-950" />
              Combo Upgrade
            </span>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-extrabold text-base sm:text-lg leading-snug group-hover:text-amber-500 transition-colors ${
              darkMode ? 'text-zinc-100' : 'text-zinc-900'
            }`}>
              {item.name}
            </h3>
          </div>

          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-3 border-t border-zinc-200/60 dark:border-zinc-800/80 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-zinc-400 font-medium block">Price</span>
            <span className="text-lg sm:text-xl font-black text-amber-500">
              ${item.price.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Add Button */}
            <button
              onClick={() => onQuickAdd(item)}
              title="Quick Add to Bag"
              className={`p-2.5 rounded-xl border transition-all active:scale-90 ${
                darkMode
                  ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-amber-400'
                  : 'bg-zinc-100 border-zinc-200 hover:bg-amber-100 text-amber-700'
              }`}
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>

            {/* Customize & Add Button */}
            <button
              onClick={() => onCustomize(item)}
              className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md hover:shadow-orange-500/20 transition-all active:scale-95"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
