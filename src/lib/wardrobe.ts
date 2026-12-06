import { getProductBySlug, PRODUCTS, type Product } from "./catalog";

export type WardrobeSlotKey =
  | "cap"
  | "hijab"
  | "sunglasses"
  | "jewellery"
  | "outerwear"
  | "top"
  | "bottom"
  | "footwear"
  | "bag";

export interface WardrobeSelection {
  capSlug: string | null;
  hijabSlug: string | null;
  sunglassesSlug: string | null;
  jewellerySlug: string | null;
  outerwearSlug: string | null;
  topSlug: string | null;
  bottomSlug: string | null;
  footwearSlug: string | null;
  bagSlug: string | null;
}

export interface CuratedPreset {
  id: string;
  name: string;
  selection: WardrobeSelection;
  stylingNote: string;
}

/**
 * Phase 2 ("Wardrobe Version 2") extension contract for AI Virtual Try-On.
 * Kept typed here so an external try-on route can plug into /wardrobe cleanly later.
 */
export interface VirtualTryOnRequest {
  modelPresetId?: string;
  garmentSlugs: string[];
}

export interface VirtualTryOnResult {
  previewImageUrl: string;
  generatedAt: string;
}

export const EMPTY_SELECTION: WardrobeSelection = {
  capSlug: null,
  hijabSlug: null,
  sunglassesSlug: null,
  jewellerySlug: null,
  outerwearSlug: null,
  topSlug: null,
  bottomSlug: null,
  footwearSlug: null,
  bagSlug: null,
};

export const WARDROBE_SLOTS: {
  key: WardrobeSlotKey;
  label: string;
  items: Product[];
}[] = [
  {
    key: "top",
    label: "Tops & Kaftans",
    items: PRODUCTS.filter(
      (p) => p.category === "Shirts" || p.category === "Dresses & Kaftans"
    ),
  },
  {
    key: "outerwear",
    label: "Outerwear",
    items: PRODUCTS.filter((p) => p.category === "Outerwear"),
  },
  {
    key: "bottom",
    label: "Bottoms & Sets",
    items: PRODUCTS.filter((p) => p.category === "Sets"),
  },
  {
    key: "cap",
    label: "Caps",
    items: PRODUCTS.filter((p) => p.category === "Caps"),
  },
  {
    key: "hijab",
    label: "Hijabs",
    items: PRODUCTS.filter((p) => p.category === "Hijabs"),
  },
  {
    key: "sunglasses",
    label: "Sunglasses",
    items: PRODUCTS.filter((p) => p.category === "Sunglasses"),
  },
  {
    key: "jewellery",
    label: "Jewellery",
    items: PRODUCTS.filter((p) => p.category === "Jewellery"),
  },
  {
    key: "footwear",
    label: "Footwear",
    items: PRODUCTS.filter((p) => p.category === "Footwear"),
  },
  {
    key: "bag",
    label: "Bags",
    items: PRODUCTS.filter((p) => p.category === "Accessories"),
  },
];

export const CURATED_LOOKS: CuratedPreset[] = [
  {
    id: "harmattan-tailored",
    name: "Harmattan Tailored",
    selection: {
      ...EMPTY_SELECTION,
      capSlug: "iseyin-aso-oke-cap",
      sunglassesSlug: "ikoyi-brass-sunglasses",
      outerwearSlug: "iseyin-cropped-aso-oke-jacket",
      topSlug: "eko-raw-linen-agbada-overshirt",
      bottomSlug: "bogolanfini-pleated-set",
      footwearSlug: "benin-leather-loafers",
      bagSlug: "kano-loomed-weekender-tote",
    },
    stylingNote:
      "Full Harmattan layering: indigo Aso-Oke jacket and woven cap over oatmeal linen, pleated mudcloth trousers, and cognac Benin mules.",
  },
  {
    id: "modest-adire-luxe",
    name: "Adire Hijab Luxe",
    selection: {
      ...EMPTY_SELECTION,
      hijabSlug: "abeokuta-adire-silk-hijab",
      sunglassesSlug: "ikoyi-brass-sunglasses",
      jewellerySlug: "kano-brass-collar-necklace",
      topSlug: "kumasi-draped-kaftan-tunic",
      footwearSlug: "benin-leather-loafers",
      bagSlug: "kano-loomed-weekender-tote",
    },
    stylingNote:
      "Silk-cotton Adire hijab paired with the burnt sienna Kaftan tunic, hammered Kano brass collar, and cognac loafers.",
  },
  {
    id: "gallery-casual",
    name: "Gallery Opening",
    selection: {
      ...EMPTY_SELECTION,
      sunglassesSlug: "ikoyi-brass-sunglasses",
      jewellerySlug: "kano-brass-collar-necklace",
      topSlug: "abeokuta-adire-camp-shirt",
      bottomSlug: "bogolanfini-pleated-set",
      footwearSlug: "benin-leather-loafers",
    },
    stylingNote:
      "Effortless evening art-walk pairing—cassava-resist Adire silk over pleated charcoal trousers with tortoise-brass frames.",
  },
];

export function resolveSelectionProducts(selection: WardrobeSelection): Product[] {
  const slugs = [
    selection.capSlug,
    selection.hijabSlug,
    selection.sunglassesSlug,
    selection.jewellerySlug,
    selection.outerwearSlug,
    selection.topSlug,
    selection.bottomSlug,
    selection.footwearSlug,
    selection.bagSlug,
  ].filter((s): s is string => Boolean(s));

  const seen = new Set<string>();
  const resolved: Product[] = [];
  for (const slug of slugs) {
    if (seen.has(slug)) continue;
    const p = getProductBySlug(slug);
    if (p) {
      seen.add(slug);
      resolved.push(p);
    }
  }
  return resolved;
}

export function getStylingNote(selection: WardrobeSelection): string {
  const preset = CURATED_LOOKS.find(
    (look) => JSON.stringify(look.selection) === JSON.stringify(selection)
  );
  if (preset) return preset.stylingNote;

  const items = resolveSelectionProducts(selection);
  if (items.length === 0) {
    return "Your Ghost Mannequin is bare—tap any cap, hijab, top, jacket, footwear, or accessory below to dress the mannequin live.";
  }
  const labels = items.map((i) => i.name).join(" • ");
  return `Custom fit styled on the Ghost Mannequin: ${labels}.`;
}
