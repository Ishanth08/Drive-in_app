export type CategoryId = 'all' | 'burgers' | 'combos' | 'chicken' | 'sides' | 'drinks' | 'desserts' | 'kids' | 'breakfast';

export interface Category {
  id: CategoryId;
  name: string;
  iconName: string;
  description: string;
}

export interface SizeOption {
  name: string;
  priceOffset: number;
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface ComboConfig {
  comboPrice: number; // e.g. 3.49 to upgrade to combo
  availableSides: string[];
  availableDrinks: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: CategoryId;
  price: number;
  description: string;
  image: string;
  calories: number;
  prepTimeMinutes: number;
  isPopular?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  isNew?: boolean;
  sizes?: SizeOption[];
  comboConfig?: ComboConfig;
  removableIngredients?: string[];
  addons?: AddonOption[];
  sauces?: string[];
  maxSpicyLevel?: number; // e.g. 1-3
}

export interface CustomizationState {
  selectedSize?: SizeOption;
  isCombo: boolean;
  selectedComboSide?: string;
  selectedComboDrink?: string;
  removedIngredients: string[];
  selectedAddons: AddonOption[];
  selectedSauce?: string;
  spicyLevel?: number;
  specialInstructions: string;
}

export interface CartItem {
  cartItemId: string;
  item: MenuItem;
  quantity: number;
  customization: CustomizationState;
  unitPrice: number;
  totalPrice: number;
}

export type LaneId = 'lane-1' | 'lane-2' | 'window-a';

export interface DriveThruLane {
  id: LaneId;
  name: string;
  badge: string;
  status: 'Express' | 'Standard' | 'Mobile Pickup';
  estimatedWaitMinutes: number;
  description: string;
}

export interface VehicleInfo {
  color: string;
  makeModel: string;
  plateNumber: string;
}

export type PaymentMethod = 'window' | 'digital_wallet' | 'rfid' | 'credit_card';

export type OrderStage = 'placed' | 'kitchen' | 'window1' | 'window2' | 'completed';

export interface Order {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  speedFee: number;
  totalPrice: number;
  lane: DriveThruLane;
  pickupSlot: string;
  vehicle: VehicleInfo;
  paymentMethod: PaymentMethod;
  promoCodeApplied?: string;
  status: OrderStage;
  createdAt: string;
  estimatedPrepMinutes: number;
}
