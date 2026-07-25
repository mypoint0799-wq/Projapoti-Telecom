export type CategoryType = 
  | 'smartphones' 
  | 'feature-phones' 
  | 'audio' 
  | 'chargers' 
  | 'accessories' 
  | 'smartwatches';

export type BrandType = 
  | 'Apple' 
  | 'Samsung' 
  | 'Xiaomi' 
  | 'Vivo' 
  | 'Realme' 
  | 'OnePlus' 
  | 'Anker' 
  | 'Baseus' 
  | 'Oraimo' 
  | 'Symphony' 
  | 'Generic';

export type WarrantyType = 
  | 'Official 1 Year Warranty' 
  | 'Official 6 Months Warranty' 
  | '18 Months Official Warranty'
  | 'Seller Warranty 6 Months' 
  | '7 Days Replacement Warranty'
  | string;

export interface ProductSpecs {
  ram?: string;
  storage?: string;
  battery?: string;
  processor?: string;
  display?: string;
  camera?: string;
  os?: string;
  network?: string;
  charging?: string;
  weight?: string;
}

export interface ProductVariant {
  id: string;
  colorName: string;
  colorHex: string;
  storage?: string;
  priceOffset?: number;
  stock: number;
}

export interface Product {
  id: string;
  title: string;
  category: CategoryType;
  brand: BrandType;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isFeatured?: boolean;
  isFlashSale?: boolean;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  specs: ProductSpecs;
  variants: ProductVariant[];
  warranty: WarrantyType;
  description: string;
  stockCount: number;
  tags?: string[];
  createdAt: string;
}

export interface CartItem {
  id: string; // unique cart item id
  product: Product;
  selectedVariantId?: string;
  selectedColor?: string;
  selectedStorage?: string;
  unitPrice: number;
  quantity: number;
}

export type DeliveryZone = 'inside_dhaka' | 'outside_dhaka' | 'store_pickup';

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email?: string;
  division: string;
  district: string;
  address: string;
  deliveryZone: DeliveryZone;
  orderNotes?: string;
}

export type PaymentMethodType = 'cod' | 'bkash' | 'nagad' | 'rocket' | 'card';

export interface PaymentDetails {
  method: PaymentMethodType;
  senderPhone?: string;
  transactionId?: string;
  status: 'unverified' | 'verified' | 'pending';
}

export type OrderStatusType = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface TrackingStep {
  status: OrderStatusType;
  label: string;
  description: string;
  timestamp?: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. PT-2026-9481
  createdAt: string;
  customer: CustomerInfo;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  couponCode?: string;
  totalAmount: number;
  payment: PaymentDetails;
  status: OrderStatusType;
  trackingTimeline: TrackingStep[];
  estimatedDeliveryDate: string;
}

export interface FilterState {
  search: string;
  category: CategoryType | 'all';
  brand: BrandType | 'all';
  priceRange: [number, number];
  ram: string | 'all';
  storage: string | 'all';
  warranty: string | 'all';
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minSpend: number;
  description: string;
}

export type ViewMode = 'customer' | 'admin' | 'architecture';
