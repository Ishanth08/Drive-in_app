import React, { useState, useEffect } from 'react';
import { 
  X, 
  Car, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Radio, 
  ShoppingBag, 
  Sparkles, 
  QrCode, 
  ArrowRight,
  RefreshCw,
  PhoneCall
} from 'lucide-react';
import { Order, OrderStage } from '../types';

interface OrderProgressProps {
  darkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onViewReceipt: (order: Order) => void;
}

const STAGES: { id: OrderStage; label: string; sub: string; icon: React.ReactNode; posPercent: number }[] = [
  {
    id: 'placed',
    label: '1. Speaker Box',
    sub: 'Order Confirmed',
    icon: <Radio className="w-5 h-5" />,
    posPercent: 12,
  },
  {
    id: 'kitchen',
    label: '2. Kitchen Grill',
    sub: 'Flame & Assembly',
    icon: <Flame className="w-5 h-5" />,
    posPercent: 38,
  },
  {
    id: 'window1',
    label: '3. Window 1',
    sub: 'Scan & Pay',
    icon: <QrCode className="w-5 h-5" />,
    posPercent: 65,
  },
  {
    id: 'window2',
    label: '4. Window 2',
    sub: 'Hot Bag Pickup!',
    icon: <ShoppingBag className="w-5 h-5" />,
    posPercent: 90,
  },
];

