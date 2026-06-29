import { create } from 'zustand';
import { User, Address, Notification } from '@/types';
import { mockUsers, mockNotifications } from '@/mock';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  notifications: Notification[];
  addresses: Address[];

  login: (email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  register: (name: string, email: string, phone: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  markNotificationRead: (id: string) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  notifications: mockNotifications,
  addresses: [],

  login: async (email: string, password: string) => {
    set({ isLoading: true });

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const user = mockUsers.find((u) => u.email === email);
    if (user) {
      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        addresses: [
          {
            id: 'addr_1',
            name: user.name,
            phone: user.phone,
            address: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            isDefault: true,
          },
        ],
      });
      return true;
    }

    set({ isLoading: false });
    return false;
  },

  loginWithGoogle: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    set({
      user: mockUsers[0],
      isAuthenticated: true,
      isLoading: false,
    });
    return true;
  },

  register: async (name: string, email: string, phone: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      phone,
      role: 'customer',
      createdAt: new Date().toISOString(),
    };
    set({
      user: newUser,
      isAuthenticated: true,
      isLoading: false,
      addresses: [],
    });
    return true;
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      addresses: [],
      notifications: [],
    });
  },

  updateUser: (userData) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...userData } : null,
    }));
  },

  markNotificationRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },

  addAddress: (address) => {
    const newAddress: Address = {
      ...address,
      id: `addr_${Date.now()}`,
    };
    set((state) => ({
      addresses: [...state.addresses, newAddress],
    }));
  },

  updateAddress: (id, addressData) => {
    set((state) => ({
      addresses: state.addresses.map((a) =>
        a.id === id ? { ...a, ...addressData } : a
      ),
    }));
  },

  deleteAddress: (id) => {
    set((state) => ({
      addresses: state.addresses.filter((a) => a.id !== id),
    }));
  },

  setDefaultAddress: (id) => {
    set((state) => ({
      addresses: state.addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    }));
  },
}));
