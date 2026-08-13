import React, { useState, useEffect, useMemo } from 'react';
import { 
  Header 
} from './components/Header';
import { DriveThruBanner } from './components/DriveThruBanner';
import { CategoryBar } from './components/CategoryBar';
import { FilterBar, DietaryFilter, SortOption } from './components/FilterBar';
import { MenuItemCard } from './components/MenuItemCard';
import { CustomizationModal } from './components/CustomizationModal';
import { CartDrawer } from './components/CartDrawer';
import { DriveThruLaneSelector } from './components/DriveThruLaneSelector';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderProgress } from './components/OrderProgress';
import { ReceiptModal } from './components/ReceiptModal';
import { Footer } from './components/Footer';

import { MENU_ITEMS, DRIVE_THRU_LANES, PICKUP_SLOTS, PROMO_CODES } from './data/menuData';
import { 
  MenuItem, 
  CategoryId, 
  CartItem, 
  DriveThruLane, 
  VehicleInfo, 
  Order, 
  CustomizationState 
} from './types';
import { Car, ShoppingBag, Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // Search & Navigation State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  // Drive-Thru Lane & Vehicle Setup
  const [selectedLane, setSelectedLane] = useState<DriveThruLane>(DRIVE_THRU_LANES[0]);
  const [selectedSlot, setSelectedSlot] = useState<string>(PICKUP_SLOTS[0].time);
  const [vehicle, setVehicle] = useState<VehicleInfo>({
    color: 'Silver',
    makeModel: 'SUV',
    plateNumber: '7XYZ987',
  });
  const [isLaneModalOpen, setIsLaneModalOpen] = useState<boolean>(false);

  // Customization Modal State
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

  // Shopping Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [promoCode, setPromoCode] = useState<string>('');
  const [speedFeeEnabled, setSpeedFeeEnabled] = useState<boolean>(false);

  // Checkout State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Active Order & Tracker State
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState<boolean>(false);

  // Receipt Modal State
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState<boolean>(false);

  // Sync Dark Mode class with <html> element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Compute Category Item Counts
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: MENU_ITEMS.length,
      combos: 0,
      burgers: 0,
      chicken: 0,
      sides: 0,
      drinks: 0,
      desserts: 0,
      kids: 0,
      breakfast: 0,
    };

    MENU_ITEMS.forEach((item) => {
      if (counts[item.categoryId] !== undefined) {
        counts[item.categoryId]++;
      }
    });

    return counts;
  }, []);

  // Filter & Sort Menu Items
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // 1. Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesCat = item.categoryId.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }

      // 2. Category filter
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) {
        return false;
      }

      // 3. Dietary Filter
      if (dietaryFilter === 'popular' && !item.isPopular) return false;
      if (dietaryFilter === 'spicy' && !item.isSpicy) return false;
      if (dietaryFilter === 'vegetarian' && !item.isVegetarian) return false;
      if (dietaryFilter === 'combos' && item.categoryId !== 'combos' && !item.comboConfig) return false;
      if (dietaryFilter === 'new' && !item.isNew) return false;

      return true;
    }).sort((a, b) => {
      if (sortOption === 'price_asc') return a.price - b.price;
      if (sortOption === 'price_desc') return b.price - a.price;
      if (sortOption === 'calories_asc') return a.calories - b.calories;
      if (sortOption === 'prep_fastest') return a.prepTimeMinutes - b.prepTimeMinutes;
      return 0; // featured default
    });
  }, [searchQuery, selectedCategory, dietaryFilter, sortOption]);

  // Cart Calculations
  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const cartSubtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  }, [cartItems]);

  const cartDiscount = useMemo(() => {
    if (!promoCode || !PROMO_CODES[promoCode.toUpperCase()]) return 0;
    const promo = PROMO_CODES[promoCode.toUpperCase()];
    if (cartSubtotal < promo.minSpend) return 0;
    if (promo.discountPercent) return (cartSubtotal * promo.discountPercent) / 100;
    if (promo.discountAmount) return promo.discountAmount;
    return 0;
  }, [cartSubtotal, promoCode]);

  const speedFee = speedFeeEnabled ? 0.99 : 0.00;
  const taxableAmount = Math.max(0, cartSubtotal - cartDiscount);
  const cartTax = taxableAmount * 0.0825;
  const cartGrandTotal = taxableAmount + cartTax + speedFee;

  // Handlers
  const handleQuickAdd = (item: MenuItem) => {
    const defaultCustomization: CustomizationState = {
      selectedSize: item.sizes && item.sizes.length > 0 ? item.sizes[0] : undefined,
      isCombo: false,
      removedIngredients: [],
      selectedAddons: [],
      selectedSauce: item.sauces && item.sauces.length > 0 ? item.sauces[0] : undefined,
      specialInstructions: '',
    };

    let unitPrice = item.price;
    if (defaultCustomization.selectedSize) {
      unitPrice += defaultCustomization.selectedSize.priceOffset;
    }

    const cartItemId = `${item.id}-quick-default`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        updated[existingIndex].totalPrice = updated[existingIndex].quantity * updated[existingIndex].unitPrice;
        return updated;
      } else {
        return [
          ...prev,
          {
            cartItemId,
            item,
            quantity: 1,
            customization: defaultCustomization,
            unitPrice,
            totalPrice: unitPrice,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const handleAddToCart = (cartItem: CartItem) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.cartItemId === cartItem.cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += cartItem.quantity;
        updated[existingIndex].totalPrice = updated[existingIndex].quantity * updated[existingIndex].unitPrice;
        return updated;
      } else {
        return [...prev, cartItem];
      }
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((ci) => {
          if (ci.cartItemId === cartItemId) {
            const newQty = ci.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...ci,
              quantity: newQty,
              totalPrice: newQty * ci.unitPrice,
            };
          }
          return ci;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleApplyPromoCode = (code: string) => {
    setPromoCode(code);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCompleteOrder = (order: Order) => {
    setActiveOrder(order);
    setCartItems([]);
    setPromoCode('');
    setIsCheckoutOpen(false);
    setIsOrderTrackerOpen(true);
  };

  const handleViewReceipt = (order: Order) => {
    setReceiptOrder(order);
    setIsReceiptOpen(true);
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-200 ${
      darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900'
    }`}>
      {/* Top Fixed Navigation Header */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        cartTotal={cartGrandTotal}
        onOpenCart={() => setIsCartOpen(true)}
        selectedLane={selectedLane}
        onOpenLaneModal={() => setIsLaneModalOpen(true)}
        selectedPickupSlot={selectedSlot}
        activeOrderCount={activeOrder ? 1 : 0}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* Drive-Thru Hero Banner */}
        <DriveThruBanner
          darkMode={darkMode}
          selectedLane={selectedLane}
          selectedSlot={selectedSlot}
          vehicleSummary={`${vehicle.color} ${vehicle.makeModel}${vehicle.plateNumber ? ` (${vehicle.plateNumber})` : ''}`}
          onOpenLaneModal={() => setIsLaneModalOpen(true)}
          onApplyPromo={handleApplyPromoCode}
        />

        {/* Category Filter Pills */}
        <CategoryBar
          darkMode={darkMode}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          categoryCounts={categoryCounts}
        />

        {/* Dietary Filter & Sort Bar */}
        <FilterBar
          darkMode={darkMode}
          dietaryFilter={dietaryFilter}
          onSelectDietaryFilter={setDietaryFilter}
          sortOption={sortOption}
          onSelectSortOption={setSortOption}
          resultCount={filteredMenuItems.length}
        />

        {/* Menu Items Grid */}
        {filteredMenuItems.length === 0 ? (
          <div className={`p-12 text-center rounded-3xl border my-8 space-y-3 ${
            darkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-extrabold">No Drive-Thru Items Found</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              We couldn't find any items matching "{searchQuery}". Try clearing filters or searching for burgers, combos, or shakes.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setDietaryFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMenuItems.map((item) => (
              <MenuItemCard
                key={item.id}
                darkMode={darkMode}
                item={item}
                onQuickAdd={handleQuickAdd}
                onCustomize={(item) => setCustomizingItem(item)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} onOpenLaneModal={() => setIsLaneModalOpen(true)} />

      {/* Item Customization Modal */}
      <CustomizationModal
        darkMode={darkMode}
        item={customizingItem}
        isOpen={!!customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        darkMode={darkMode}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        selectedLane={selectedLane}
        promoCode={promoCode}
        onApplyPromoCode={handleApplyPromoCode}
        speedFeeEnabled={speedFeeEnabled}
        onToggleSpeedFee={setSpeedFeeEnabled}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Drive-Thru Lane & Vehicle Selector Modal */}
      <DriveThruLaneSelector
        darkMode={darkMode}
        isOpen={isLaneModalOpen}
        onClose={() => setIsLaneModalOpen(false)}
        selectedLane={selectedLane}
        onSelectLane={setSelectedLane}
        selectedSlot={selectedSlot}
        onSelectSlot={setSelectedSlot}
        vehicle={vehicle}
        onUpdateVehicle={setVehicle}
      />

      {/* Drive-Thru Rapid Checkout Modal */}
      <CheckoutModal
        darkMode={darkMode}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        selectedLane={selectedLane}
        selectedSlot={selectedSlot}
        vehicle={vehicle}
        promoCode={promoCode}
        speedFeeEnabled={speedFeeEnabled}
        subtotal={cartSubtotal}
        discount={cartDiscount}
        tax={cartTax}
        speedFee={speedFee}
        totalPrice={cartGrandTotal}
        onCompleteOrder={handleCompleteOrder}
      />

      {/* Interactive Order Progress Tracker */}
      <OrderProgress
        darkMode={darkMode}
        isOpen={isOrderTrackerOpen}
        onClose={() => setIsOrderTrackerOpen(false)}
        order={activeOrder}
        onViewReceipt={handleViewReceipt}
      />

      {/* Printable Digital Receipt Modal */}
      <ReceiptModal
        darkMode={darkMode}
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        order={receiptOrder}
      />
    </div>
  );
}
