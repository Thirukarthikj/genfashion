'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { ProductCard } from '@/components/products/product-card';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  const { state } = useStore();

  if (state.wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <Heart size={64} className="mx-auto mb-6 text-muted-foreground" />
          <h1 className="text-2xl font-semibold mb-2">Your wishlist is empty</h1>
          <p className="text-muted-foreground mb-8">
            Save your favorite items here to buy them later.
          </p>
          <Button asChild size="lg">
            <Link href="/shop">Start Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-secondary py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl lg:text-4xl font-semibold">My Wishlist</h1>
          <p className="text-muted-foreground mt-2">
            {state.wishlist.length} {state.wishlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {state.wishlist.map((item) => (
            <ProductCard key={item.product.id} product={item.product} />
          ))}
        </div>
      </div>
    </div>
  );
}
