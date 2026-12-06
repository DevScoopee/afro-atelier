import { getProductBySlug, PRODUCTS, type Product } from "./catalog";

export type WardrobeSlotKey = "outerwear" | "top" | "carry";

export interface WardrobeSelection {
  outerwearSlug: string | null;
  topSlug: string;
  carrySlug: string | null;
}

export interface CuratedPreset {
  id: string;
  name: string;
  vibe: string;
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

export const WARDROBE_SLOTS: {
  key: WardrobeSlotKey;
  label: string;
  allowNone: boolean;
  items: Product[];
}[] = [
  {
    key: "outerwear",
    label: "Outerwear",
    allowNone: true,
    items: PRODUCTS.filter((p) => p.category === "Outerwear"),
  },
  {
    key: "top",
    label: "Tops & Sets",
    allowNone: false,
    items: PRODUCTS.filter(
      (p) =>
        p.category === "Shirts" ||
        p.category === "Sets" ||
        p.category === "Dresses & Kaftans"
    ),
  },
  {
    key: "carry",
    label: "Carry",
    allowNone: true,
    items: PRODUCTS.filter((p) => p.category === "Accessories"),
  },
];

export const CURATED_LOOKS: CuratedPreset[] = [
  {
    id: "harmattan-evening",
    name: "Harmattan Evening",
    vibe: "Structured • Indigo & Raw Linen",
    selection: {
      outerwearSlug: "iseyin-cropped-aso-oke-jacket",
      topSlug: "eko-raw-linen-agbada-overshirt",
      carrySlug: "kano-loomed-weekender-tote",
    },
    stylingNote:
      "Crisp Iseyin Aso-Oke structure layered over unbleached oatmeal linen and grounded with cognac Kano leather.",
  },
  {
    id: "abeokuta-creative",
    name: "Gallery Opening",
    vibe: "Artisanal • Indigo & Terracotta",
    selection: {
      outerwearSlug: "iseyin-cropped-aso-oke-jacket",
      topSlug: "abeokuta-adire-camp-shirt",
      carrySlug: "kano-loomed-weekender-tote",
    },
    stylingNote:
      "Hand-painted Adire resist motifs peeking beneath deep indigo strip-weave—effortless Lagos creative energy.",
  },
  {
    id: "earth-loom-minimal",
    name: "Earth & Loom",
    vibe: "Relaxed • Charcoal & Ochre",
    selection: {
      outerwearSlug: null,
      topSlug: "bogolanfini-pleated-set",
      carrySlug: "kano-loomed-weekender-tote",
    },
    stylingNote:
      "Geometric Bògòlanfini slub cotton worn solo for a clean architectural silhouette from afternoon to dinner.",
  },
  {
    id: "coastal-kaftan",
    name: "Coastal Sunset",
    vibe: "Breezy • Burnt Sienna & Gold",
    selection: {
      outerwearSlug: null,
      topSlug: "kumasi-draped-kaftan-tunic",
      carrySlug: null,
    },
    stylingNote:
      "Fluid Belgian-grade linen accented with hand-loomed Kente trim—built for warm coastal evenings.",
  },
];

export function resolveSelectionProducts(selection: WardrobeSelection): {
  outerwear: Product | null;
  top: Product;
  carry: Product | null;
  activeList: Product[];
} {
  const defaultTop = WARDROBE_SLOTS[1].items[0];
  const top = getProductBySlug(selection.topSlug) ?? defaultTop;
  const outerwear = selection.outerwearSlug
    ? getProductBySlug(selection.outerwearSlug) ?? null
    : null;
  const carry = selection.carrySlug
    ? getProductBySlug(selection.carrySlug) ?? null
    : null;

  const activeList = [outerwear, top, carry].filter(
    (item): item is Product => item !== null
  );

  return { outerwear, top, carry, activeList };
}

export function getStylingNote(selection: WardrobeSelection): string {
  const preset = CURATED_LOOKS.find(
    (look) =>
      look.selection.outerwearSlug === selection.outerwearSlug &&
      look.selection.topSlug === selection.topSlug &&
      look.selection.carrySlug === selection.carrySlug
  );
  if (preset) return preset.stylingNote;

  const { activeList } = resolveSelectionProducts(selection);
  const origins = activeList.map((p) => p.category.toLowerCase()).join(" + ");
  return `Custom ${origins} pairing combining heritage Nigerian textiles with tailored modern proportions.`;
}
