'use client';

import Link from 'next/link';
import { ShoppingCart, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuthStore, useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { api } from '@/lib/api';

export default function Header() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { items, setCart } = useCartStore();
  const [cartCount, setCartCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const lastUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  
  useEffect(() => {
    if (!mounted) return;
    
    const userId = user?.id || null;
    
    
    if (userId && userId !== lastUserIdRef.current) {
      lastUserIdRef.current = userId;
      
      const loadCart = async () => {
        try {
          const response = await api.getCart();
          setCart(response.data.cart.items);
        } catch (error) {
          console.error('Error loading cart:', error);
        }
      };
      
      loadCart();
    }
    
    
    if (!userId) {
      lastUserIdRef.current = null;
    }
  }, [user?.id, mounted]);

  useEffect(() => {
    if (mounted) {
      
      setCartCount(items.length);
    }
  }, [mounted, items]); 

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!mounted) {
    return (
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            ShopHub
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold text-primary">
            ShopHub
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/products"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Products
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Categories
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push('/admin')}
                >
                  <LayoutDashboard className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/cart')}
                className="relative"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/profile')}
              >
                <User className="h-4 w-4 mr-2" />
                {user.firstName}
              </Button>

              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/login')}
              >
                Login
              </Button>
              <Button size="sm" onClick={() => router.push('/register')}>
                Sign Up
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

