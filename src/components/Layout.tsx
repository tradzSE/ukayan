import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
  ArrowRight,
} from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { cn, formatPHP } from '../utils/format';

export function Layout({ children }: { children: ReactNode }) {
  const {
    siteConfig,
    cartCount,
    wishlist,
    products,
    toasts,
    searchOpen,
    setSearchOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.clothingType.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'nav-link-underline font-sans text-[12px] font-medium uppercase tracking-[0.1em] transition-colors duration-200',
      isActive ? 'is-active text-black' : 'text-[#262626] hover:text-black'
    );

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      {/* Announcement Bar */}
      {siteConfig.announcementEnabled && siteConfig.announcementText && (
        <div className="bg-black px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-white">
          {siteConfig.announcementText}
        </div>
      )}

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-[#e5e5e5] bg-white">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-3 items-center px-4 sm:px-6 lg:px-10">
          {/* Left: Mobile Menu / Desktop Navigation Links */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center text-black md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
            <nav className="hidden items-center gap-6 md:flex lg:gap-7" aria-label="Main navigation">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/shop" className={navLinkClass}>
                Shop
              </NavLink>
              <NavLink to="/collections" className={navLinkClass}>
                Collections
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <div className="flex items-center justify-center">
            <Link
              to="/"
              className="font-logo text-[28px] font-normal uppercase leading-none tracking-[0.06em] text-black sm:text-[30px]"
            >
              THRIFTVILLE
            </Link>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex h-9 w-9 items-center justify-center text-black transition-colors hover:text-[#262626]"
              aria-label="Search catalog"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>
            <Link
              to="/wishlist"
              className="relative flex h-9 w-9 items-center justify-center text-black transition-colors hover:text-[#262626]"
              aria-label="Wishlist"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="tabular-nums absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-black px-1 text-[9px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="relative flex h-9 w-9 items-center justify-center text-black transition-colors hover:text-[#262626]"
              aria-label={`Shopping bag with ${cartCount} items`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="tabular-nums absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-black px-1 text-[9px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Expandable Search Panel */}
        {searchOpen && (
          <div className="animate-panel-drop border-t border-[#e5e5e5] bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 border-b border-black pb-3"
              >
                <Search className="h-4 w-4 shrink-0 text-[#262626]" strokeWidth={1.6} />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jackets, hoodies, vintage tees, brands..."
                  className="w-full bg-transparent text-sm text-black placeholder:text-[#333333] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[11px] uppercase tracking-[0.1em] text-[#262626] hover:text-black"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-black hover:text-[#262626]"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </form>

              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                  <span>
                    {searchQuery ? 'Matching Pieces' : 'Suggested Pieces'}
                  </span>
                  <Link
                    to="/shop"
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-1 text-black hover:underline"
                  >
                    View all
                    <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
                  </Link>
                </div>

                {searchResults.length === 0 ? (
                  <p className="py-6 text-sm text-[#262626]">
                    No pieces found for "{searchQuery}". Try searching by brand or clothing type.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                    {searchResults.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group block"
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-[#f5f5f5]">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 truncate font-sans text-[12px] font-medium text-black">
                          {p.name}
                        </p>
                        <p className="tabular-nums font-sans text-[12px] font-semibold text-[#262626]">
                          {formatPHP(p.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="animate-drawer-left relative flex h-full w-72 max-w-[85vw] flex-col bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-4">
              <span className="font-logo text-[26px] font-normal uppercase leading-none tracking-[0.06em] text-black">
                THRIFTVILLE
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="text-black"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-4">
              {[
                { to: '/', label: 'Home' },
                { to: '/shop', label: 'Shop All' },
                { to: '/collections', label: 'Collections' },
                { to: '/wishlist', label: `Wishlist (${wishlist.length})` },
                { to: '/cart', label: `Order Bag (${cartCount})` },
                { to: '/about', label: 'About ThriftVille' },
                { to: '/contact', label: 'Contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-[14px] font-medium uppercase tracking-[0.08em] text-black hover:text-[#262626]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto border-t border-[#e5e5e5] pt-4 text-[12px] text-[#262626]">
              Curated secondhand. One piece at a time.
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-[#e5e5e5] bg-white font-sans font-normal">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-4">
              <Link
                to="/"
                className="font-logo text-[30px] font-normal uppercase leading-none tracking-[0.06em] text-black"
              >
                THRIFTVILLE
              </Link>
              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#262626]">
                Independent online thrift store specializing in curated secondhand
                streetwear, sportswear, vintage outerwear, and everyday essentials.
                Every piece is inspected, cleaned, and measured by hand.
              </p>
              <div className="mt-5 flex items-center gap-4 text-[#262626]">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="transition-colors duration-200 hover:text-black"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="transition-colors duration-200 hover:text-black"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  >
                    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.27 0 .53.04.77.12V9.69a5.7 5.7 0 0 0-.77-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.34 7.34 0 0 0 4.28 1.37V7.3a4.28 4.28 0 0 1-3.22-1.48Z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61593796634069"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="transition-colors duration-200 hover:text-black"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  >
                    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46h1.59V4.46c-.28-.04-1.22-.12-2.32-.12-2.3 0-3.87 1.4-3.87 3.98v2.18H7.8v3h2.59V21h3.11Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Shop column */}
            <div className="md:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
                Shop
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-[#262626]">
                <li>
                  <Link to="/shop" className="hover:text-black">
                    All Pieces
                  </Link>
                </li>
                <li>
                  <Link to="/collections/sportswear" className="hover:text-black">
                    Sportswear
                  </Link>
                </li>
                <li>
                  <Link to="/collections/streetwear" className="hover:text-black">
                    Streetwear
                  </Link>
                </li>
                <li>
                  <Link to="/collections/vintage-finds" className="hover:text-black">
                    Vintage Finds
                  </Link>
                </li>
                <li>
                  <Link to="/collections/everyday-wear" className="hover:text-black">
                    Everyday Wear
                  </Link>
                </li>
                <li>
                  <Link to="/collections/graphic-tees" className="hover:text-black">
                    Graphic Tees
                  </Link>
                </li>
              </ul>
            </div>

            {/* Store column */}
            <div className="md:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
                Store
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-[#262626]">
                <li>
                  <Link to="/about" className="hover:text-black">
                    About ThriftVille
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-black">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Policies column */}
            <div className="md:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
                Information
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-[#262626]">
                <li>
                  <Link to="/contact#shipping" className="hover:text-black">
                    Shipping Information
                  </Link>
                </li>
                <li>
                  <Link to="/contact#returns" className="hover:text-black">
                    Returns & Refund Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact#privacy" className="hover:text-black">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact#terms" className="hover:text-black">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#e5e5e5] pt-6 text-[12px] text-[#262626] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} ThriftVille. All rights reserved.</p>
            <p className="inline-flex items-center gap-2">
              <svg
                viewBox="0 0 36 24"
                className="h-3.5 w-5 shrink-0 border border-[#e5e5e5]"
                role="img"
                aria-label="Philippines flag"
              >
                <rect width="36" height="12" fill="#0038A8" />
                <rect y="12" width="36" height="12" fill="#CE1126" />
                <polygon points="0,0 16,12 0,24" fill="#FFFFFF" />
                <circle cx="5.2" cy="12" r="2.2" fill="#FCD116" />
                <circle cx="2" cy="4.2" r="0.8" fill="#FCD116" />
                <circle cx="2" cy="19.8" r="0.8" fill="#FCD116" />
                <circle cx="12.2" cy="12" r="0.8" fill="#FCD116" />
              </svg>
              <span>Philippines · Prices in PHP (₱)</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Minimalist Toasts */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="animate-fade-in bg-black px-4 py-3 text-[12px] font-medium tracking-[0.04em] text-white"
            >
              {toast.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
