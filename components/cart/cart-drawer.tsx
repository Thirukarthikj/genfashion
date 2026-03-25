'use client';

import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/lib/context/store-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function CartDrawer() {
  const { state, toggleCart, removeFromCart, updateCartQuantity, cartTotal, cartCount } = useStore();

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-50 bg-black/50 transition-opacity duration-300',
          state.isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
        onClick={() => toggleCart(false)}
      />

      {/* Drawer */}
      <div
        className={cn(
          'fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-background shadow-xl transition-transform duration-300 flex flex-col',
          state.isCartOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} />
            <span className="font-semibold">Your Cart</span>
            <span className="text-sm text-muted-foreground">({cartCount} items)</span>
          </div>
          <button
            className="p-2 hover:bg-secondary rounded-full transition-colors"
            onClick={() => toggleCart(false)}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {state.cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Looks like you have not added anything to your cart yet.
              </p>
              <Button asChild onClick={() => toggleCart(false)}>
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {state.cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4 p-3 bg-secondary rounded-lg"
                >
                  <div className="relative w-20 h-24 rounded-md overflow-hidden shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Size: {item.size} | Color: {item.color}
                    </p>
                    <p className="font-semibold text-sm mt-2">
                      ${item.product.price.toFixed(2)}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-1 hover:bg-muted rounded transition-colors"
                          onClick={() =>
                            updateCartQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          className="p-1 hover:bg-muted rounded transition-colors"
                          onClick={() =>
                            updateCartQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                        onClick={() =>
                          removeFromCart(item.product.id, item.size, item.color)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {state.cart.length > 0 && (
          <div className="border-t border-border p-4 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-semibold">
                {cartTotal >= 100 ? 'Free' : '$9.99'}
              </span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold pt-2 border-t border-border">
              <span>Total</span>
              <span>${(cartTotal + (cartTotal >= 100 ? 0 : 9.99)).toFixed(2)}</span>
            </div>
            <div className="grid gap-2">
              <Button asChild size="lg" className="w-full" onClick={() => toggleCart(false)}>
                <Link href="/checkout">Checkout</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => toggleCart(false)}
                asChild
              >
                <Link href="/cart">View Cart</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
