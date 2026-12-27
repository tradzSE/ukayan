import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { useStore } from '../context/StoreContext';
import type {
  AvailabilityStatus,
  ClothingType,
  Condition,
  Product,
  Size,
} from '../types';
import { cn } from '../utils/format';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'featured';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-1000', label: 'Under ₱1,000', min: 0, max: 999 },
  { id: '1000-2000', label: '₱1,000 – ₱2,000', min: 1000, max: 2000 },
  { id: 'over-2000', label: 'Over ₱2,000', min: 2001, max: Infinity },
];

export function ShopPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState<string>('all');
  const [clothingType, setClothingType] = useState<ClothingType | 'all'>('all');
  const [brand, setBrand] = useState<string>(searchParams.get('brand') ?? 'all');
  const [size, setSize] = useState<Size | 'all'>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [condition, setCondition] = useState<Condition | 'all'>('all');
  const [availability, setAvailability] = useState<AvailabilityStatus | 'all'>('all');
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'newest'
  );

  // Derive unique facet options from live catalog
  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products]
  );
  const clothingTypes = useMemo(
    () => Array.from(new Set(products.map((p) => p.clothingType))).sort(),
    [products]
  );
  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products]
  );
  const sizes: Size[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];
  const conditions: Condition[] = [
    'Like New',
    'Excellent',
    'Good',
    'Vintage Distressed',
  ];
  const availabilities: AvailabilityStatus[] = ['In Stock', 'Reserved', 'Sold Out'];

  const activeFilters = useMemo(() => {
    const list: Array<{ label: string; clear: () => void }> = [];
    if (query.trim()) {
      list.push({
        label: `Search: "${query.trim()}"`,
        clear: () => {
          setQuery('');
          searchParams.delete('q');
          setSearchParams(searchParams);
        },
      });
    }
    if (category !== 'all')
      list.push({ label: `Category: ${category}`, clear: () => setCategory('all') });
    if (clothingType !== 'all')
      list.push({ label: `Type: ${clothingType}`, clear: () => setClothingType('all') });
    if (brand !== 'all')
      list.push({ label: `Brand: ${brand}`, clear: () => setBrand('all') });
    if (size !== 'all')
      list.push({ label: `Size: ${size}`, clear: () => setSize('all') });
    if (priceRange !== 'all') {
      const label = PRICE_RANGES.find((r) => r.id === priceRange)?.label ?? priceRange;
      list.push({ label: `Price: ${label}`, clear: () => setPriceRange('all') });
    }
    if (condition !== 'all')
      list.push({ label: `Condition: ${condition}`, clear: () => setCondition('all') });
    if (availability !== 'all')
      list.push({
        label: `Status: ${availability}`,
        clear: () => setAvailability('all'),
      });
    return list;
  }, [
    query,
    category,
    clothingType,
    brand,
    size,
    priceRange,
    condition,
    availability,
    searchParams,
    setSearchParams,
  ]);

  const clearAllFilters = () => {
    setQuery('');
    setCategory('all');
    setClothingType('all');
    setBrand('all');
    setSize('all');
    setPriceRange('all');
    setCondition('all');
    setAvailability('all');
    searchParams.delete('q');
    setSearchParams(searchParams);
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const range = PRICE_RANGES.find((r) => r.id === priceRange) ?? PRICE_RANGES[0];

    const list = products.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.clothingType} ${p.description} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== 'all' && p.category !== category) return false;
      if (clothingType !== 'all' && p.clothingType !== clothingType) return false;
      if (brand !== 'all' && p.brand !== brand) return false;
      if (size !== 'all' && p.size !== size) return false;
      if (p.price < range.min || p.price > range.max) return false;
      if (condition !== 'all' && p.condition !== condition) return false;
      if (availability !== 'all' && p.availability !== availability) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      // Always keep Sold Out pieces at the bottom so in-stock items appear first
      const aSold = a.availability === 'Sold Out' ? 1 : 0;
      const bSold = b.availability === 'Sold Out' ? 1 : 0;
      if (aSold !== bSold) return aSold - bSold;

      switch (sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'featured':
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return b.createdAt.localeCompare(a.createdAt);
        case 'newest':
        default:
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [
    products,
    query,
    category,
    clothingType,
    brand,
    size,
    priceRange,
    condition,
    availability,
    sort,
  ]);

  const filterPanel = (
    <div className="flex flex-col gap-7 text-[13px]">
      {/* Category */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
          Category
        </h3>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Clothing Type */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
          Clothing Type
        </h3>
        <select
          value={clothingType}
          onChange={(e) => setClothingType(e.target.value as ClothingType | 'all')}
          className="w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Types</option>
          {clothingTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Brand */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
          Brand
        </h3>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Size */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
          Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSize('all')}
            className={cn(
              'border px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] transition-colors',
              size === 'all'
                ? 'border-black bg-black text-white'
                : 'border-[#e5e5e5] bg-white text-black hover:border-black'
            )}
          >
            All
          </button>
          {sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={cn(
                'border px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] transition-colors',
                size === s
                  ? 'border-black bg-black text-white'
                  : 'border-[#e5e5e5] bg-white text-black hover:border-black'
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
          Price Range
        </h3>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((r) => (
            <label
              key={r.id}
              className="flex cursor-pointer items-center gap-2.5 text-[#262626] hover:text-black"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRange === r.id}
                onChange={() => setPriceRange(r.id)}
                className="accent-black"
              />
              <span className={priceRange === r.id ? 'font-medium text-black' : ''}>
                {r.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
          Condition
        </h3>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value as Condition | 'all')}
          className="w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Conditions</option>
          {conditions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Availability */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
          Availability
        </h3>
        <select
          value={availability}
          onChange={(e) =>
            setAvailability(e.target.value as AvailabilityStatus | 'all')
          }
          className="w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Statuses</option>
          {availabilities.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      {activeFilters.length > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="border border-black py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-black transition-colors hover:bg-black hover:text-white"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      {/* Page Heading */}
      <div className="border-b border-[#e5e5e5] pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-black sm:text-4xl">
          Shop All Pieces
        </h1>
        <p className="mt-2 max-w-xl text-[14px] text-[#262626]">
          One-of-one curated secondhand clothing. Every item is inspected, steamed,
          and measured flat before listing.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-[#e5e5e5] py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#333333]"
              strokeWidth={1.6}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by piece, brand, or SKU..."
              className="w-full border border-[#e5e5e5] bg-white py-2.5 pl-9 pr-3 text-[13px] text-black placeholder:text-[#333333] focus:border-black focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-[#e5e5e5] px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-black lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
            Filters
            {activeFilters.length > 0 && ` (${activeFilters.length})`}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <span className="tabular-nums text-[12px] text-[#262626]">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            aria-label="Sort products"
            className="border border-[#e5e5e5] bg-white px-3 py-2 text-[12px] font-medium text-black focus:border-black focus:outline-none"
          >
            <option value="newest">Sort: Newest Arrivals</option>
            <option value="price-asc">Sort: Price Low to High</option>
            <option value="price-desc">Sort: Price High to Low</option>
            <option value="featured">Sort: Featured</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-5">
          {activeFilters.map((f) => (
            <button
              key={f.label}
              type="button"
              onClick={f.clear}
              className="inline-flex items-center gap-1.5 bg-[#f5f5f5] px-3 py-1.5 text-[11px] font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              {f.label}
              <X className="h-3 w-3" strokeWidth={1.8} />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="ml-2 text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626] underline hover:text-black"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Content: Sidebar + Grid */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block xl:col-span-2">
          <div className="sticky top-24">{filterPanel}</div>
        </aside>

        <div className="lg:col-span-9 xl:col-span-10">
          {filteredProducts.length === 0 ? (
            <div className="border border-[#e5e5e5] px-6 py-20 text-center">
              <h2 className="font-display text-xl font-semibold text-black">
                No matching pieces found
              </h2>
              <p className="mt-2 text-[13px] text-[#262626]">
                Try removing one or more filters or broadening your search term.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 bg-black px-6 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#222222]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <aside className="animate-drawer-left relative flex h-full w-80 max-w-[90vw] flex-col bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-4">
              <span className="font-display text-sm font-bold uppercase tracking-[0.12em]">
                Filter Catalog
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>
            <div className="mt-6 flex-1 overflow-y-auto pr-1">{filterPanel}</div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-4 w-full bg-black py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </aside>
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
