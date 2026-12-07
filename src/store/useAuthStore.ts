import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, UserProfile } from '../types';

interface AuthState {
  user: UserProfile | null;
  orders: Order[];
  loginSuccess: (user: UserProfile) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addOrder: (order: Order) => void;
}

const SAMPLE_ORDERS: Order[] = [
  {
    id: 'NX-84920',
    date: '2026-11-18',
    status: 'Delivered',
    items: [
      {
        productId: 'prod-1',
        name: 'Aether Studio ANC Headphones',
        brand: 'Sona Audio',
        image:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
        price: 329,
        quantity: 1,
        selectedVariant: 'Matte Obsidian',
      },
    ],
    subtotal: 329,
    discount: 0,
    shipping: 0,
    total: 329,
    shippingAddress: {
      fullName: 'Alex Morgan',
      email: 'alex@nexora.store',
      phone: '+1 (415) 555-0192',
      addressLine1: '742 Evergreen Terrace, Apt 4B',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94107',
      country: 'United States',
    },
    shippingMethod: 'standard',
    paymentMethod: 'card',
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      orders: SAMPLE_ORDERS,

      loginSuccess: (user) => set({ user }),

      logout: () => set({ user: null }),

      updateProfile: (updates) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...updates } });
      },

      addOrder: (order) => {
        set({ orders: [order, ...get().orders] });
      },
    }),
    {
      name: 'nexora_auth_v1',
    }
  )
);
