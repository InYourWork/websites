export interface CartLine { key: string; qty: number; }
export function normalizeCart(value: unknown, productKeys: readonly string[]): CartLine[] {
  if (!Array.isArray(value)) return [];
  const items = new Map<string, number>();
  for (const line of value) {
    if (!line || typeof line !== 'object') continue;
    const { key, qty } = line as Record<string, unknown>;
    if (typeof key !== 'string' || !productKeys.includes(key) || typeof qty !== 'number' || !Number.isInteger(qty) || qty < 1) continue;
    items.set(key, Math.min(99, (items.get(key) || 0) + qty));
  }
  return Array.from(items, ([key, qty]) => ({ key, qty }));
}
