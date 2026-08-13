import React from 'react';
import { X, Printer, CheckCircle2, QrCode, Car, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { Order } from '../types';

interface ReceiptModalProps {
  darkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  darkMode,
  isOpen,
  onClose,
  order,
}) => {
  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div 
        className={`relative w-full max-w-md rounded-2xl shadow-2xl border overflow-hidden my-auto max-h-[90vh] flex flex-col ${
          darkMode ? 'bg-[#0F0F10] border-[#27272A] text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Header */}
        <div className="p-4 bg-[#FACC15] text-[#0F0F10] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 font-black text-base uppercase tracking-tight">
            <CheckCircle2 className="w-5 h-5" />
            <span>Digital Order Receipt</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-black/10 text-[#0F0F10] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Paper Receipt Container */}
        <div className="p-6 overflow-y-auto font-mono space-y-5 text-xs text-zinc-700 dark:text-zinc-300">
          {/* Restaurant Brand Header */}
          <div className="text-center space-y-1 pb-4 border-b border-dashed border-[#27272A]">
            <h2 className="font-sans font-black text-xl text-[#FACC15] uppercase tracking-tighter">DRIVEX EXPRESS GRILL</h2>
            <p className="text-[11px] text-[#A1A1AA]">100 Express Parkway • Drive-Thru Store #802</p>
            <p className="text-[10px] text-[#A1A1AA]">Date: {order.createdAt} • Order ID: #{order.orderId}</p>
          </div>

          {/* Lane & Vehicle Info */}
          <div className="space-y-1 p-3 rounded-lg bg-[#18181B] border border-[#27272A] font-sans">
            <div className="flex items-center justify-between font-black text-[#FACC15] uppercase">
              <span>{order.lane.name}</span>
              <span>ETA: {order.pickupSlot}</span>
            </div>
            <p className="text-xs text-[#A1A1AA]">
              Vehicle: {order.vehicle.color} {order.vehicle.makeModel} {order.vehicle.plateNumber ? `(${order.vehicle.plateNumber})` : ''}
            </p>
          </div>

          {/* Itemized Table */}
          <div className="space-y-3">
            <div className="font-black border-b border-[#27272A] pb-1 flex justify-between uppercase">
              <span>QTY / ITEM</span>
              <span>PRICE</span>
            </div>

            {order.items.map((cartItem) => (
              <div key={cartItem.cartItemId} className="space-y-0.5">
                <div className="flex justify-between font-bold text-zinc-900 dark:text-zinc-100">
                  <span>{cartItem.quantity}x {cartItem.item.name}</span>
                  <span>${cartItem.totalPrice.toFixed(2)}</span>
                </div>

                {cartItem.customization.isCombo && (
                  <p className="text-[10px] text-[#FACC15] pl-3 uppercase">
                    + Combo: {cartItem.customization.selectedComboSide} / {cartItem.customization.selectedComboDrink}
                  </p>
                )}

                {cartItem.customization.removedIngredients.length > 0 && (
                  <p className="text-[10px] text-red-400 pl-3 uppercase">
                    Hold: {cartItem.customization.removedIngredients.join(', ')}
                  </p>
                )}

                {cartItem.customization.selectedAddons.length > 0 && (
                  <p className="text-[10px] text-emerald-500 pl-3 uppercase">
                    Add: {cartItem.customization.selectedAddons.map(a=>a.name).join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Calculation Breakdown */}
          <div className="pt-3 border-t border-dashed border-[#27272A] space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-500 font-bold">
                <span>Discount ({order.promoCodeApplied})</span>
                <span>-${order.discount.toFixed(2)}</span>
              </div>
            )}

            {order.speedFee > 0 && (
              <div className="flex justify-between text-[#FACC15] font-bold">
                <span>Priority Express Fee</span>
                <span>+$0.99</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Sales Tax (8.25%)</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between font-black text-sm text-zinc-900 dark:text-zinc-100 pt-2 border-t border-[#27272A]">
              <span>TOTAL PAID</span>
              <span className="text-[#FACC15] font-mono text-base">${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Method Badge */}
          <div className="text-center pt-2 text-[10px] text-[#A1A1AA] uppercase tracking-widest font-bold">
            Payment Method: {order.paymentMethod === 'window' ? 'Pay at Drive-Thru Window' : order.paymentMethod}
          </div>

          {/* Barcode Footer */}
          <div className="pt-4 border-t border-dashed border-[#27272A] text-center space-y-2">
            <div className="flex justify-center">
              <QrCode className="w-16 h-16 text-zinc-900 dark:text-zinc-100" />
            </div>
            <p className="text-[10px] font-black text-[#A1A1AA] uppercase tracking-widest">
              THANK YOU FOR VISITING DRIVEX EXPRESS!
            </p>
          </div>
        </div>

        {/* Action Bar */}
        <div className={`p-4 border-t shrink-0 flex items-center justify-between gap-3 ${
          darkMode ? 'bg-[#18181B] border-[#27272A]' : 'bg-zinc-50 border-zinc-200'
        }`}>
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 border border-[#3F3F46] transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F0F10] font-black text-xs uppercase tracking-tighter transition-all"
          >
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
};
