'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X, 
  Sun, 
  Moon,
  ChevronDown 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/lib/context/store-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CartDrawer } from '@/components/cart/cart-drawer';

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { 
    href: '/shop?category=men', 
    label: 'Men',
    submenu: [
      { href: '/shop?category=men&subcategory=T-Shirts', label: 'T-Shirts' },
      { href: '/shop?category=men&subcategory=Jeans', label: 'Jeans' },
      { href: '/shop?category=men&subcategory=Blazers', label: 'Blazers' },
      { href: '/shop?category=men&subcategory=Shorts', label: 'Shorts' },
    ]
  },
  { 
    href: '/shop?category=women', 
    label: 'Women',
    submenu: [
      { href: '/shop?category=women&subcategory=Dresses', label: 'Dresses' },
      { href: '/shop?category=women&subcategory=Coats', label: 'Coats' },
      { href: '/shop?category=women&subcategory=Sweaters', label: 'Sweaters' },
      { href: '/shop?category=women&subcategory=Activewear', label: 'Activewear' },
    ]
  },
  { 
    href: '/shop?category=kids', 
    label: 'Kids',
    submenu: [
      { href: '/shop?category=kids&subcategory=T-Shirts', label: 'T-Shirts' },
      { href: '/shop?category=kids&subcategory=Hoodies', label: 'Hoodies' },
      { href: '/shop?category=kids&subcategory=Jackets', label: 'Jackets' },
    ]
  },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { cartCount, toggleCart, state, toggleDarkMode, setSearchQuery } = useStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchValue);
    if (searchValue.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchValue)}`;
    }
    setIsSearchOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        {/* Top announcement bar */}
        <div className="bg-primary text-primary-foreground text-center py-2 text-sm">
          Free shipping on orders over ₹10000 | Use code WELCOME15 for 15% off
          
        </div>

        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link 
              href="/" 
              className="text-2xl lg:text-3xl font-semibold tracking-tight"
            >
              Gen Fashion
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                link.submenu ? (
                  <DropdownMenu key={link.href}>
                    <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                      <ChevronDown size={14} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center" className="w-48">
                      <DropdownMenuItem asChild>
                        <Link href={link.href} className="w-full">
                          All {link.label}
                        </Link>
                      </DropdownMenuItem>
                      {link.submenu.map((sublink) => (
                        <DropdownMenuItem key={sublink.href} asChild>
                          <Link href={sublink.href} className="w-full">
                            {sublink.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'text-sm font-medium transition-colors hover:text-foreground',
                      pathname === link.href
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </div>

            {/* Right side icons */}
            <div className="flex items-center gap-2 lg:gap-4">
              {/* Search */}
              <button
                className="p-2 hover:bg-secondary rounded-full transition-colors"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Dark mode toggle */}
              <button
                className="p-2 hover:bg-secondary rounded-full transition-colors hidden sm:flex"
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
              >
                {state.isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="p-2 hover:bg-secondary rounded-full transition-colors hidden sm:flex"
                aria-label="Wishlist"
              >
                <Heart size={20} />
              </Link>

              {/* User account */}
              <Link
                href={state.user ? '/account' : '/login'}
                className="p-2 hover:bg-secondary rounded-full transition-colors"
                aria-label="Account"
              >
                <User size={20} />
              </Link>

              {/* Cart */}
              <button
                className="p-2 hover:bg-secondary rounded-full transition-colors relative"
                onClick={() => toggleCart(true)}
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </nav>
        </div>

        {/* Search overlay */}
        <div
          className={cn(
            'absolute top-full left-0 right-0 bg-background border-b border-border transition-all duration-300 overflow-hidden',
            isSearchOpen ? 'max-h-24 py-4' : 'max-h-0 py-0'
          )}
        >
          <form onSubmit={handleSearch} className="container mx-auto px-4">
            <div className="flex gap-4 max-w-2xl mx-auto">
              <Input
                type="search"
                placeholder="Search products..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="flex-1"
                autoFocus={isSearchOpen}
              />
              <Button type="submit" variant="default">
                Search
              </Button>
            </div>
          </form>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          isMobileMenuOpen ? 'visible' : 'invisible'
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-black/50 transition-opacity duration-300',
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu panel */}
        <div
          className={cn(
            'absolute top-0 left-0 bottom-0 w-80 max-w-[80vw] bg-background shadow-xl transition-transform duration-300',
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <span className="text-xl font-semibold">Menu</span>
            <button
              className="p-2 hover:bg-secondary rounded-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <nav className="p-4">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'block py-3 px-4 rounded-lg text-lg font-medium transition-colors',
                      pathname === link.href
                        ? 'bg-secondary text-foreground'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.submenu && (
                    <ul className="ml-4 mt-1 space-y-1">
                      {link.submenu.map((sublink) => (
                        <li key={sublink.href}>
                          <Link
                            href={sublink.href}
                            className="block py-2 px-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {sublink.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-8 border-t border-border">
              <div className="flex items-center justify-between px-4">
                <span className="text-sm font-medium">Dark Mode</span>
                <button
                  className="p-2 hover:bg-secondary rounded-full transition-colors"
                  onClick={toggleDarkMode}
                >
                  {state.isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
}
