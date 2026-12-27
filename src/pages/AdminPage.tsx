import {
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  useStore,
} from '../context/StoreContext';
import { COLLECTIONS } from '../data/seedData';
import type {
  AvailabilityStatus,
  ClothingType,
  CollectionSlug,
  Condition,
  Product,
  Size,
} from '../types';
import { cn, formatPHP, slugify } from '../utils/format';

type Tab = 'inventory' | 'storefront';

const EMPTY_FORM: {
  name: string;
  sku: string;
  brand: string;
  category: string;
  collection: CollectionSlug;
  clothingType: ClothingType;
  price: string;
  originalPrice: string;
  size: Size;
  condition: Condition;
  conditionNote: string;
  availability: AvailabilityStatus;
  imagesText: string;
  description: string;
  detailsText: string;
  chest: string;
  length: string;
  shoulders: string;
  isNewArrival: boolean;
  isFeatured: boolean;
} = {
  name: '',
  sku: '',
  brand: '',
  category: 'Outerwear',
  collection: 'streetwear',
  clothingType: 'Outerwear',
  price: '',
  originalPrice: '',
  size: 'L',
  condition: 'Excellent',
  conditionNote: '',
  availability: 'In Stock',
  imagesText: '',
  description: '',
  detailsText: '',
  chest: '',
  length: '',
  shoulders: '',
  isNewArrival: true,
  isFeatured: false,
};

