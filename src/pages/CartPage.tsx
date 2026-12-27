import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
  buildBagOrderMessage,
  buildMessengerUrl,
  copyOrderAndNotify,
  formatPHP,
} from '../utils/format';

export function CartPage() {
  const {
    cart,
    products,
    siteConfig,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  const items = cart
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      if (!product) return null;
      return { ...ci, product };
    })
    .filter((i): i is NonNullable<typeof i> => i !== null);

  const messengerUrl = buildMessengerUrl(
    siteConfig.messengerHandle,
    buildBagOrderMessage(items, cartSubtotal)
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#e5e5e5] pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Order Bag
          </h1>
          <p className="tabular-nums mt-2 text-[14px] text-[#262626]">
            {items.reduce((s, i) => s + i.quantity, 0)} piece(s) selected to order
            via Facebook Messenger.
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#262626] underline hover:text-black"
          >
            Clear Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center border border-[#e5e5e5] px-6 py-24 text-center">
          <ShoppingBag className="h-8 w-8 text-[#333333]" strokeWidth={1.3} />
          <h2 className="mt-4 font-display text-xl font-semibold text-black">
            Your order bag is empty
          </h2>
          <p className="mt-2 max-w-sm text-[13px] text-[#262626]">
            Add multiple pieces here to send one combined order message, or order
            any item directly from its product page.
          </p>
          <Link
            to="/shop"
            className="mt-7 bg-black px-7 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#222222]"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Bag Items */}
          <div className="divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5] lg:col-span-8">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-5 py-6">
                <Link
                  to={`/product/${product.slug}`}
                  className="aspect-[3/4] w-24 shrink-0 overflow-hidden bg-[#f5f5f5] sm:w-28"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-contain p-2"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#333333]">
                        {product.brand} · {product.sku}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="mt-0.5 block font-sans text-[15px] font-medium text-black hover:underline"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 font-sans text-[12px] font-normal text-[#262626]">
                        Size {product.size} · {product.condition}
                      </p>
                    </div>
                    <p className="tabular-nums font-sans text-[15px] font-semibold text-black">
                      {formatPHP(product.price * quantity)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#e5e5e5]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center text-black hover:bg-[#f5f5f5]"
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                      <span className="tabular-nums w-9 text-center text-[12px] font-medium">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center text-black hover:bg-[#f5f5f5]"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626] hover:text-black"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4">
            <div className="bg-[#f5f5f5] p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-black">
                Ready to Order?
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#262626]">
                No account or checkout form needed. Send this exact list to our
                Facebook Messenger page and we’ll confirm availability, shipping
                fee, and payment details directly.
              </p>

              <div className="mt-6 flex items-baseline justify-between border-t border-black pt-4">
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-black">
                  Estimated Subtotal
                </span>
                <span className="tabular-nums font-display text-xl font-bold text-black">
                  {formatPHP(cartSubtotal)}
                </span>
              </div>

              <a
                href={messengerUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  copyOrderAndNotify(
                    buildBagOrderMessage(items, cartSubtotal),
                    showToast
                  )
                }
                className="mt-6 flex w-full items-center justify-center gap-2 bg-black py-4 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#222222]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                Order All on Facebook
              </a>

              <Link
                to="/shop"
                className="mt-3 block text-center text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626] underline hover:text-black"
              >
                Continue Browsing
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
