'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { products } from '@/lib/data/products';
import { ProductCard } from '@/components/products/product-card';
import { Button } from '@/components/ui/button';

export function TrendingSection() {
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 3);

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Trending Now</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            The most-loved pieces our customers cannot stop talking about
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left - Large Feature Image */}
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[600px] overflow-hidden rounded-lg group">
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&q=80"
              alt="Trending Collection"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <span className="text-sm uppercase tracking-[0.2em] text-white/80">Collection</span>
              <h3 className="text-2xl lg:text-3xl font-semibold mt-2 mb-4">
                The Essential Edit
              </h3>
              <p className="text-white/80 mb-6 max-w-sm">
                A carefully curated selection of must-have pieces that transcend seasons and trends.
              </p>
              <Button
                asChild
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-black rounded-none group"
              >
                <Link href="/shop?collection=essential">
                  Explore Collection
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right - Product Grid */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
              {trendingProducts.slice(0, 2).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-secondary rounded-lg">
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-semibold">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center border-x border-border">
                <div className="text-2xl lg:text-3xl font-semibold">1000+</div>
                <div className="text-sm text-muted-foreground">Products</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-semibold">4.9</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
