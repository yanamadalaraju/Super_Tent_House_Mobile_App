import { create } from 'zustand';
import { Package } from '@/types';

interface WishlistState {
  items: Package[];

  addToWishlist: (pkg: Package) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],

  addToWishlist: (pkg) => {
    set((state) => {
      if (state.items.find((item) => item.id === pkg.id)) {
        return state;
      }
      return { items: [...state.items, pkg] };
    });
  },

  removeFromWishlist: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },

  isInWishlist: (id) => {
    return get().items.some((item) => item.id === id);
  },

  clearWishlist: () => set({ items: [] }),
}));
