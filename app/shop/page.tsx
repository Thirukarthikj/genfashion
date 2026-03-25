'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, Grid3X3, LayoutGrid, X } from 'lucide-react';
import { products, brands, subcategories, type Product } from '@/lib/data/products';
import { ProductCard } from '@/components/products/product-card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'rating';
type GridView = '3' | '4';

function ShopContent() {
  const searchParams = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [gridView, setGridView] = useState<GridView>('4');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Get initial values from URL params
  useEffect(() => {
    const category = searchParams.get('category');
    const subcategory = searchParams.get('subcategory');
    const search = searchParams.get('search');

    if (category) {
      setSelectedCategory(category);
    }
    if (subcategory) {
      setSelectedSubcategories([subcategory]);
    }
  }, [searchParams]);

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Subcategory filter
    if (selectedSubcategories.length > 0) {
      result = result.filter((p) => selectedSubcategories.includes(p.subcategory));
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // Size filter
    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [selectedCategory, selectedSubcategories, selectedBrands, selectedSizes, priceRange, sortBy, searchParams]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedSubcategories([]);
    setSelectedBrands([]);
    setSelectedSizes([]);
    setPriceRange([0, 500]);
    setCurrentPage(1);
  };

  const hasActiveFilters =
    selectedCategory ||
    selectedSubcategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedSizes.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 500;

  const currentSubcategories = selectedCategory
    ? subcategories[selectedCategory as keyof typeof subcategories]
    : [...new Set(Object.values(subcategories).flat())];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-secondary py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl lg:text-4xl font-semibold mb-2">
            {selectedCategory
              ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}'s Collection`
              : 'All Products'}
          </h1>
          <p className="text-muted-foreground">
            {filteredProducts.length} products
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={() => setIsFilterOpen(true)}
              className="flex-1"
            >
              <SlidersHorizontal size={16} className="mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  !
                </span>
              )}
            </Button>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Best Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Sidebar Filters */}
          <aside
            className={cn(
              'fixed lg:relative inset-0 z-50 lg:z-auto bg-background lg:bg-transparent lg:w-64 shrink-0',
              'transition-transform duration-300 lg:translate-x-0',
              isFilterOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
            )}
          >
            {/* Mobile filter header */}
            <div className="lg:hidden flex items-center justify-between p-4 border-b border-border">
              <span className="font-semibold">Filters</span>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="p-2 hover:bg-secondary rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="h-full overflow-y-auto p-4 lg:p-0 space-y-6 lg:sticky lg:top-32">
              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  className="w-full justify-start text-destructive"
                  onClick={clearFilters}
                >
                  <X size={16} className="mr-2" />
                  Clear All Filters
                </Button>
              )}

              {/* Categories */}
              <div>
                <h3 className="font-semibold mb-3">Category</h3>
                <div className="space-y-2">
                  {['men', 'women', 'kids'].map((cat) => (
                    <label
                      key={cat}
                      className={cn(
                        'flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors',
                        selectedCategory === cat
                          ? 'bg-secondary'
                          : 'hover:bg-secondary/50'
                      )}
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => {
                          setSelectedCategory(cat);
                          setSelectedSubcategories([]);
                          setCurrentPage(1);
                        }}
                        className="sr-only"
                      />
                      <span className="capitalize">{cat}</span>
                    </label>
                  ))}
                  {selectedCategory && (
                    <button
                      className="text-sm text-muted-foreground hover:text-foreground"
                      onClick={() => setSelectedCategory(null)}
                    >
                      Show All
                    </button>
                  )}
                </div>
              </div>

              {/* Subcategories */}
              <div>
                <h3 className="font-semibold mb-3">Type</h3>
                <div className="space-y-2">
                  {currentSubcategories.map((subcat) => (
                    <label key={subcat} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedSubcategories.includes(subcat)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedSubcategories([...selectedSubcategories, subcat]);
                          } else {
                            setSelectedSubcategories(
                              selectedSubcategories.filter((s) => s !== subcat)
                            );
                          }
                          setCurrentPage(1);
                        }}
                      />
                      <span className="text-sm">{subcat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold mb-3">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={(v) => {
                    setPriceRange(v);
                    setCurrentPage(1);
                  }}
                  max={500}
                  min={0}
                  step={10}
                  className="mb-2"
                />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              {/* Brands */}
              <div>
                <h3 className="font-semibold mb-3">Brand</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedBrands([...selectedBrands, brand]);
                          } else {
                            setSelectedBrands(selectedBrands.filter((b) => b !== brand));
                          }
                          setCurrentPage(1);
                        }}
                      />
                      <span className="text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="font-semibold mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        if (selectedSizes.includes(size)) {
                          setSelectedSizes(selectedSizes.filter((s) => s !== size));
                        } else {
                          setSelectedSizes([...selectedSizes, size]);
                        }
                        setCurrentPage(1);
                      }}
                      className={cn(
                        'px-3 py-1.5 text-sm border rounded-md transition-colors',
                        selectedSizes.includes(size)
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'border-border hover:border-foreground'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Apply Button */}
              <div className="lg:hidden pt-4">
                <Button className="w-full" onClick={() => setIsFilterOpen(false)}>
                  Show {filteredProducts.length} Results
                </Button>
              </div>
            </div>
          </aside>

          {/* Mobile backdrop */}
          {isFilterOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsFilterOpen(false)}
            />
          )}

          {/* Main Content */}
          <div className="flex-1">
            {/* Desktop Toolbar */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Showing {paginatedProducts.length} of {filteredProducts.length}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setGridView('3')}
                    className={cn(
                      'p-2 rounded transition-colors',
                      gridView === '3' ? 'bg-secondary' : 'hover:bg-secondary'
                    )}
                    aria-label="3 columns"
                  >
                    <Grid3X3 size={18} />
                  </button>
                  <button
                    onClick={() => setGridView('4')}
                    className={cn(
                      'p-2 rounded transition-colors',
                      gridView === '4' ? 'bg-secondary' : 'hover:bg-secondary'
                    )}
                    aria-label="4 columns"
                  >
                    <LayoutGrid size={18} />
                  </button>
                </div>

                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Best Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Product Grid */}
            {paginatedProducts.length > 0 ? (
              <>
                <div
                  className={cn(
                    'grid gap-4 lg:gap-6',
                    gridView === '3'
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  )}
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <Button
                      variant="outline"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                    >
                      Previous
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={cn(
                          'w-10 h-10 rounded-md text-sm font-medium transition-colors',
                          currentPage === page
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-secondary'
                        )}
                      >
                        {page}
                      </button>
                    ))}
                    <Button
                      variant="outline"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(currentPage + 1)}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query
                </p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><span className="text-muted-foreground">Loading...</span></div>}>
      <ShopContent />
    </Suspense>
  );
}