export const OrderProgress: React.FC<OrderProgressProps> = ({
  darkMode,
  isOpen,
  onClose,
  order,
  onViewReceipt,
}) => {
  if (!isOpen || !order) return null;

  const [currentStage, setCurrentStage] = useState<OrderStage>(order.status || 'placed');
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);

  // Auto advance stages for demo simulation
  useEffect(() => {
    if (!autoAdvance) return;

    const timer1 = setTimeout(() => setCurrentStage('kitchen'), 4000);
    const timer2 = setTimeout(() => setCurrentStage('window1'), 9000);
    const timer3 = setTimeout(() => setCurrentStage('window2'), 14000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [autoAdvance]);

  const getCurrentIndex = () => {
    return STAGES.findIndex((s) => s.id === currentStage);
  };

  const currentIndex = getCurrentIndex();

  const handleNextStage = () => {
    setAutoAdvance(false);
    if (currentIndex < STAGES.length - 1) {
      setCurrentStage(STAGES[currentIndex + 1].id);
    } else {
      setCurrentStage('placed');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        className={`relative w-full max-w-2xl rounded-2xl shadow-2xl border overflow-hidden my-auto ${
          darkMode ? 'bg-[#0F0F10] border-[#27272A] text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Top Header */}
        <div className="p-6 bg-[#18181B] border-b border-[#27272A] text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded bg-[#27272A] text-[#FACC15] font-mono text-xs font-black uppercase tracking-wider border border-[#3F3F46]">
                Live Drive-Thru Tracking
              </span>
              <span className="text-xs font-bold text-[#A1A1AA]">
                Created {order.createdAt}
              </span>
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight">Order #{order.orderId}</h2>
            <p className="text-xs text-[#A1A1AA] font-medium">
              {order.lane.name} • Vehicle: {order.vehicle.color} {order.vehicle.makeModel}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Estimated Readiness Banner */}
          <div className={`p-4 rounded-xl border flex items-center justify-between ${
            currentStage === 'window2'
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
              : 'bg-[#18181B] border-[#FACC15] text-[#FACC15]'
          }`}>
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-lg ${
                currentStage === 'window2' ? 'bg-emerald-500 text-zinc-950' : 'bg-[#FACC15] text-[#0F0F10]'
              }`}>
                {currentStage === 'window2' ? <ShoppingBag className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-black uppercase tracking-tight text-sm sm:text-base text-white">
                  {currentStage === 'placed' && 'Order Received • Moving to Grill'}
                  {currentStage === 'kitchen' && 'Kitchen Active • Fresh Angus on Flame'}
                  {currentStage === 'window1' && 'Approaching Window 1 • Scan Order QR'}
                  {currentStage === 'window2' && 'FOOD IS READY! Collect at Window 2'}
                </h3>
                <p className="text-xs text-[#A1A1AA]">
                  {currentStage === 'window2' ? 'Enjoy your meal!' : `Estimated prep time: ~${order.estimatedPrepMinutes} minutes`}
                </p>
              </div>
            </div>

            <button
              onClick={handleNextStage}
              className="px-3 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-[#FACC15] text-xs font-black uppercase tracking-wider flex items-center gap-1 border border-[#3F3F46] transition-all shrink-0"
              title="Simulate Next Drive-Thru Stage"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Simulate Advance</span>
            </button>
          </div>

          {/* Interactive Drive-Thru Lane Graphic with Moving Car */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#FACC15]">
              <span>Drive-Thru Lane Visualizer</span>
              <span className="text-[#A1A1AA] font-mono">Stage {currentIndex + 1} of 4</span>
            </div>

            {/* Lane Track Container */}
            <div className="relative pt-10 pb-6">
              {/* Lane Asphalt Road Background */}
              <div className="h-6 w-full rounded-full bg-[#18181B] border border-[#27272A] relative overflow-hidden">
                {/* Yellow Dashed Center Line */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-0.5 border-b-2 border-dashed border-[#FACC15]" />
              </div>

              {/* Animated Vehicle Icon moving along position */}
              <div 
                className="absolute top-1 transition-all duration-700 ease-out z-20 -ml-5"
                style={{ left: `${STAGES[currentIndex].posPercent}%` }}
              >
                <div className="p-2 rounded-lg bg-[#FACC15] text-[#0F0F10] shadow-lg animate-bounce">
                  <Car className="w-5 h-5 stroke-[2.5]" />
                </div>
              </div>

              {/* Stations along the route */}
              <div className="grid grid-cols-4 gap-2 mt-6">
                {STAGES.map((stg, idx) => {
                  const isDone = idx < currentIndex;
                  const isCurrent = idx === currentIndex;

                  return (
                    <div
                      key={stg.id}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        isCurrent
                          ? 'bg-[#18181B] border-[#FACC15] text-[#FACC15] ring-1 ring-[#FACC15]'
                          : isDone
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          : darkMode
                          ? 'bg-[#18181B] border-[#27272A] text-[#A1A1AA]'
                          : 'bg-zinc-100 border-zinc-200 text-zinc-400'
                      }`}
                    >
                      <div className="flex justify-center mb-1">
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        ) : (
                          stg.icon
                        )}
                      </div>
                      <span className="text-xs font-black block text-white uppercase tracking-tight">{stg.label}</span>
                      <span className="text-[10px] opacity-80 block truncate font-medium">{stg.sub}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* QR Code / Order Scanner */}
          <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            darkMode ? 'bg-[#18181B] border-[#27272A]' : 'bg-zinc-50 border-zinc-200'
          }`}>
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-[#FACC15] block">
                Drive-Thru Window Scanner Code
              </span>
              <p className="text-xs text-[#A1A1AA]">
                Hold this digital barcode to the camera scanner at Window 1 or 2.
              </p>
            </div>

            <div className="p-3 bg-white rounded-lg shadow-md flex items-center gap-3 shrink-0">
              <QrCode className="w-10 h-10 text-zinc-900" />
              <div className="font-mono text-zinc-950 text-xs font-black tracking-widest text-right">
                <div>{order.orderId}</div>
                <div className="text-[9px] text-zinc-500">EXPRESS SCAN</div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={() => onViewReceipt(order)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 border border-[#3F3F46] transition-colors"
            >
              <span>View Digital Receipt</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F0F10] font-black text-xs uppercase tracking-tighter shadow-md transition-all"
            >
              Back to Drive-Thru Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
