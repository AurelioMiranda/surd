export const CART_STORAGE_KEY = 'surd_cart_products_v1';
export const CART_EVENT = 'surd:cart-updated';

export function readStoredCart() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeStoredCart(products) {
  if (typeof window === 'undefined') return;
  try {
    // Only persist serializable product metadata (File objects cannot be serialized)
    const serializable = (products || []).map(({ imageFile, ...rest }) => rest);
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable));
    window.dispatchEvent(
      new CustomEvent(CART_EVENT, { detail: { count: serializable.length } })
    );
  } catch {
    // ignore storage quota errors
  }
}

export function getStoredCartCount() {
  return readStoredCart().length;
}
