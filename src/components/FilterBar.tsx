import React from 'react';
import { SlidersHorizontal, Flame, Sparkles, Leaf, Zap, ArrowUpDown } from 'lucide-react';

export type SortOption = 'featured' | 'price_asc' | 'price_desc' | 'calories_asc' | 'prep_fastest';
export type DietaryFilter = 'all' | 'popular' | 'spicy' | 'vegetarian' | 'combos' | 'new';

interface FilterBarProps {
  darkMode: boolean;
  dietaryFilter: DietaryFilter;
  onSelectDietaryFilter: (filter: DietaryFilter) => void;
  sortOption: SortOption;
  onSelectSortOption: (sort: SortOption) => void;
  resultCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  darkMode,
  dietaryFilter,
  onSelectDietaryFilter,
  sortOption,
  onSelectSortOption,
  resultCount,
}) => {
  const filters: { id: DietaryFilter; label: string; icon?: React.ReactNode }[] = [
    { id: 'all', label: 'All Items' },
    { id: 'popular', label: 'Best Sellers', icon: <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> },
    { id: 'combos', label: 'Value Combos', icon: <Zap className="w-3.5 h-3.5 text-orange-500" /> },
    { id: 'spicy', label: 'Spicy Fire', icon: <span className="text-xs">🌶️</span> },
    { id: 'vegetarian', label: 'Vegetarian', icon: <Leaf className="w-3.5 h-3.5 text-emerald-500" /> },
    { id: 'new', label: 'New Arrivals', icon: <Sparkles className="w-3.5 h-3.5 text-purple-400" /> },
  ];

  return (
    <div className={`p-4 rounded-2xl mb-6 border transition-colors ${
      darkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-xs'
    }`}>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-bold text-zinc-400 mr-1 flex items-center gap-1 uppercase tracking-wider">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter:
          </span>
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => onSelectDietaryFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                dietaryFilter === f.id
                  ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                  : darkMode
                  ? 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60 hover:bg-zinc-800'
                  : 'bg-zinc-100 text-zinc-700 border-zinc-200 hover:bg-zinc-200'
              }`}
            >
              {f.icon}
              <span>{f.label}</span>
            </button>
          ))}
        </div>

        {/* Sort & Result Count */}
        <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4 pt-2 md:pt-0 border-t md:border-t-0 border-zinc-800/20">
          <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Showing <strong className="text-amber-500 font-bold">{resultCount}</strong> items
          </span>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={sortOption}
              onChange={(e) => onSelectSortOption(e.target.value as SortOption)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold outline-none border transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-zinc-800 text-zinc-200 border-zinc-700 focus:border-amber-500'
                  : 'bg-zinc-100 text-zinc-800 border-zinc-200 focus:border-amber-500'
              }`}
            >
              <option value="featured">Featured Order</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="calories_asc">Lowest Calories</option>
              <option value="prep_fastest">Fastest Prep Time</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
