export const BRAND = {
  name: "AFRO ATELIER",
  shortName: "AA",
  tagline: "Contemporary African Tailoring & Heritage Textiles",
  description:
    "Small-batch silhouettes crafted in Lagos from hand-loomed Aso-Oke, natural indigo Adire, and architectural linen.",
  city: "Lagos, Nigeria",
  email: "atelier@afroatelier.example",
  instagram: "@afroatelier.ng",
  currency: {
    code: "NGN" as const,
    symbol: "₦",
    locale: "en-NG",
  },
  shipping: {
    lagosFlatNgn: 4500,
    nationwideFlatNgn: 7500,
    freeThresholdNgn: 250000,
  },
} as const;

export function formatNgn(amount: number): string {
  return `${BRAND.currency.symbol}${amount.toLocaleString(BRAND.currency.locale)}`;
}
