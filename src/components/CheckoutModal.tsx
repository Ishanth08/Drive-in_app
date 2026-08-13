import React, { useState } from 'react';
import { 
  X, 
  Car, 
  CreditCard, 
  Smartphone, 
  ShieldCheck, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Receipt,
  Phone
} from 'lucide-react';
import { CartItem, DriveThruLane, PaymentMethod, VehicleInfo, Order } from '../types';

interface CheckoutModalProps {
  darkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  selectedLane: DriveThruLane;
  selectedSlot: string;
  vehicle: VehicleInfo;
  promoCode: string;
  speedFeeEnabled: boolean;
  subtotal: number;
  discount: number;
  tax: number;
  speedFee: number;
  totalPrice: number;
  onCompleteOrder: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  darkMode,
  isOpen,
  onClose,
  cartItems,
  selectedLane,
  selectedSlot,
  vehicle,
  promoCode,
  speedFeeEnabled,
  subtotal,
  discount,
  tax,
  speedFee,
  totalPrice,
  onCompleteOrder,
}) => {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('window');
  const [phoneNumber, setPhoneNumber] = useState<string>('(555) 382-9102');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handlePlaceOrder = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = `DT-${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder: Order = {
        orderId,
        items: [...cartItems],
        subtotal,
        tax,
        discount,
        speedFee,
        totalPrice,
        lane: selectedLane,
        pickupSlot: selectedSlot,
        vehicle,
        paymentMethod,
        promoCodeApplied: promoCode || undefined,
        status: 'placed',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        estimatedPrepMinutes: selectedLane.estimatedWaitMinutes,
      };

      setIsSubmitting(false);
      onCompleteOrder(newOrder);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div 
        className={`relative w-full max-w-xl rounded-2xl shadow-2xl border overflow-hidden my-auto max-h-[90vh] flex flex-col ${
          darkMode ? 'bg-[#0F0F10] border-[#27272A] text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Header */}
        <div className={`p-5 border-b flex items-center justify-between shrink-0 ${
          darkMode ? 'bg-[#18181B] border-[#27272A]' : 'bg-[#FACC15] text-[#0F0F10]'
        }`}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FACC15] text-[#0F0F10] shadow-md">
              <Receipt className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black text-lg text-white uppercase tracking-tight">Drive-Thru Rapid Checkout</h2>
              <p className="text-xs text-[#A1A1AA]">Review order & select payment</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#27272A] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Drive-thru arrival Summary Card */}
          <div className="p-4 rounded-xl bg-[#18181B] border border-[#27272A] space-y-2">
            <div className="flex items-center justify-between text-xs font-black text-[#FACC15] uppercase tracking-wider">
              <span>Drive-Thru Routing</span>
              <span className="text-emerald-500">Ready for Prep</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-zinc-400 block">Arrival Lane:</span>
                <span className="font-bold text-sm text-white">{selectedLane.name}</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Arrival ETA:</span>
                <span className="font-bold text-sm text-[#FACC15]">{selectedSlot}</span>
              </div>
              <div className="col-span-2 pt-2 border-t border-[#27272A] flex items-center gap-2">
                <Car className="w-4 h-4 text-[#FACC15]" />
                <span className="text-zinc-300 font-medium">
                  Vehicle: <strong className="text-white">{vehicle.color} {vehicle.makeModel}</strong> 
                  {vehicle.plateNumber ? ` (${vehicle.plateNumber})` : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[#A1A1AA] mb-3 block">
              Select Payment Option
            </label>

            <div className="space-y-2">
              {/* Option 1: Pay at Window */}
              <button
                onClick={() => setPaymentMethod('window')}
                className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  paymentMethod === 'window'
                    ? 'bg-[#FACC15] text-[#0F0F10] border-[#FACC15] shadow-md'
                    : darkMode
                    ? 'bg-[#18181B] border-[#27272A] text-zinc-200'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Car className="w-5 h-5" />
                  <div>
                    <span className="font-extrabold text-sm block">Pay at Window 1 (Recommended)</span>
                    <span className="text-[11px] opacity-80">Pay with Cash, Credit Card, or Tap at the drive-thru window</span>
                  </div>
                </div>
                {paymentMethod === 'window' && <CheckCircle2 className="w-5 h-5 text-[#0F0F10]" />}
              </button>

              {/* Option 2: Digital Wallet */}
              <button
                onClick={() => setPaymentMethod('digital_wallet')}
                className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  paymentMethod === 'digital_wallet'
                    ? 'bg-[#FACC15] text-[#0F0F10] border-[#FACC15] shadow-md'
                    : darkMode
                    ? 'bg-[#18181B] border-[#27272A] text-zinc-200'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5" />
                  <div>
                    <span className="font-extrabold text-sm block">Apple Pay / Google Pay</span>
                    <span className="text-[11px] opacity-80">One-touch mobile payment for fastest pickup</span>
                  </div>
                </div>
                {paymentMethod === 'digital_wallet' && <CheckCircle2 className="w-5 h-5 text-[#0F0F10]" />}
              </button>

              {/* Option 3: RFID Auto-Pay */}
              <button
                onClick={() => setPaymentMethod('rfid')}
                className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  paymentMethod === 'rfid'
                    ? 'bg-[#FACC15] text-[#0F0F10] border-[#FACC15] shadow-md'
                    : darkMode
                    ? 'bg-[#18181B] border-[#27272A] text-zinc-200'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5" />
                  <div>
                    <span className="font-extrabold text-sm block">DriveX Auto-Pay (License Scan)</span>
                    <span className="text-[11px] opacity-80">Automatic charge on camera vehicle match</span>
                  </div>
                </div>
                {paymentMethod === 'rfid' && <CheckCircle2 className="w-5 h-5 text-[#0F0F10]" />}
              </button>
            </div>
          </div>

          {/* SMS Notification Phone Number */}
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[#A1A1AA] mb-1.5 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#FACC15]" />
              Mobile Phone for SMS Receipt & Order Progress Alert
            </label>
            <input
              type="text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="(555) 000-0000"
              className={`w-full p-3 rounded-lg text-xs font-bold border outline-none ${
                darkMode
                  ? 'bg-[#18181B] border-[#27272A] focus:border-[#FACC15] text-zinc-100'
                  : 'bg-zinc-50 border-zinc-200 focus:border-amber-500 text-zinc-900'
              }`}
            />
          </div>

          {/* Order Summary Line Items */}
          <div className="space-y-2 pt-2 border-t border-[#27272A] text-xs text-zinc-400">
            <div className="font-black text-zinc-200 uppercase tracking-wider mb-2">Order Items ({cartItems.length}):</div>
            {cartItems.map((ci) => (
              <div key={ci.cartItemId} className="flex justify-between items-center text-xs">
                <span className="truncate max-w-[280px]">
                  {ci.quantity}x {ci.item.name} {ci.customization.isCombo ? '(Combo)' : ''}
                </span>
                <span className="font-mono text-zinc-200 font-bold">${ci.totalPrice.toFixed(2)}</span>
              </div>
            ))}

            <div className="pt-2 border-t border-[#27272A] flex justify-between text-sm font-black text-white">
              <span>Grand Total</span>
              <span className="text-[#FACC15] font-mono text-base">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-5 border-t shrink-0 flex items-center justify-between gap-4 ${
          darkMode ? 'bg-[#18181B] border-[#27272A]' : 'bg-zinc-50 border-zinc-200'
        }`}>
          <div>
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Total Due</span>
            <span className="text-xl font-black text-[#FACC15] font-mono">${totalPrice.toFixed(2)}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isSubmitting}
            className="px-8 py-3.5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0F0F10] font-black text-xs uppercase tracking-tighter flex items-center gap-2 shadow-xl transition-all transform active:scale-95 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Transmitting Order...</span>
            ) : (
              <>
                <span>Place Order & Start Drive-Thru</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
