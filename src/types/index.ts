export type CategorySlug =
  | 'electronics'
  | 'fashion'
  | 'beauty'
  | 'home-living'
  | 'sports'
  | 'accessories';

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  description: string;
  image: string;
  productCount: number;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface ProductVariant {
  label: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  categoryName: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  shortDescription: string;
  images: string[];
  badge?: 'New' | 'Best Seller' | 'Limited' | 'Trending' | 'Sale';
  inStock: boolean;
  stockCount: number;
  variants?: ProductVariant[];
  specs: Record<string, string>;
  reviews: ProductReview[];
  isTrending?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  createdAt: string;
}

export interface CartItem {
  id: string; // product.id + selectedVariant
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minOrder?: number;
  description: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  quantity: number;
  selectedVariant?: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingAddress: ShippingAddress;
  shippingMethod: 'standard' | 'express' | 'overnight';
  paymentMethod: 'card' | 'apple-pay' | 'cod';
  couponCode?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  memberSince: string;
  preferences: {
    newsletter: boolean;
    orderUpdates: boolean;
    currency: 'USD';
  };
}

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

export interface FilterState {
  category: CategorySlug | 'all';
  brands: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
  search: string;
  sortBy: SortOption;
  dealsOnly?: boolean;
  newOnly?: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}
