import {create} from 'zustand';
import type { Product } from '@/data/product';

export type CartItem = Product & {
  quantity: number;
  size: string;
  price: number;
};

interface CartState {
  items: CartItem[];
  addToCart: (product: Product, size: string, price: number) => void;
  removeFromCart: (productId: number, size: string) => void;
  increaseQuantity: (productId: number, size: string) => void;
  decreaseQuantity: (productId: number, size: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addToCart: (product, size, price) =>
    set((state) => {
      const existingItem = state.items.find((item) => item.id === product.id && item.size === size);
      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.id === product.id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item
        );
        return { items: updatedItems };
      } else {
        return { items: [...state.items, { ...product, quantity: 1, size, price }] };
      }
    }),
  removeFromCart: (productId, size) =>
    set((state) => ({ items: state.items.filter((item) => !(item.id === productId && item.size === size)) })),
  increaseQuantity: (productId, size) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === productId && item.size === size ? { ...item, quantity: item.quantity + 1 } : item
      ),
    })),
  decreaseQuantity: (productId, size) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          item.id === productId && item.size === size ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0),
    })),
  clearCart: () => set({ items: [] }),
}));