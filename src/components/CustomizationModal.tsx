import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Minus, 
  Check, 
  Zap, 
  Sliders, 
  Flame, 
  Clock, 
  Sparkles, 
  ShoppingBag,
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import { MenuItem, SizeOption, AddonOption, CustomizationState, CartItem } from '../types';

interface CustomizationModalProps {
  darkMode: boolean;
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const CustomizationModal: React.FC<CustomizationModalProps> = ({
  darkMode,
  item,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  if (!isOpen || !item) return null;

  // Customization State
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSize, setSelectedSize] = useState<SizeOption | undefined>(
    item.sizes && item.sizes.length > 0 ? item.sizes[0] : undefined
  );
  const [isCombo, setIsCombo] = useState<boolean>(false);
  const [selectedComboSide, setSelectedComboSide] = useState<string>(
    item.comboConfig?.availableSides[0] || 'Classic Salted Fries'
  );
  const [selectedComboDrink, setSelectedComboDrink] = useState<string>(
    item.comboConfig?.availableDrinks[0] || 'Iced Cola'
  );
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [selectedSauce, setSelectedSauce] = useState<string | undefined>(
    item.sauces && item.sauces.length > 0 ? item.sauces[0] : undefined
  );
  const [spicyLevel, setSpicyLevel] = useState<number>(item.isSpicy ? 2 : 1);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');

  // Reset state when item changes
  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedSize(item.sizes && item.sizes.length > 0 ? item.sizes[0] : undefined);
      setIsCombo(false);
      setSelectedComboSide(item.comboConfig?.availableSides[0] || 'Classic Salted Fries');
      setSelectedComboDrink(item.comboConfig?.availableDrinks[0] || 'Iced Cola');
      setRemovedIngredients([]);
      setSelectedAddons([]);
      setSelectedSauce(item.sauces && item.sauces.length > 0 ? item.sauces[0] : undefined);
      setSpicyLevel(item.isSpicy ? 2 : 1);
      setSpecialInstructions('');
    }
  }, [item]);

  // Price Calculation Logic
  let unitPrice = item.price;

  // Size offset
  if (selectedSize) {
    unitPrice += selectedSize.priceOffset;
  }

  // Combo upgrade price
  if (isCombo && item.comboConfig) {
    unitPrice += item.comboConfig.comboPrice;
  }

  // Addons price
  const addonsTotal = selectedAddons.reduce((acc, addon) => acc + addon.price, 0);
  unitPrice += addonsTotal;

  // Drink extra cost if applicable (e.g. Shake + $1.00)
  if (isCombo && selectedComboDrink.includes('+')) {
    const match = selectedComboDrink.match(/\+\s*\$(\d+\.\d+)/);
    if (match) {
      unitPrice += parseFloat(match[1]);
    }
  }

  const totalPrice = unitPrice * quantity;

  // Handlers
  const toggleRemoveIngredient = (ing: string) => {
    if (removedIngredients.includes(ing)) {
      setRemovedIngredients(removedIngredients.filter((i) => i !== ing));
    } else {
      setRemovedIngredients([...removedIngredients, ing]);
    }
  };

  const toggleAddon = (addon: AddonOption) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleConfirmAdd = () => {
    const customization: CustomizationState = {
      selectedSize,
      isCombo,
      selectedComboSide: isCombo ? selectedComboSide : undefined,
      selectedComboDrink: isCombo ? selectedComboDrink : undefined,
      removedIngredients,
      selectedAddons,
      selectedSauce,
      spicyLevel: item.maxSpicyLevel ? spicyLevel : undefined,
      specialInstructions,
    };

    const cartItemId = `${item.id}-${selectedSize?.name || 'def'}-${isCombo ? 'combo' : 'solo'}-${selectedComboSide}-${selectedComboDrink}-${removedIngredients.sort().join(',')}-${selectedAddons.map(a=>a.id).sort().join(',')}-${specialInstructions}`;

    const cartItem: CartItem = {
      cartItemId,
      item,
      quantity,
      customization,
      unitPrice,
      totalPrice,
    };

    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className={`relative w-full max-w-2xl rounded-3xl shadow-2xl border overflow-hidden my-auto max-h-[90vh] flex flex-col ${
          darkMode ? 'bg-zinc-950 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Header Banner */}
        <div className="relative h-48 sm:h-56 w-full shrink-0 bg-zinc-900">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title & Price overlay */}
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-amber-500 text-zinc-950 font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md">
                Customization Studio
              </span>
              <span className="text-xs text-zinc-300 font-semibold">
                {item.calories} kcal • {item.prepTimeMinutes}m prep
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">{item.name}</h2>
            <p className="text-xs text-zinc-300 line-clamp-1 mt-0.5">{item.description}</p>
          </div>
        </div>

        {/* Scrollable Customization Options */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Option 1: Value Combo Upgrade */}
          {item.comboConfig && (
            <div className={`p-4 rounded-2xl border transition-all ${
              isCombo 
                ? 'bg-amber-500/10 border-amber-500/50 ring-2 ring-amber-500/30' 
                : darkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
            }`}>
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsCombo(!isCombo)}>
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${isCombo ? 'bg-amber-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
                      <span>Make it a Drive-Thru Combo</span>
                      {item.comboConfig.comboPrice > 0 ? (
                        <span className="text-xs font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md">
                          + ${item.comboConfig.comboPrice.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-xs font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                          Included
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Includes choice of fries/side + 24oz beverage
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  checked={isCombo}
                  onChange={(e) => setIsCombo(e.target.checked)}
                  className="w-5 h-5 rounded border-zinc-700 text-amber-500 focus:ring-amber-500 cursor-pointer"
                />
              </div>

              {/* Expanded Combo Options */}
              {isCombo && (
                <div className="mt-4 pt-4 border-t border-amber-500/20 space-y-4 animate-fade-in">
                  {/* Side Selection */}
                  <div>
                    <label className="text-xs font-extrabold uppercase tracking-wider text-amber-500 mb-2 block">
                      1. Select Your Side
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.comboConfig.availableSides.map((side) => (
                        <button
                          key={side}
                          onClick={() => setSelectedComboSide(side)}
                          className={`p-2.5 rounded-xl text-xs font-bold text-left border transition-all flex items-center justify-between ${
                            selectedComboSide === side
                              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                              : darkMode
                              ? 'bg-zinc-800 border-zinc-700 text-zinc-200'
                              : 'bg-white border-zinc-200 text-zinc-800'
                          }`}
                        >
                          <span>{side}</span>
                          {selectedComboSide === side && <Check className="w-4 h-4 text-white" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Drink Selection */}
                  <div>
                    <label className="text-xs font-extrabold uppercase tracking-wider text-amber-500 mb-2 block">
                      2. Select Your Beverage
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.comboConfig.availableDrinks.map((drink) => (
                        <button
                          key={drink}
                          onClick={() => setSelectedComboDrink(drink)}
                          className={`p-2.5 rounded-xl text-xs font-bold text-left border transition-all flex items-center justify-between ${
                            selectedComboDrink === drink
                              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                              : darkMode
                              ? 'bg-zinc-800 border-zinc-700 text-zinc-200'
                              : 'bg-white border-zinc-200 text-zinc-800'
                          }`}
                        >
                          <span>{drink}</span>
                          {selectedComboDrink === drink && <Check className="w-4 h-4 text-white" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Option 2: Size Option */}
          {item.sizes && item.sizes.length > 0 && (
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2.5 block">
                Choose Portion / Size
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {item.sizes.map((size) => (
                  <button
                    key={size.name}
                    onClick={() => setSelectedSize(size)}
                    className={`p-3 rounded-2xl text-xs font-extrabold border transition-all flex flex-col items-center justify-center gap-1 ${
                      selectedSize?.name === size.name
                        ? 'bg-amber-500 text-white border-amber-500 shadow-md'
                        : darkMode
                        ? 'bg-zinc-900 border-zinc-800 text-zinc-200'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                    }`}
                  >
                    <span>{size.name}</span>
                    <span className="text-[10px] opacity-80">
                      {size.priceOffset > 0 ? `+ $${size.priceOffset.toFixed(2)}` : 'Standard'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Option 3: Hold / Remove Ingredients */}
          {item.removableIngredients && item.removableIngredients.length > 0 && (
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2.5 block">
                Modifications ("Hold the...")
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {item.removableIngredients.map((ing) => {
                  const isRemoved = removedIngredients.includes(ing);
                  return (
                    <button
                      key={ing}
                      onClick={() => toggleRemoveIngredient(ing)}
                      className={`p-2.5 rounded-xl text-xs font-semibold border text-left transition-all flex items-center justify-between ${
                        isRemoved
                          ? 'bg-red-500/10 border-red-500/50 text-red-500 line-through'
                          : darkMode
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <span>No {ing}</span>
                      {isRemoved && <X className="w-3.5 h-3.5 text-red-500" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Option 4: Extra Addons */}
          {item.addons && item.addons.length > 0 && (
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2.5 block">
                Add Premium Toppings
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.addons.map((addon) => {
                  const isSelected = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`p-3 rounded-2xl text-xs font-bold border text-left transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                          : darkMode
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-200'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                      }`}
                    >
                      <span>+ {addon.name}</span>
                      <span className="font-mono text-xs">+${addon.price.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Option 5: Spicy Level Slider / Choice */}
          {item.maxSpicyLevel && (
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2.5 flex items-center justify-between">
                <span>Spice Intensity</span>
                <span className="text-amber-500 font-bold">
                  {spicyLevel === 1 ? 'Mild 🌶️' : spicyLevel === 2 ? 'Medium Spicy 🌶️🌶️' : 'Fire Hot 🌶️🌶️🌶️'}
                </span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSpicyLevel(lvl)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      spicyLevel === lvl
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-orange-500 shadow-xs'
                        : darkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-400' : 'bg-zinc-100 border-zinc-200 text-zinc-600'
                    }`}
                  >
                    Level {lvl}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Option 6: Sauce Choice */}
          {item.sauces && item.sauces.length > 0 && (
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2.5 block">
                Dipping Sauce Choice
              </label>
              <div className="flex flex-wrap gap-2">
                {item.sauces.map((sauce) => (
                  <button
                    key={sauce}
                    onClick={() => setSelectedSauce(sauce)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      selectedSauce === sauce
                        ? 'bg-amber-500 text-white border-amber-500'
                        : darkMode
                        ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                    }`}
                  >
                    {sauce}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Special Instructions Input */}
          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2 block flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
              Special Drive-thru Note for Kitchen
            </label>
            <input
              type="text"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g., 'Easy ice in drink', 'Extra crisp fries', 'Cut burger in half'"
              className={`w-full p-3 rounded-2xl text-xs border outline-none transition-colors ${
                darkMode
                  ? 'bg-zinc-900 border-zinc-800 focus:border-amber-500 text-zinc-100 placeholder-zinc-500'
                  : 'bg-zinc-50 border-zinc-200 focus:border-amber-500 text-zinc-900 placeholder-zinc-400'
              }`}
            />
          </div>
        </div>

        {/* Footer Bar: Quantity & Add Button */}
        <div className={`p-4 sm:p-5 border-t shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4 ${
          darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
        }`}>
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Quantity:</span>
            <div className={`flex items-center rounded-2xl border p-1 ${
              darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-200'
            }`}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 rounded-xl hover:bg-amber-500/20 hover:text-amber-500 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-extrabold min-w-[32px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 rounded-xl hover:bg-amber-500/20 hover:text-amber-500 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Confirm Button */}
          <button
            onClick={handleConfirmAdd}
            className="w-full sm:w-auto flex-1 max-w-sm py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-sm uppercase tracking-wider flex items-center justify-between shadow-xl shadow-orange-500/20 transition-all active:scale-95"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag</span>
            </div>
            <span className="font-mono text-base font-black bg-white/20 px-2.5 py-0.5 rounded-lg">
              ${totalPrice.toFixed(2)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
