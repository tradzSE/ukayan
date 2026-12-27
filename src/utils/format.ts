import type { Product } from '../types';

export function formatPHP(amount: number): string {
  return `₱${amount.toLocaleString('en-PH', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function buildMessengerUrl(handle: string, _message?: string): string {
  const trimmed = handle.trim();
  if (!trimmed) {
    return 'https://www.facebook.com/profile.php?id=61593796634069';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const cleanHandle = trimmed
    .replace(/^(www\.)?(m\.me|facebook\.com)\//i, '')
    .replace(/\/+$/, '');
  return `https://www.facebook.com/${cleanHandle}`;
}

export async function copyOrderAndNotify(
  message: string,
  showToast: (text: string) => void
): Promise<void> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(message);
      showToast('Order details copied. Click Message on Facebook and paste.');
    }
  } catch {
    // Clipboard unavailable; Facebook profile still opens normally.
  }
}

export function buildSingleOrderMessage(product: Product): string {
  const lines = [
    `Hi ThriftVille! I'd like to order this piece:`,
    ``,
    `Item: ${product.name}`,
    `SKU: ${product.sku}`,
    `Brand: ${product.brand}`,
    `Size: ${product.size}`,
    `Condition: ${product.condition}`,
    `Price: ${formatPHP(product.price)}`,
    ``,
    `Is this still available?`,
  ];
  return lines.join('\n');
}

export function buildBagOrderMessage(
  items: Array<{ product: Product; quantity: number }>,
  total: number
): string {
  const lines = [
    `Hi ThriftVille! I'd like to order these pieces:`,
    ``,
    ...items.map(
      ({ product, quantity }, i) =>
        `${i + 1}. ${product.name} (${product.sku}), Size ${product.size}, ${product.condition} × ${quantity} = ${formatPHP(product.price * quantity)}`
    ),
    ``,
    `Estimated Total: ${formatPHP(total)}`,
    ``,
    `Please confirm availability and shipping details. Thank you!`,
  ];
  return lines.join('\n');
}
