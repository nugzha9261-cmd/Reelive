/** Launch discount shown on the paywall. The App Store price is the discounted price. */
export const LAUNCH_DISCOUNT_PERCENT = 30;

/**
 * The crossed-out "before discount" price for a real App Store price, so that
 * the store price equals it minus the discount. Nothing changes in the store.
 */
export function originalPrice(storePrice: number, discountPercent = LAUNCH_DISCOUNT_PERCENT): number {
  return Math.round((storePrice / (1 - discountPercent / 100)) * 100) / 100;
}

export function formatOriginalPrice(
  storePrice: number | undefined | null,
  currencyCode: string | undefined | null,
  discountPercent = LAUNCH_DISCOUNT_PERCENT,
): string | null {
  if (!storePrice || !currencyCode) return null;
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: currencyCode }).format(
      originalPrice(storePrice, discountPercent),
    );
  } catch {
    return null;
  }
}
