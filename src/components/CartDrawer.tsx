import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Tag, 
  Zap, 
  Car, 
  ArrowRight, 
  AlertCircle,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { CartItem, DriveThruLane } from '../types';
import { PROMO_CODES } from '../data/menuData';

interface CartDrawerProps {
  darkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  selectedLane: DriveThruLane;
  promoCode: string;
  onApplyPromoCode: (code: string) => void;
  speedFeeEnabled: boolean;
  onToggleSpeedFee: (enabled: boolean) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  darkMode,
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  selectedLane,
  promoCode,
  onApplyPromoCode,
  speedFeeEnabled,
  onToggleSpeedFee,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [promoInput, setPromoInput] = useState<string>(promoCode);
  const [promoError, setPromoError] = useState<string>('');
  const [promoSuccess, setPromoSuccess] = useState<string>('');

  // Subtotal Calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

  // Promo Calculation
  let discountAmount = 0;
  if (promoCode && PROMO_CODES[promoCode.toUpperCase()]) {
    const promo = PROMO_CODES[promoCode.toUpperCase()];
    if (subtotal >= promo.minSpend) {
      if (promo.discountPercent) {
        discountAmount = (subtotal * promo.discountPercent) / 100;
      } else if (promo.discountAmount) {
        discountAmount = promo.discountAmount;
      }
    }
  }

  const speedFee = speedFeeEnabled ? 0.99 : 0.00;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = taxableAmount * 0.0825; // 8.25% Tax
  const grandTotal = taxableAmount + tax + speedFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    const cleanCode = promoInput.trim().toUpperCase();
    if (!cleanCode) {
      onApplyPromoCode('');
      return;
    }

