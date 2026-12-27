import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_PRODUCTS, INITIAL_SITE_CONFIG } from '../data/seedData';
import type { CartItem, Product, SiteConfig } from '../types';

const STORAGE_KEYS = {
  products: 'tv_products_v7',
  siteConfig: 'tv_site_config_v7',
  cart: 'tv_cart_v7',
  wishlist: 'tv_wishlist_v7',
  recentlyViewed: 'tv_recently_viewed_v1',
  adminAuth: 'tv_admin_auth_v7',
};

// Demo Admin credentials (changeable in production with real backend auth)
export const ADMIN_EMAIL = 'admin@thriftville.ph';
export const ADMIN_PASSWORD = 'thriftville2026';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  products: Product[];
  siteConfig: SiteConfig;
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  cartCount: number;
  cartSubtotal: number;
  toasts: ToastMessage[];
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  showToast: (text: string) => void;

  // Admin auth
  isAdminAuthenticated: boolean;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;

  // Cart (Saved Bag for multi-item Messenger orders)
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  // Wishlist
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Recently Viewed
  recordRecentlyViewed: (productId: string) => void;

  // Product Admin actions
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleFeatured: (id: string) => void;
  toggleNewArrival: (id: string) => void;

  // Site Config Admin actions
  updateSiteConfig: (updates: Partial<SiteConfig>) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() =>
    readStorage(STORAGE_KEYS.siteConfig, INITIAL_SITE_CONFIG)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage(STORAGE_KEYS.cart, [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, [])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.recentlyViewed, [])
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    readStorage(STORAGE_KEYS.adminAuth, false)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.siteConfig, JSON.stringify(siteConfig));
  }, [siteConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.recentlyViewed,
      JSON.stringify(recentlyViewed)
    );
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.adminAuth,
      JSON.stringify(isAdminAuthenticated)
    );
  }, [isAdminAuthenticated]);

  const showToast = (text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const adminLogin = (email: string, password: string): boolean => {
    const ok =
      email.trim().toLowerCase() === ADMIN_EMAIL &&
      password === ADMIN_PASSWORD;
    if (ok) {
      setIsAdminAuthenticated(true);
      showToast('Signed in as Admin');
    }
    return ok;
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    showToast('Signed out of Admin');
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const addToCart = (productId: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    if (product.availability === 'Sold Out') {
      showToast('This piece is already sold out.');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId
            ? { ...i, quantity: Math.min(i.quantity + quantity, 5) }
            : i
        );
      }
      return [...prev, { productId, quantity }];
    });
    showToast(`Added "${product.name}" to bag`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, quantity: Math.min(quantity, 5) } : i
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved "${product.name}" to wishlist`);
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const recordRecentlyViewed = (productId: string) => {
    setRecentlyViewed((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(
        0,
        6
      );
      if (
        next.length === prev.length &&
        next.every((id, i) => id === prev[i])
      ) {
        return prev;
      }
      return next;
    });
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    showToast(`Added "${product.name}" to catalog`);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    showToast('Product updated');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((i) => i.productId !== id));
    setWishlist((prev) => prev.filter((wid) => wid !== id));
    showToast('Product removed from catalog');
  };

  const toggleFeatured = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isFeatured: !p.isFeatured } : p
      )
    );
  };

  const toggleNewArrival = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isNewArrival: !p.isNewArrival } : p
      )
    );
  };

  const updateSiteConfig = (updates: Partial<SiteConfig>) => {
    setSiteConfig((prev) => ({ ...prev, ...updates }));
    showToast('Storefront settings saved');
  };

  const value: StoreContextValue = {
    products,
    siteConfig,
    cart,
    wishlist,
    recentlyViewed,
    cartCount,
    cartSubtotal,
    toasts,
    searchOpen,
    setSearchOpen,
    showToast,
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleFeatured,
    toggleNewArrival,
    updateSiteConfig,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
