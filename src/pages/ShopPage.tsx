import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { productService } from '../services/productService';
import { CategorySlug, FilterState, SortOption } from '../types';
import { ProductCard } from '../components/products/ProductCard';
import { cn } from '../utils/format';

const MAX_PRICE = 500;

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const allBrands = useMemo(() => productService.getAllBrands(), []);

  const [filters, setFilters] = useState<FilterState>(() => ({
    category: (searchParams.get('category') as CategorySlug) || 'all',
    brands: [],
    minPrice: 0,
    maxPrice: MAX_PRICE,
    minRating: 0,
    inStockOnly: false,
    search: searchParams.get('search') || '',
    sortBy: (searchParams.get('sort') as SortOption) || 'popular',
    dealsOnly: searchParams.get('deals') === 'true',
    newOnly: searchParams.get('new') === 'true',
  }));

  // Sync URL query params into filter state when navigating via navbar links
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: (searchParams.get('category') as CategorySlug) || 'all',
      search: searchParams.get('search') || '',
      sortBy: (searchParams.get('sort') as SortOption) || prev.sortBy,
      dealsOnly: searchParams.get('deals') === 'true',
      newOnly: searchParams.get('new') === 'true',
    }));
  }, [searchParams]);

  const filteredProducts = useMemo(
    () => productService.filterProducts(filters),
    [filters]
  );

  const toggleBrand = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      brands: [],
      minPrice: 0,
      maxPrice: MAX_PRICE,
      minRating: 0,
      inStockOnly: false,
      search: '',
      sortBy: 'popular',
      dealsOnly: false,
      newOnly: false,
    });
    setSearchParams({});
  };

  const activeFilterCount =
    (filters.category !== 'all' ? 1 : 0) +
    filters.brands.length +
    (filters.maxPrice < MAX_PRICE ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.dealsOnly ? 1 : 0) +
    (filters.newOnly ? 1 : 0) +
    (filters.search.trim() ? 1 : 0);

  const filterSidebarContent = (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
          Category
        </h3>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, category: 'all' }))}
            className={cn(
              'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors cursor-pointer',
              filters.category === 'all'
                ? 'bg-[#141413] font-semibold text-white'
                : 'text-[#6b6b66] hover:bg-[#f7f7f5] hover:text-[#141413]'
            )}
          >
            <span>All Departments</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, category: cat.slug }))}
              className={cn(
                'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors cursor-pointer',
                filters.category === cat.slug
                  ? 'bg-[#141413] font-semibold text-white'
                  : 'text-[#6b6b66] hover:bg-[#f7f7f5] hover:text-[#141413]'
              )}
            >
              <span>{cat.name}</span>
              <span className="text-xs opacity-75">{cat.productCount}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
            Max Price
          </h3>
          <span className="text-xs font-semibold tabular-nums text-[#141413]">
            Up to ${filters.maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={40}
          max={MAX_PRICE}
          step={10}
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))
          }
          className="mt-3 w-full accent-[#141413] cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#9b9b95]">
          <span>$40</span>
          <span>${MAX_PRICE}</span>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
          Brands
        </h3>
        <div className="mt-3 space-y-2">
          {allBrands.map((brand) => (
            <label
              key={brand}
              className="flex items-center gap-2.5 text-sm text-[#3d3d3a] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 rounded border-[#d6d6d0] accent-[#141413]"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
          Minimum Rating
        </h3>
        <div className="mt-3 space-y-1.5">
          {[4.8, 4.5, 4.0, 0].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, minRating: rating }))}
              className={cn(
                'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors cursor-pointer',
                filters.minRating === rating
                  ? 'bg-[#f7f7f5] font-semibold text-[#141413]'
                  : 'text-[#6b6b66] hover:bg-[#f7f7f5]'
              )}
            >
              {rating > 0 ? (
                <>
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{rating.toFixed(1)} & up</span>
                </>
              ) : (
                <span>All Ratings</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Availability & Special */}
      <div className="space-y-2.5 pt-2 border-t border-[#ededeb]">
        <label className="flex items-center gap-2.5 text-sm text-[#3d3d3a] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))
            }
            className="h-4 w-4 rounded border-[#d6d6d0] accent-[#141413]"
          />
          <span>In Stock Only</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#3d3d3a] cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(filters.dealsOnly)}
            onChange={(e) =>
              setFilters((f) => ({ ...f, dealsOnly: e.target.checked }))
            }
            className="h-4 w-4 rounded border-[#d6d6d0] accent-[#141413]"
          />
          <span>On Sale / Deals</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#3d3d3a] cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(filters.newOnly)}
            onChange={(e) =>
              setFilters((f) => ({ ...f, newOnly: e.target.checked }))
            }
            className="h-4 w-4 rounded border-[#d6d6d0] accent-[#141413]"
          />
          <span>New Arrivals</span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full rounded-full border border-[#e6e6e2] py-2.5 text-xs font-semibold text-[#141413] transition-colors hover:bg-[#f7f7f5] cursor-pointer"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#ededeb] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
          NEXORA Catalogue
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#141413] sm:text-4xl">
              {filters.category !== 'all'
                ? CATEGORIES.find((c) => c.slug === filters.category)?.name || 'Shop'
                : filters.dealsOnly
                ? 'Seasonal Deals'
                : filters.newOnly
                ? 'New Arrivals'
                : 'All Products'}
            </h1>
            <p className="mt-1 text-sm text-[#6b6b66]">
              Showing <span className="font-semibold text-[#141413]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          {/* Search + Sort + View Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9b9b95]" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, search: e.target.value }))
                }
                placeholder="Search catalogue..."
                className="h-10 w-full rounded-full border border-[#e6e6e2] bg-[#fafaf9] pl-10 pr-9 text-sm text-[#141413] placeholder:text-[#9b9b95] focus:border-[#141413] focus:bg-white focus:outline-none"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => setFilters((f) => ({ ...f, search: '' }))}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6b66] hover:text-[#141413] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((f) => ({ ...f, sortBy: e.target.value as SortOption }))
              }
              aria-label="Sort products"
              className="h-10 rounded-full border border-[#e6e6e2] bg-white px-4 py-2 text-sm font-medium leading-tight text-[#141413] focus:border-[#141413] focus:outline-none cursor-pointer"
            >
              <option value="popular">Sort: Popularity</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            <div className="hidden sm:flex items-center rounded-full border border-[#e6e6e2] bg-white p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={cn(
                  'rounded-full p-1.5 transition-colors cursor-pointer',
                  viewMode === 'grid'
                    ? 'bg-[#141413] text-white'
                    : 'text-[#6b6b66] hover:text-[#141413]'
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={cn(
                  'rounded-full p-1.5 transition-colors cursor-pointer',
                  viewMode === 'list'
                    ? 'bg-[#141413] text-white'
                    : 'text-[#6b6b66] hover:text-[#141413]'
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#e6e6e2] bg-white px-4 text-sm font-medium text-[#141413] lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-[#ededeb] bg-white p-6">
            {filterSidebarContent}
          </div>
        </aside>

        {/* Product Grid / List */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#e6e6e2] bg-[#fafaf9] py-20 px-6 text-center">
              <p className="font-display text-xl font-semibold text-[#141413]">
                No products match your filters
              </p>
              <p className="mt-2 max-w-md text-sm text-[#6b6b66]">
                Try adjusting your price range, clearing search keywords, or browsing all departments.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-full bg-[#141413] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2a2a28] cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} layout="list" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#ededeb] mb-6">
              <h2 className="font-display text-lg font-bold text-[#141413]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-1.5 hover:bg-[#f7f7f5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterSidebarContent}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-full bg-[#141413] py-3 text-sm font-semibold text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
