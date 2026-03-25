'use client';

import Image from 'next/image';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/lib/context/store-context';
import { type Product } from '@/lib/data/products';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToWishlist, removeFromWishlist, isInWishlist, addToCart, toggleCart } = useStore();
  const inWishlist = isInWishlist(product.id);

  const router = useRouter();

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      product,
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0].name,
    });
    toggleCart(true);
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/product/${product.id}`);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as Element).tagName === 'BUTTON' || (e.target as Element).closest('button')) {
      return;
    }
    router.push(`/product/${product.id}`);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className={cn('group block', className)}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          router.push(`/product/${product.id}`);
        }
      }}
    >
      <div className="product-card bg-card rounded-lg overflow-hidden">
        {/* Image Container */}
        <div 
          className="relative aspect-[3/4] overflow-hidden bg-secondary"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {product.isNew && (
              <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded">
                New
              </span>
            )}
            {discount > 0 && (
              <span className="bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
                -{discount}%
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className={cn(
              'absolute top-3 right-3 p-2 rounded-full transition-all duration-300 z-10',
              'bg-background/80 backdrop-blur-sm hover:bg-background',
              inWishlist ? 'text-accent' : 'text-foreground'
            )}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={18}
              className={cn(inWishlist && 'fill-current')}
            />
          </button>

          {/* Quick Actions - Visible on hover */}
          <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <Button
              variant="secondary"
              size="sm"
              className="flex-1 bg-background/90 backdrop-blur-sm hover:bg-background z-10"
              onClick={handleQuickAdd}
            >
              <ShoppingBag size={16} className="mr-2" />
              Quick Add
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="bg-background/90 backdrop-blur-sm hover:bg-background shrink-0 z-10"
              onClick={handleViewDetails}
            >
              <Eye size={16} />
              <span className="sr-only">View details</span>
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {product.brand}
            </p>
            {product.rating && (
              <div className="flex items-center gap-1">
                <span className="text-xs text-muted-foreground">
                  {product.rating}
                </span>
                <svg
                  className="w-3 h-3 text-yellow-500 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              </div>
            )}
          </div>

          <h3 className="font-medium text-sm leading-tight line-clamp-2 group-hover:text-accent transition-colors cursor-pointer">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mt-2">
            <span className="font-semibold">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Color swatches */}
          <div className="flex items-center gap-1 mt-3">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                className="w-4 h-4 rounded-full border border-border cursor-pointer"
                style={{ backgroundColor: color.hex }}
                title={color.name}
                onClick={(e) => e.stopPropagation()}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-muted-foreground">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

