import React from 'react';
import { 
  Car, 
  Search, 
  ShoppingBag, 
  Sun, 
  Moon, 
  Clock, 
  Sparkles, 
  MapPin, 
  CheckCircle2,
  X
} from 'lucide-react';
import { DriveThruLane } from '../types';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  selectedLane: DriveThruLane;
  onOpenLaneModal: () => void;
  selectedPickupSlot: string;
  activeOrderCount: number;
  onOpenOrderTracker: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  searchQuery,
  onSearchChange,
  cartCount,
  cartTotal,
  onOpenCart,
  selectedLane,
  onOpenLaneModal,
  selectedPickupSlot,
  activeOrderCount,
  onOpenOrderTracker,
}) => {
  return (
    <header className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
      darkMode 
        ? 'bg-zinc-950/90 border-zinc-800 text-zinc-100 backdrop-blur-md' 
        : 'bg-white/90 border-amber-200/60 text-zinc-900 backdrop-blur-md shadow-xs'
    }`}>
      {/* Top Ticker / Status Bar */}
      <div className={`px-4 py-1.5 text-xs font-medium flex items-center justify-between border-b ${
        darkMode ? 'bg-amber-500/10 border-amber-500/20 text-amber-300' : 'bg-amber-50 border-amber-100 text-amber-900'
      }`}>
        <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">Drive-Thru Open Now</span>
            <span className="hidden sm:inline text-zinc-400">•</span>
            <span className="hidden sm:inline">Camera Auto-License Plate & Car Recognition Active</span>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenLaneModal}
              className="flex items-center gap-1.5 hover:underline text-amber-700 dark:text-amber-400 font-medium"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{selectedLane.name} ({selectedLane.estimatedWaitMinutes}m wait)</span>
            </button>
            <span className="text-zinc-300 dark:text-zinc-700">|</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>ETA: {selectedPickupSlot}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="p-2.5 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 text-white shadow-md shadow-orange-500/20 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200">
              <Car className="w-6 h-6 stroke-[2.5]" />
            </div>
            <span className="absolute -bottom-1 -right-1 bg-red-600 text-white text-[9px] font-black px-1.2 py-0.2 rounded-full uppercase tracking-widest border border-white dark:border-zinc-950">
              3D
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 bg-clip-text text-transparent">
                DriveX
              </span>
              <span className="text-xs font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300/40">
                Express Grill
              </span>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium hidden sm:block">
              Rapid Order • Express Lane Pickup
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden md:block relative">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search burgers, combos, waffle fries, oreo shakes..."
              className={`w-full pl-10 pr-9 py-2 rounded-xl text-sm transition-all outline-none border ${
                darkMode
                  ? 'bg-zinc-900 border-zinc-800 focus:border-amber-500 text-zinc-100 placeholder-zinc-500'
                  : 'bg-zinc-50 border-zinc-200 focus:border-amber-500 text-zinc-900 placeholder-zinc-400 shadow-inner'
              }`}
            />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Active Orders Quick Button */}
          {activeOrderCount > 0 && (
            <button
              onClick={onOpenOrderTracker}
              className="relative px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-semibold flex items-center gap-2 shadow-md hover:brightness-110 transition-all animate-pulse"
            >
              <Car className="w-4 h-4" />
              <span className="hidden sm:inline">Track Active Order</span>
              <span className="bg-white text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {activeOrderCount}
              </span>
            </button>
          )}

          {/* Lane Selector Button */}
          <button
            onClick={onOpenLaneModal}
            className={`hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
              darkMode
                ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-200'
                : 'bg-zinc-100 border-zinc-200 hover:bg-zinc-200 text-zinc-800'
            }`}
          >
            <Car className="w-4 h-4 text-amber-500" />
            <span>{selectedLane.badge}</span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            title={darkMode ? "Switch to Daylight Mode" : "Switch to Night Drive Mode"}
            className={`p-2.5 rounded-xl border transition-colors ${
              darkMode
                ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-amber-400'
                : 'bg-zinc-100 border-zinc-200 hover:bg-zinc-200 text-zinc-700'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-md hover:shadow-orange-500/25 transition-all transform active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-orange-500">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Drive-Thru Bag</span>
            <span className="bg-orange-700/50 px-2 py-0.5 rounded-lg text-xs font-extrabold">
              ${cartTotal.toFixed(2)}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Input Row */}
      <div className="px-4 pb-3 md:hidden">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search items in menu..."
            className={`w-full pl-9 pr-8 py-2 rounded-xl text-xs outline-none border ${
              darkMode
                ? 'bg-zinc-900 border-zinc-800 text-zinc-100 placeholder-zinc-500'
                : 'bg-zinc-100 border-zinc-200 text-zinc-900 placeholder-zinc-400'
            }`}
          />
          {searchQuery && (
            <button 
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
