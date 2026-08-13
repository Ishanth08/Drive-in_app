import React from 'react';
import { Car, Zap, ShieldCheck, Clock, ArrowRight, Tag, Sparkles } from 'lucide-react';
import { DriveThruLane } from '../types';

interface DriveThruBannerProps {
  darkMode: boolean;
  selectedLane: DriveThruLane;
  selectedSlot: string;
  vehicleSummary: string;
  onOpenLaneModal: () => void;
  onApplyPromo: (code: string) => void;
}

export const DriveThruBanner: React.FC<DriveThruBannerProps> = ({
  darkMode,
  selectedLane,
  selectedSlot,
  vehicleSummary,
  onOpenLaneModal,
  onApplyPromo,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 via-amber-950 to-orange-950 text-white p-6 sm:p-8 shadow-xl border border-amber-500/20 my-6">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-12 w-48 h-48 bg-orange-600/15 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left Column: Heading & Value Proposition */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              Express Drive-Thru Lane Active
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              Avg Prep: {selectedLane.estimatedWaitMinutes} Mins
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
            Order Ahead. Drive In. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Skip the Speaker Line.
            </span>
          </h1>

          <p className="text-zinc-300 text-sm leading-relaxed">
            Your vehicle is matched via <strong className="text-amber-400 font-semibold">{vehicleSummary || 'Vehicle License & Color ID'}</strong>. 
            When you enter <span className="text-amber-300 font-bold">{selectedLane.name}</span>, your order automatically syncs to the pickup window.
          </p>

          {/* Quick Code Offer */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-zinc-400">Exclusive Deal:</span>
            <button
              onClick={() => onApplyPromo('EXPRESS2')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-mono font-bold border border-amber-400/30 transition-all hover:scale-105 active:scale-95"
            >
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              EXPRESS2 ($2 OFF)
            </button>
            <button
              onClick={() => onApplyPromo('DRIVETHRU10')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-orange-300 text-xs font-mono font-bold border border-orange-400/30 transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              DRIVETHRU10 (10% OFF)
            </button>
          </div>
        </div>

        {/* Right Column: Lane Selector Card */}
        <div className="w-full lg:w-auto bg-black/40 backdrop-blur-md border border-amber-500/30 rounded-2xl p-5 space-y-4 min-w-[300px]">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <Car className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-wider font-bold text-zinc-400">
                Selected Lane
              </span>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-800">
              {selectedLane.status}
            </span>
          </div>

          <div>
            <h3 className="font-extrabold text-lg text-white">{selectedLane.name}</h3>
            <p className="text-xs text-zinc-400 mt-1">{selectedLane.description}</p>
          </div>

          <div className="flex items-center justify-between bg-zinc-900/80 p-3 rounded-xl border border-zinc-800 text-xs">
            <span className="text-zinc-400">Arrival ETA Slot:</span>
            <span className="font-bold text-amber-300">{selectedSlot}</span>
          </div>

          <button
            onClick={onOpenLaneModal}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <span>Change Lane or Car Info</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
