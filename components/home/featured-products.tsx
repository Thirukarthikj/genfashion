'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from '@/lib/data/products';
import { ProductCard } from '@/components/products/product-card';
import { Button } from '@/components/ui/button';

export function FeaturedProducts() {
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-semibold mb-2">Featured Products</h2>
            <p className="text-muted-foreground">
              Hand-picked pieces for the season
            </p>
          </div>
          <Button variant="outline" asChild className="group">
            <Link href="/shop?featured=true">
              View All
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