export function AdminPage() {
  const {
    products,
    siteConfig,
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleFeatured,
    toggleNewArrival,
    updateSiteConfig,
  } = useStore();

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard state
  const [tab, setTab] = useState<Tab>('inventory');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  // Storefront editor draft
  const [configDraft, setConfigDraft] = useState(siteConfig);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [products, search]);

  const stats = useMemo(
    () => ({
      total: products.length,
      inStock: products.filter((p) => p.availability === 'In Stock').length,
      featured: products.filter((p) => p.isFeatured).length,
      soldOut: products.filter((p) => p.availability === 'Sold Out').length,
    }),
    [products]
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = adminLogin(email, password);
    if (!ok) {
      setLoginError('Invalid admin email or password.');
      return;
    }
    setLoginError('');
    setEmail('');
    setPassword('');
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      sku: `TV-${Math.floor(100 + Math.random() * 900)}`,
    });
    setFormOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      sku: p.sku,
      brand: p.brand,
      category: p.category,
      collection: p.collection,
      clothingType: p.clothingType,
      price: String(p.price),
      originalPrice: p.originalPrice ? String(p.originalPrice) : '',
      size: p.size,
      condition: p.condition,
      conditionNote: p.conditionNote,
      availability: p.availability,
      imagesText: p.images.join('\n'),
      description: p.description,
      detailsText: p.details.join('\n'),
      chest: p.measurements.chest ?? '',
      length: p.measurements.length ?? '',
      shoulders: p.measurements.shoulders ?? '',
      isNewArrival: p.isNewArrival,
      isFeatured: p.isFeatured,
    });
    setFormOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name.trim() || !price || price <= 0) return;

    const images = form.imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Product = {
      id: editingId ?? `tv-${Date.now()}`,
      sku: form.sku.trim() || `TV-${Date.now().toString().slice(-4)}`,
      name: form.name.trim(),
      slug: slugify(form.name.trim()),
      brand: form.brand.trim() || 'Archive',
      category: form.category.trim() || 'Streetwear',
      collection: form.collection,
      clothingType: form.clothingType,
      price,
      originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
      size: form.size,
      condition: form.condition,
      conditionNote:
        form.conditionNote.trim() ||
        'Inspected, cleaned, and steamed prior to listing.',
      availability: form.availability,
      images:
        images.length > 0
          ? images
          : [
              'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
            ],
      description: form.description.trim() || 'Curated secondhand find.',
      details: form.detailsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      measurements: {
        ...(form.chest.trim() ? { chest: form.chest.trim() } : {}),
        ...(form.length.trim() ? { length: form.length.trim() } : {}),
        ...(form.shoulders.trim() ? { shoulders: form.shoulders.trim() } : {}),
      },
      isNewArrival: form.isNewArrival,
      isFeatured: form.isFeatured,
      createdAt: editingId
        ? products.find((p) => p.id === editingId)?.createdAt ??
          new Date().toISOString()
        : new Date().toISOString(),
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setFormOpen(false);
  };

  // Admin Login Gate
  if (!isAdminAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
        <div className="border border-[#e5e5e5] bg-white p-8 sm:p-10">
          <div className="flex h-10 w-10 items-center justify-center bg-black text-white">
            <Lock className="h-4 w-4" strokeWidth={1.8} />
          </div>
          <h1 className="mt-6 font-display text-2xl font-bold tracking-tight text-black">
            Admin Sign In
          </h1>
          <p className="mt-2 text-[13px] text-[#262626]">
            ThriftVille uses a single owner account to manage inventory, hero
            content, and Facebook Messenger order links.
          </p>

          {loginError && (
            <div className="mt-4 border border-black bg-[#f5f5f5] px-3.5 py-2.5 text-[12px] text-black">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@thriftville.ph"
                className="mt-1.5 w-full border border-[#e5e5e5] px-3.5 py-2.5 text-[13px] focus:border-black focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full border border-[#e5e5e5] px-3.5 py-2.5 text-[13px] focus:border-black focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-black py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#222222]"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 border-t border-[#e5e5e5] pt-4 text-[11px] leading-relaxed text-[#262626]">
            Demo credentials:
            <br />
            Email: <span className="font-medium text-black">{ADMIN_EMAIL}</span>
            <br />
            Password:{' '}
            <span className="font-medium text-black">{ADMIN_PASSWORD}</span>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    'mt-1 w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none';

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#e5e5e5] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-black">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-[13px] text-[#262626]">
            Manage inventory, homepage content, and your Facebook Messenger order
            link.
          </p>
        </div>
        <button
          type="button"
          onClick={adminLogout}
          className="inline-flex items-center gap-2 border border-[#e5e5e5] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-black hover:border-black"
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={1.6} />
          Sign Out
        </button>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Total Pieces', value: stats.total },
          { label: 'In Stock', value: stats.inStock },
          { label: 'Featured', value: stats.featured },
          { label: 'Sold Out', value: stats.soldOut },
        ].map((s) => (
          <div key={s.label} className="border border-[#e5e5e5] p-5">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#262626]">
              {s.label}
            </span>
            <span className="tabular-nums mt-2 block font-display text-3xl font-bold text-black">
              {s.value}
            </span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-10 flex gap-6 border-b border-[#e5e5e5]">
        {(
          [
            { id: 'inventory', label: 'Inventory' },
            { id: 'storefront', label: 'Storefront & Messenger' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              if (t.id === 'storefront') setConfigDraft(siteConfig);
            }}
            className={cn(
              'border-b-2 pb-3 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors',
              tab === t.id
                ? 'border-black text-black'
                : 'border-transparent text-[#262626] hover:text-black'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Inventory Tab */}
      {tab === 'inventory' && (
        <div className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#333333]"
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search inventory..."
                className="w-full border border-[#e5e5e5] py-2.5 pl-9 pr-3 text-[13px] focus:border-black focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 bg-black px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-white hover:bg-[#222222]"
            >
              <Plus className="h-4 w-4" strokeWidth={1.8} />
              Add Piece
            </button>
          </div>

          <div className="mt-6 overflow-x-auto border border-[#e5e5e5]">
            <table className="w-full min-w-[780px] text-left text-[13px]">
              <thead className="border-b border-[#e5e5e5] bg-[#f5f5f5] text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                <tr>
                  <th className="px-4 py-3 font-medium">Piece</th>
                  <th className="px-4 py-3 font-medium">Size / Cond.</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Flags</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5]">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-[#fafafa]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="h-12 w-9 shrink-0 bg-[#f5f5f5] object-contain p-1"
                        />
                        <div>
                          <p className="font-medium text-black">{p.name}</p>
                          <p className="text-[11px] text-[#333333]">
                            {p.brand} · {p.sku}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#262626]">
                      <span className="font-medium text-black">{p.size}</span> ·{' '}
                      {p.condition}
                    </td>
                    <td className="tabular-nums px-4 py-3 font-semibold text-black">
                      {formatPHP(p.price)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={p.availability}
                        onChange={(e) =>
                          updateProduct(p.id, {
                            availability: e.target.value as AvailabilityStatus,
                          })
                        }
                        className="border border-[#e5e5e5] bg-white px-2.5 py-1 text-[12px] focus:border-black focus:outline-none"
                      >
                        <option value="In Stock">In Stock</option>
                        <option value="Reserved">Reserved</option>
                        <option value="Sold Out">Sold Out</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleFeatured(p.id)}
                          title="Toggle featured"
                          className={cn(
                            'inline-flex items-center gap-1 border px-2 py-1 text-[10px] font-medium uppercase tracking-[0.06em]',
                            p.isFeatured
                              ? 'border-black bg-black text-white'
                              : 'border-[#e5e5e5] text-[#262626] hover:border-black'
                          )}
                        >
                          <Star
                            className="h-3 w-3"
                            fill={p.isFeatured ? 'currentColor' : 'none'}
                          />
                          Featured
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleNewArrival(p.id)}
                          className={cn(
                            'border px-2 py-1 text-[10px] font-medium uppercase tracking-[0.06em]',
                            p.isNewArrival
                              ? 'border-black bg-[#f5f5f5] text-black'
                              : 'border-[#e5e5e5] text-[#333333] hover:border-black'
                          )}
                        >
                          New
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          aria-label={`Edit ${p.name}`}
                          className="flex h-8 w-8 items-center justify-center border border-[#e5e5e5] text-black hover:border-black"
                        >
                          <Pencil className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="flex h-8 w-8 items-center justify-center border border-[#e5e5e5] text-black hover:bg-black hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Storefront & Messenger Settings Tab */}
      {tab === 'storefront' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateSiteConfig(configDraft);
          }}
          className="mt-8 max-w-3xl space-y-8"
        >
          {/* Messenger Config */}
          <section className="border border-[#e5e5e5] p-6">
            <h2 className="font-display text-lg font-bold text-black">
              Facebook Profile Ordering
            </h2>
            <p className="mt-1 text-[13px] text-[#262626]">
              Every “Order on Facebook” button will open{' '}
              <code className="bg-[#f5f5f5] px-1.5 py-0.5 text-[12px] text-black">
                {configDraft.messengerHandle?.startsWith('http')
                  ? configDraft.messengerHandle
                  : `https://www.facebook.com/${configDraft.messengerHandle || 'profile.php?id=61593796634069'}`}
              </code>{' '}
              and copy the order details so customers can click Message and paste.
            </p>
            <div className="mt-4">
              <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                Facebook Page Username or m.me Link
              </label>
              <input
                type="text"
                value={configDraft.messengerHandle}
                onChange={(e) =>
                  setConfigDraft({
                    ...configDraft,
                    messengerHandle: e.target.value,
                  })
                }
                placeholder="thriftvilleph"
                className={inputClass}
              />
            </div>
          </section>

          {/* Announcement Bar */}
          <section className="border border-[#e5e5e5] p-6">
            <h2 className="font-display text-lg font-bold text-black">
              Announcement Bar
            </h2>
            <div className="mt-4 space-y-3">
              <label className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  checked={configDraft.announcementEnabled}
                  onChange={(e) =>
                    setConfigDraft({
                      ...configDraft,
                      announcementEnabled: e.target.checked,
                    })
                  }
                  className="accent-black"
                />
                Show top announcement bar
              </label>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Announcement Text
                </label>
                <input
                  type="text"
                  value={configDraft.announcementText}
                  onChange={(e) =>
                    setConfigDraft({
                      ...configDraft,
                      announcementText: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Hero Section */}
          <section className="border border-[#e5e5e5] p-6">
            <h2 className="font-display text-lg font-bold text-black">
              Homepage Hero
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Hero Image URL
                </label>
                <input
                  type="url"
                  value={configDraft.heroImage}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, heroImage: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Brand Headline
                </label>
                <input
                  type="text"
                  value={configDraft.heroTitle}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, heroTitle: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={configDraft.heroCtaLabel}
                  onChange={(e) =>
                    setConfigDraft({
                      ...configDraft,
                      heroCtaLabel: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Editorial Quote
                </label>
                <input
                  type="text"
                  value={configDraft.heroQuote}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, heroQuote: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={configDraft.heroSubtitle}
                  onChange={(e) =>
                    setConfigDraft({
                      ...configDraft,
                      heroSubtitle: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Editorial Promo */}
          <section className="border border-[#e5e5e5] p-6">
            <h2 className="font-display text-lg font-bold text-black">
              Editorial Promotional Banner
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Image URL
                </label>
                <input
                  type="url"
                  value={configDraft.editorialImage}
                  onChange={(e) =>
                    setConfigDraft({
                      ...configDraft,
                      editorialImage: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Headline
                </label>
                <input
                  type="text"
                  value={configDraft.editorialQuote}
                  onChange={(e) =>
                    setConfigDraft({
                      ...configDraft,
                      editorialQuote: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                  Body Copy
                </label>
                <textarea
                  rows={3}
                  value={configDraft.editorialBody}
                  onChange={(e) =>
                    setConfigDraft({
                      ...configDraft,
                      editorialBody: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <button
            type="submit"
            className="bg-black px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#222222]"
          >
            Save Storefront Settings
          </button>
        </form>
      )}

      {/* Add / Edit Product Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setFormOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-4">
              <h2 className="font-display text-xl font-bold text-black">
                {editingId ? 'Edit Piece' : 'Add New Piece'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close modal"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Product Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Brand
                  </label>
                  <input
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    SKU
                  </label>
                  <input
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Price (₱) *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Original Retail Price (₱)
                  </label>
                  <input
                    type="number"
                    value={form.originalPrice}
                    onChange={(e) =>
                      setForm({ ...form, originalPrice: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Collection
                  </label>
                  <select
                    value={form.collection}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        collection: e.target.value as CollectionSlug,
                      })
                    }
                    className={inputClass}
                  >
                    {COLLECTIONS.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Clothing Type
                  </label>
                  <select
                    value={form.clothingType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        clothingType: e.target.value as ClothingType,
                      })
                    }
                    className={inputClass}
                  >
                    {[
                      'Outerwear',
                      'Hoodies & Sweatshirts',
                      'T-Shirts',
                      'Bottoms',
                      'Knitwear',
                      'Shirts',
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Size
                  </label>
                  <select
                    value={form.size}
                    onChange={(e) =>
                      setForm({ ...form, size: e.target.value as Size })
                    }
                    className={inputClass}
                  >
                    {['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Condition
                  </label>
                  <select
                    value={form.condition}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        condition: e.target.value as Condition,
                      })
                    }
                    className={inputClass}
                  >
                    {[
                      'Like New',
                      'Excellent',
                      'Good',
                      'Vintage Distressed',
                    ].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Image URLs (one per line: first is main, second is hover)
                  </label>
                  <textarea
                    rows={3}
                    value={form.imagesText}
                    onChange={(e) =>
                      setForm({ ...form, imagesText: e.target.value })
                    }
                    placeholder="https://images.unsplash.com/..."
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Condition Note
                  </label>
                  <input
                    value={form.conditionNote}
                    onChange={(e) =>
                      setForm({ ...form, conditionNote: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Chest / Waist
                  </label>
                  <input
                    value={form.chest}
                    onChange={(e) => setForm({ ...form, chest: e.target.value })}
                    placeholder="23 in"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.1em] text-[#262626]">
                    Length
                  </label>
                  <input
                    value={form.length}
                    onChange={(e) => setForm({ ...form, length: e.target.value })}
                    placeholder="27.5 in"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2 text-[13px]">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isNewArrival}
                    onChange={(e) =>
                      setForm({ ...form, isNewArrival: e.target.checked })
                    }
                    className="accent-black"
                  />
                  New Arrival
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm({ ...form, isFeatured: e.target.checked })
                    }
                    className="accent-black"
                  />
                  Featured on Home
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#e5e5e5] pt-5">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="border border-[#e5e5e5] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-black hover:border-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#222222]"
                >
                  {editingId ? 'Save Changes' : 'Add Piece'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
