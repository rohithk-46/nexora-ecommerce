import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Coupon, Product } from '../types';
import { SAMPLE_COUPONS } from '../data/coupons';

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  appliedCoupon: Coupon | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, quantity?: number, selectedVariant?: string) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  getSubtotal: () => number;
  getDiscountAmount: () => number;
  getShippingCost: (method?: 'standard' | 'express' | 'overnight') => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      appliedCoupon: null,

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      addItem: (product, quantity = 1, selectedVariant) => {
        const variantKey = selectedVariant || 'default';
        const cartItemId = `${product.id}__${variantKey}`;
        const existing = get().items.find((item) => item.id === cartItemId);

        if (existing) {
          set({
            items: get().items.map((item) =>
              item.id === cartItemId
                ? { ...item, quantity: Math.min(item.quantity + quantity, product.stockCount) }
                : item
            ),
          });
        } else {
          set({
            items: [
              ...get().items,
              {
                id: cartItemId,
                product,
                quantity: Math.min(quantity, product.stockCount),
                selectedVariant,
              },
            ],
          });
        }
      },

      removeItem: (cartItemId) => {
        set({
          items: get().items.filter((item) => item.id !== cartItemId),
        });
      },

      updateQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartItemId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === cartItemId
              ? { ...item, quantity: Math.min(quantity, item.product.stockCount) }
              : item
          ),
        });
      },

      clearCart: () => set({ items: [], appliedCoupon: null }),

      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        const coupon = SAMPLE_COUPONS.find((c) => c.code === normalized);
        if (!coupon) {
          return {
            success: false,
            message: 'Invalid coupon code. Try NEXORA10, WELCOME20, or SAVE25.',
          };
        }
        const subtotal = get().getSubtotal();
        if (coupon.minOrder && subtotal < coupon.minOrder) {
          return {
            success: false,
            message: `This code requires a minimum order of $${coupon.minOrder}.`,
          };
        }
        set({ appliedCoupon: coupon });
        return {
          success: true,
          message: `Coupon ${coupon.code} applied (${coupon.description}).`,
        };
      },

      removeCoupon: () => set({ appliedCoupon: null }),

      getSubtotal: () => {
        return get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
      },

      getDiscountAmount: () => {
        const coupon = get().appliedCoupon;
        const subtotal = get().getSubtotal();
        if (!coupon || subtotal === 0) return 0;
        if (coupon.minOrder && subtotal < coupon.minOrder) return 0;
        if (coupon.discountType === 'percentage') {
          return Math.round((subtotal * coupon.value) / 100 * 100) / 100;
        }
        return Math.min(coupon.value, subtotal);
      },

      getShippingCost: (method = 'standard') => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        if (method === 'overnight') return 29;
        if (method === 'express') return 15;
        return subtotal >= 100 ? 0 : 12;
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'nexora_cart_v1',
      partialize: (state) => ({
        items: state.items,
        appliedCoupon: state.appliedCoupon,
      }),
    }
  )
);
