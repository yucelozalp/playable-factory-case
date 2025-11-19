import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useEffect, useState } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  phone?: string;
  address?: any;
}

interface AuthState {
  user: User | null;
  token: string | null;
  _hasHydrated: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  setHasHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      _hasHydrated: false,
      setAuth: (user, token) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', token);
        }
        set({ user, token });
      },
      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
        }
        set({ user: null, token: null });
      },
      setHasHydrated: (state) => {
        set({ _hasHydrated: state });
      },
    }),
    {
      name: 'auth-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export const useHydration = () => {
  const [hydrated, setHydrated] = useState(false);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  
  useEffect(() => {
    if (hasHydrated) {
      setHydrated(true);
    }
    
    const timeout = setTimeout(() => setHydrated(true), 100);
    
    return () => {
      clearTimeout(timeout);
    };
  }, [hasHydrated]);
  
  return hydrated;
};

interface CartItem {
  product: any;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  setCart: (items: CartItem[]) => void;
  clearCart: () => void;
  getCartCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  setCart: (items) => set({ items }),
  clearCart: () => set({ items: [] }),
  getCartCount: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.quantity, 0);
  },
}));

