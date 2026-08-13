import React from 'react';
import { Car, Clock, MapPin, Phone, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onOpenLaneModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, onOpenLaneModal }) => {
  return (
    <footer className={`mt-12 border-t transition-colors ${
      darkMode ? 'bg-[#18181B] border-[#27272A] text-zinc-400' : 'bg-zinc-900 border-zinc-800 text-zinc-300'
    }`}>
      {/* Upper Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6 pb-6 border-b border-[#27272A]">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[#FACC15] text-[#0F0F10] shadow-md">
                <Car className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-xl font-black uppercase text-white tracking-tighter">
                DriveX<span className="text-[#FACC15]">.</span>
              </span>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed font-medium">
              Ultra-fast drive-through ordering interface with real-time lane tracking, AI camera recognition, and customizable flame-grilled meals.
            </p>
          </div>

          {/* Drive-Thru Hours & Location */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FACC15]">Drive-Thru Hours</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-2 text-white font-bold">
                <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>24/7 Express Lanes Open</span>
              </div>
              <p className="text-[#A1A1AA] text-[11px]">Lane 1 (Digital Mobile Pickup)</p>
              <p className="text-[#A1A1AA] text-[11px]">Lane 2 (Classic Drive-Thru)</p>
            </div>
          </div>

          {/* Quick Setup */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FACC15]">Express Arrival</h4>
            <div className="space-y-2 text-xs">
              <button
                onClick={onOpenLaneModal}
                className="text-[#FACC15] hover:underline font-bold flex items-center gap-1 uppercase tracking-wider"
              >
                <MapPin className="w-3.5 h-3.5" />
                Configure Vehicle & Pickup Lane
              </button>
              <p className="text-[#A1A1AA] text-[11px]">
                Camera scanner active for automatic license plate pre-order matching.
              </p>
            </div>
          </div>

          {/* Contact & Support */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FACC15]">Customer Care</h4>
            <div className="space-y-1 text-xs text-[#A1A1AA]">
              <div className="flex items-center gap-2 text-white font-bold">
                <Phone className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>1-800-DRIVEX-GRILL</span>
              </div>
              <p className="text-[11px]">100 Express Parkway, Metro Center</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} DriveX Express Grill. High Density Edition.</p>
          <div className="flex items-center gap-1 text-[11px] font-bold">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>for Drive-Through Speed</span>
          </div>
        </div>
      </div>

      {/* Marquee Ticker Footer Bar (High Density Theme) */}
      <div className="h-11 bg-[#FACC15] flex items-center px-4 sm:px-8 gap-6 overflow-hidden shrink-0 border-t border-[#EAB308]">
        <div className="flex items-center gap-2 text-[#0F0F10] font-black text-xs uppercase whitespace-nowrap animate-pulse shrink-0">
          <span>Flash Deal</span>
          <span className="px-2 py-0.5 bg-[#0F0F10] text-[#FACC15] rounded text-[10px]">Ends in 05:22</span>
        </div>
        <div className="flex-1 flex gap-8 items-center text-[#0F0F10] text-[11px] font-black uppercase tracking-wider overflow-x-auto no-scrollbar whitespace-nowrap">
          <span>• Buy one Apex Burger get a Free Soda</span>
          <span>• Use code DRIVE20 for 20% off breakfast</span>
          <span>• Join SizzleRewards for weekly freebies</span>
          <span>• Express Lane 01 Wait: &lt;3 Mins</span>
        </div>
      </div>
    </footer>
  );
};
