export type StripeVariant = 'default' | 'next-to-last' | 'last';

/** Picks the section-header variant from a row's position, like the Figma trees. */
export function stripeVariantFor(index: number, count: number): StripeVariant {
  if (index === count - 1) return 'last';
  if (index === count - 2) return 'next-to-last';
  return 'default';
}