    if (PROMO_CODES[cleanCode]) {
      const promo = PROMO_CODES[cleanCode];
      if (subtotal < promo.minSpend) {
        setPromoError(`Minimum spend of $${promo.minSpend.toFixed(2)} required for ${cleanCode}`);
      } else {
        onApplyPromoCode(cleanCode);
        setPromoSuccess(`Promo ${cleanCode} applied!`);
      }
    } else {
      setPromoError('Invalid promo code. Try DRIVETHRU10 or EXPRESS2');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
      <div 
        className={`w-full max-w-md h-full flex flex-col shadow-2xl border-l transition-transform duration-300 ${
          darkMode ? 'bg-zinc-950 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Top Header */}
        <div className={`p-4 sm:p-5 border-b flex items-center justify-between gap-2 shrink-0 ${
          darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
        }`}>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500 text-white shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base">Drive-Thru Bag</h2>
              <p className="text-xs text-zinc-400 font-medium">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} • {selectedLane.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-red-500 hover:text-red-400 font-semibold px-2 py-1 rounded-lg hover:bg-red-500/10 transition-colors"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-zinc-800/20 text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                <Car className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-lg">Your bag is empty</h3>
                <p className="text-xs text-zinc-400 max-w-xs">
                  Browse our flame-grilled burgers, crispy chicken, and waffle fries to start your drive-thru order!
                </p>
              </div>
            </div>
          ) : (
            cartItems.map((cartItem) => {
              const { item, customization, quantity, totalPrice, cartItemId } = cartItem;

              return (
                <div 
                  key={cartItemId}
                  className={`p-4 rounded-2xl border transition-all ${
                    darkMode ? 'bg-zinc-900/60 border-zinc-800/80' : 'bg-zinc-50 border-zinc-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Item Thumbnail */}
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-zinc-700/30"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-extrabold text-sm truncate">{item.name}</h4>
                        <button
                          onClick={() => onRemoveItem(cartItemId)}
                          className="text-zinc-400 hover:text-red-500 p-1 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Customization Details Pill Badges */}
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 space-y-1 mt-1">
                        {customization.selectedSize && (
                          <div className="text-amber-500 font-bold">
                            Size: {customization.selectedSize.name}
                          </div>
                        )}

                        {customization.isCombo && (
                          <div className="bg-amber-500/10 text-amber-600 dark:text-amber-400 p-1.5 rounded-lg border border-amber-500/20 font-medium">
                            ⚡ Combo: {customization.selectedComboSide} • {customization.selectedComboDrink}
                          </div>
                        )}

                        {customization.removedIngredients.length > 0 && (
                          <div className="text-red-400 font-medium">
                            Hold: {customization.removedIngredients.join(', ')}
                          </div>
                        )}

                        {customization.selectedAddons.length > 0 && (
                          <div className="text-emerald-500 font-medium">
                            Add: {customization.selectedAddons.map(a => a.name).join(', ')}
                          </div>
                        )}

                        {customization.selectedSauce && (
                          <div className="text-zinc-400">
                            Sauce: {customization.selectedSauce}
                          </div>
                        )}

                        {customization.specialInstructions && (
                          <div className="text-xs italic text-amber-400 bg-amber-500/5 p-1 rounded">
                            "{customization.specialInstructions}"
                          </div>
                        )}
                      </div>

                      {/* Quantity + Price Controls */}
                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-200/40 dark:border-zinc-800/60">
                        <div className={`flex items-center rounded-xl border p-0.5 ${
                          darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-200'
                        }`}>
                          <button
                            onClick={() => onUpdateQuantity(cartItemId, -1)}
                            className="p-1 rounded-lg hover:bg-amber-500/20 text-zinc-400 hover:text-amber-500 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold min-w-[24px] text-center">
                            {quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(cartItemId, 1)}
                            className="p-1 rounded-lg hover:bg-amber-500/20 text-zinc-400 hover:text-amber-500 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-extrabold text-sm text-amber-500">
                          ${totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className={`p-4 sm:p-5 border-t shrink-0 space-y-4 ${
            darkMode ? 'bg-zinc-900/95 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
          }`}>
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (e.g. DRIVETHRU10)"
                    className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs uppercase font-mono border outline-none ${
                      darkMode
                        ? 'bg-zinc-950 border-zinc-800 focus:border-amber-500 text-zinc-100 placeholder-zinc-500'
                        : 'bg-white border-zinc-200 focus:border-amber-500 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider"
                >
                  Apply
                </button>
              </div>

              {promoError && (
                <p className="text-[11px] text-red-500 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {promoError}
                </p>
              )}
              {promoSuccess && (
                <p className="text-[11px] text-emerald-500 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {promoSuccess}
                </p>
              )}
            </form>

            {/* Speed Fee Toggle */}
            <div className={`p-3 rounded-xl border flex items-center justify-between text-xs cursor-pointer ${
              speedFeeEnabled
                ? 'bg-amber-500/10 border-amber-500/40'
                : darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-200'
            }`} onClick={() => onToggleSpeedFee(!speedFeeEnabled)}>
              <div className="flex items-center gap-2">
                <Zap className={`w-4 h-4 ${speedFeeEnabled ? 'text-amber-500 fill-amber-500' : 'text-zinc-400'}`} />
                <div>
                  <span className="font-bold block">Priority Express Queue (+$0.99)</span>
                  <span className="text-[10px] text-zinc-400">Guarantees order priority at Window 1</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={speedFeeEnabled}
                onChange={(e) => onToggleSpeedFee(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 border-zinc-700"
              />
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-zinc-400 font-medium">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-zinc-200 font-bold">${subtotal.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-500 font-bold">
                  <span>Promo Discount</span>
                  <span>- ${discountAmount.toFixed(2)}</span>
                </div>
              )}

              {speedFeeEnabled && (
                <div className="flex justify-between text-amber-400">
                  <span>Priority Queue Speed Fee</span>
                  <span>+$0.99</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Tax (8.25%)</span>
                <span className="text-zinc-200 font-bold">${tax.toFixed(2)}</span>
              </div>

              <div className="pt-2 border-t border-zinc-800 flex justify-between text-base font-black text-white">
                <span>Drive-Thru Total</span>
                <span className="text-amber-500 font-mono text-lg">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={onProceedToCheckout}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 hover:brightness-110 text-white font-black text-sm uppercase tracking-wider flex items-center justify-between shadow-xl shadow-orange-500/25 transition-all transform active:scale-95"
            >
              <span>Drive-Thru Checkout</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base">${grandTotal.toFixed(2)}</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
