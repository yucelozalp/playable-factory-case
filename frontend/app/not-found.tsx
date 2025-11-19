'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, Search, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function NotFound() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* 404 Animation */}
        <div className="relative">
          <div className="text-[150px] md:text-[200px] font-bold text-gray-200 select-none leading-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-bounce">
              <ShoppingBag className="h-20 w-20 md:h-24 md:w-24 text-primary/80" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Oops! Page Not Found
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            The page you're looking for seems to have wandered off. 
            Maybe it's out shopping? 🛒
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button
            size="lg"
            onClick={() => router.push('/')}
            className="w-full sm:w-auto min-w-[180px] group"
          >
            <Home className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            Back to Home
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => router.back()}
            className="w-full sm:w-auto min-w-[180px] group"
          >
            <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => router.push('/products')}
            className="w-full sm:w-auto min-w-[180px] group"
          >
            <Search className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
            Browse Products
          </Button>
        </div>

        {/* Quick Links */}
        <div className="pt-8 border-t">
          <p className="text-sm text-gray-500 mb-4">Popular pages:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => router.push('/products')}
              className="text-sm text-primary hover:underline transition-colors"
            >
              Products
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => router.push('/categories')}
              className="text-sm text-primary hover:underline transition-colors"
            >
              Categories
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => router.push('/profile')}
              className="text-sm text-primary hover:underline transition-colors"
            >
              Profile
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => router.push('/cart')}
              className="text-sm text-primary hover:underline transition-colors"
            >
              Cart
            </button>
          </div>
        </div>

        {/* Fun Fact */}
        <div className="pt-8">
          <div className="inline-block bg-primary/5 rounded-full px-6 py-3">
            <p className="text-sm text-gray-600">
              💡 <span className="font-medium">Fun fact:</span> This is error 404 because "4-0-4" = "not found"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

