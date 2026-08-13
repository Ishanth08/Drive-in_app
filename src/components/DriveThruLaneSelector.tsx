import React, { useState } from 'react';
import { X, Car, Clock, MapPin, Check, ShieldCheck, Camera, Sparkles } from 'lucide-react';
import { DriveThruLane, VehicleInfo } from '../types';
import { DRIVE_THRU_LANES, PICKUP_SLOTS, DEFAULT_VEHICLE_COLORS, DEFAULT_VEHICLE_TYPES } from '../data/menuData';

interface DriveThruLaneSelectorProps {
  darkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
  selectedLane: DriveThruLane;
  onSelectLane: (lane: DriveThruLane) => void;
  selectedSlot: string;
  onSelectSlot: (slot: string) => void;
  vehicle: VehicleInfo;
  onUpdateVehicle: (vehicle: VehicleInfo) => void;
}

export const DriveThruLaneSelector: React.FC<DriveThruLaneSelectorProps> = ({
  darkMode,
  isOpen,
  onClose,
  selectedLane,
  onSelectLane,
  selectedSlot,
  onSelectSlot,
  vehicle,
  onUpdateVehicle,
}) => {
  if (!isOpen) return null;

  const [localColor, setLocalColor] = useState(vehicle.color);
  const [localMakeModel, setLocalMakeModel] = useState(vehicle.makeModel);
  const [localPlate, setLocalPlate] = useState(vehicle.plateNumber);

  const handleSave = () => {
    onUpdateVehicle({
      color: localColor,
      makeModel: localMakeModel,
      plateNumber: localPlate,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div 
        className={`relative w-full max-w-xl rounded-3xl shadow-2xl border overflow-hidden my-auto ${
          darkMode ? 'bg-zinc-950 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Header */}
        <div className={`p-5 border-b flex items-center justify-between ${
          darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-amber-50 border-amber-100 text-amber-900'
        }`}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500 text-white shadow-md">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg">Drive-Thru Lane & Vehicle Setup</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Custom lane routing & AI License camera check-in
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-zinc-800/20 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Section 1: Choose Drive-Thru Lane */}
          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-amber-500 mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              1. Select Drive-Through Arrival Lane
            </label>

            <div className="space-y-2.5">
              {DRIVE_THRU_LANES.map((lane) => {
                const isSelected = selectedLane.id === lane.id;
                return (
                  <div
                    key={lane.id}
                    onClick={() => onSelectLane(lane)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500/80 ring-2 ring-amber-500/30'
                        : darkMode
                        ? 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                        : 'bg-zinc-50 border-zinc-200 hover:bg-amber-50/50'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm">{lane.name}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {lane.badge}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400">{lane.description}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-amber-500 block">
                        ~{lane.estimatedWaitMinutes}m wait
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-500 text-zinc-950 mt-1">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Arrival Pickup Time Slot */}
          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-amber-500 mb-3 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              2. Arrival Time Slot
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PICKUP_SLOTS.map((slot) => {
                const isSelected = selectedSlot === slot.time;
                return (
                  <button
                    key={slot.time}
                    onClick={() => onSelectSlot(slot.time)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-white border-amber-500 shadow-md'
                        : darkMode
                        ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-700'
                    }`}
                  >
                    <span className="text-xs font-black block">{slot.time}</span>
                    <span className="text-[10px] opacity-80">{slot.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Car & License Recognition */}
          <div className={`p-4 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
          }`}>
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-500 uppercase tracking-wider">
              <Camera className="w-4 h-4" />
              3. Vehicle Recognition Details
            </div>

            <p className="text-xs text-zinc-400">
              Our drive-thru sensors identify your car at the speaker box to confirm your pre-order automatically.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Color Select */}
              <div>
                <label className="text-xs font-bold text-zinc-400 mb-1 block">Vehicle Color</label>
                <select
                  value={localColor}
                  onChange={(e) => setLocalColor(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-xs font-semibold outline-none border ${
                    darkMode
                      ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
                      : 'bg-white border-zinc-200 text-zinc-900'
                  }`}
                >
                  {DEFAULT_VEHICLE_COLORS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Make & Model */}
              <div>
                <label className="text-xs font-bold text-zinc-400 mb-1 block">Vehicle Model / Type</label>
                <select
                  value={localMakeModel}
                  onChange={(e) => setLocalMakeModel(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-xs font-semibold outline-none border ${
                    darkMode
                      ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
                      : 'bg-white border-zinc-200 text-zinc-900'
                  }`}
                >
                  {DEFAULT_VEHICLE_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* License Plate */}
            <div>
              <label className="text-xs font-bold text-zinc-400 mb-1 block">
                License Plate Number (Optional for Express Camera Scan)
              </label>
              <input
                type="text"
                value={localPlate}
                onChange={(e) => setLocalPlate(e.target.value.toUpperCase())}
                placeholder="e.g. 7XYZ987 or ABC-1234"
                className={`w-full p-2.5 rounded-xl text-xs font-mono font-bold uppercase border outline-none ${
                  darkMode
                    ? 'bg-zinc-950 border-zinc-800 focus:border-amber-500 text-zinc-100'
                    : 'bg-white border-zinc-200 focus:border-amber-500 text-zinc-900'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t flex justify-end gap-3 ${
          darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
        }`}>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-400 hover:text-zinc-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black text-xs uppercase tracking-wider shadow-md transition-all"
          >
            Confirm Lane & Vehicle
          </button>
        </div>
      </div>
    </div>
  );
};
