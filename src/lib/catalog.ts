export type ProductCategory =
  | "Outerwear"
  | "Shirts"
  | "Sets"
  | "Dresses & Kaftans"
  | "Caps"
  | "Hijabs"
  | "Sunglasses"
  | "Jewellery"
  | "Footwear"
  | "Accessories";

export type SizeLabel =
  | "S"
  | "M"
  | "L"
  | "XL"
  | "One Size"
  | "40"
  | "41"
  | "42"
  | "43"
  | "44";

export interface ProductSizeStock {
  size: SizeLabel;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  collection: string;
  priceNgn: number;
  compareAtNgn?: number;
  image: string;
  badge?: string;
  craftOrigin: string;
  fabric: string;
  care: string;
  fitNote: string;
  description: string;
  sizes: ProductSizeStock[];
  featured: boolean;
}

export interface LookbookEntry {
  id: string;
  lookNumber: string;
  title: string;
  location: string;
  story: string;
  image: string;
  productSlugs: string[];
}

export const SIZE_GUIDE_ROWS = [
  { size: "S", chestCm: "94–98", shoulderCm: "44", lengthCm: "66", waistCm: "74–78" },
  { size: "M", chestCm: "100–104", shoulderCm: "46", lengthCm: "69", waistCm: "80–84" },
  { size: "L", chestCm: "106–112", shoulderCm: "48", lengthCm: "72", waistCm: "86–92" },
  { size: "XL", chestCm: "114–120", shoulderCm: "50", lengthCm: "74", waistCm: "94–100" },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "prod_aso_oke_01",
    slug: "iseyin-cropped-aso-oke-jacket",
    name: "Iseyin Cropped Aso-Oke Jacket",
    subtitle: "Hand-loomed indigo & raw ivory strip weave",
    category: "Outerwear",
    collection: "Harmattan Drop '26",
    priceNgn: 165000,
    compareAtNgn: 185000,
    image: "/images/aso-oke-jacket.jpg",
    badge: "Signature Piece",
    craftOrigin: "Woven in Iseyin, tailored in Lagos",
    fabric: "100% hand-loomed Nigerian cotton Aso-Oke with breathable cotton cupro lining",
    care: "Dry clean only; steam lightly from inside.",
    fitNote: "Boxy cropped cut with relaxed dropped shoulders. Take your usual size.",
    description:
      "Boxy architectural proportions meet centuries-old Yoruba strip-weaving. Cut with a clean dropped shoulder, concealed horn buttons, and deep welt pockets.",
    sizes: [
      { size: "S", stock: 4 },
      { size: "M", stock: 7 },
      { size: "L", stock: 5 },
      { size: "XL", stock: 2 },
    ],
    featured: true,
  },
  {
    id: "prod_adire_02",
    slug: "abeokuta-adire-camp-shirt",
    name: "Abeokuta Adire Camp Shirt",
    subtitle: "Cassava-resist indigo & terracotta organic cotton",
    category: "Shirts",
    collection: "Harmattan Drop '26",
    priceNgn: 78000,
    image: "/images/adire-shirt.jpg",
    badge: "Small Batch",
    craftOrigin: "Hand-dyed in Abeokuta, Ogun State",
    fabric: "70% organic cotton, 30% mulberry silk — breathable warm-weather drape",
    care: "Cold hand wash separately with mild soap; line dry in shade.",
    fitNote: "Relaxed resort silhouette. Size down if you prefer a closer chest fit.",
    description:
      "Each shirt carries one-of-a-kind Adire Eleko resist motifs painted by female artisans in Abeokuta, finished with an open camp collar and mother-of-pearl buttons.",
    sizes: [
      { size: "S", stock: 6 },
      { size: "M", stock: 9 },
      { size: "L", stock: 6 },
      { size: "XL", stock: 4 },
    ],
    featured: true,
  },
  {
    id: "prod_mudcloth_03",
    slug: "bogolanfini-pleated-set",
    name: "Bògòlanfini Pleated Two-Piece",
    subtitle: "Charcoal & ochre geometric woven overshirt + trouser",
    category: "Sets",
    collection: "Earth & Loom",
    priceNgn: 142000,
    image: "/images/mudcloth-set.jpg",
    badge: "New Arrival",
    craftOrigin: "Inspired by Mali mudcloth; woven & cut in West Africa",
    fabric: "Heavyweight 320gsm slub cotton jacquard",
    care: "Gentle cold wash or dry clean.",
    fitNote: "Structured overshirt paired with high-rise wide pleated trousers.",
    description:
      "A relaxed two-piece pairing wide double-pleated trousers with a structured workwear overshirt. Built to transition effortlessly from gallery openings to evening dining.",
    sizes: [
      { size: "S", stock: 3 },
      { size: "M", stock: 6 },
      { size: "L", stock: 5 },
      { size: "XL", stock: 3 },
    ],
    featured: true,
  },
  {
    id: "prod_kaftan_04",
    slug: "kumasi-draped-kaftan-tunic",
    name: "Kumasi Draped Kaftan Tunic",
    subtitle: "Burnt sienna linen with hand-woven Kente trim",
    category: "Dresses & Kaftans",
    collection: "Earth & Loom",
    priceNgn: 118000,
    image: "/images/kente-kaftan.jpg",
    craftOrigin: "Kente trim loomed in Bonwire; assembled in Lagos",
    fabric: "100% washed Belgian-grade linen with silk-blend woven border",
    care: "Dry clean or cold delicate wash.",
    fitNote: "Fluid, airy A-line drape designed for warm coastal climates.",
    description:
      "Fluid sleeveless kaftan cut for effortless movement in humid climates, anchored by a geometric burnished-gold and obsidian woven border down the placket.",
    sizes: [
      { size: "S", stock: 5 },
      { size: "M", stock: 8 },
      { size: "L", stock: 4 },
      { size: "XL", stock: 2 },
    ],
    featured: true,
  },
  {
    id: "prod_linen_05",
    slug: "eko-raw-linen-agbada-overshirt",
    name: "Eko Raw Linen Overshirt",
    subtitle: "Unbleached oatmeal linen with bronze embroidery",
    category: "Shirts",
    collection: "Harmattan Drop '26",
    priceNgn: 86000,
    image: "/images/linen-overshirt.jpg",
    badge: "Bestseller",
    craftOrigin: "Embroidered in Kano & Lagos",
    fabric: "100% heavy stone-washed unbleached linen",
    care: "Machine wash cold gentle cycle; air dry.",
    fitNote: "Easy everyday tailoring; layer open over a tee or buttoned cleanly.",
    description:
      "Distilling classic Agbada neckline embroidery into an everyday short-sleeve overshirt. Unbleached yarns soften with every wear.",
    sizes: [
      { size: "S", stock: 7 },
      { size: "M", stock: 10 },
      { size: "L", stock: 8 },
      { size: "XL", stock: 5 },
    ],
    featured: true,
  },
  {
    id: "prod_cap_07",
    slug: "iseyin-aso-oke-cap",
    name: "Iseyin Woven Aso-Oke Cap",
    subtitle: "Structured 6-panel indigo & burnished gold weave",
    category: "Caps",
    collection: "Harmattan Drop '26",
    priceNgn: 34000,
    image: "/images/aso-oke-cap.svg",
    badge: "New",
    craftOrigin: "Woven in Iseyin, finished in Lagos",
    fabric: "Hand-loomed Aso-Oke cotton exterior with breathable sweatband",
    care: "Spot clean with cool damp cloth.",
    fitNote: "Adjustable rear leather strap fits 54cm – 61cm head circumference.",
    description:
      "Architectural 6-panel cap bringing heritage Yoruba strip-weave into daily sunwear, finished with a burnished brass buckle.",
    sizes: [{ size: "One Size", stock: 14 }],
    featured: true,
  },
  {
    id: "prod_hijab_08",
    slug: "abeokuta-adire-silk-hijab",
    name: "Abeokuta Adire Silk Hijab",
    subtitle: "Indigo & terracotta hand-dyed modal-silk drape",
    category: "Hijabs",
    collection: "Harmattan Drop '26",
    priceNgn: 42000,
    image: "/images/adire-hijab.svg",
    badge: "Small Batch",
    craftOrigin: "Hand-dyed in Abeokuta, Ogun State",
    fabric: "75% breathable modal, 25% mulberry silk — non-slip matte sheen",
    care: "Gentle cold hand wash; steam on low.",
    fitNote: "Generous 190cm × 75cm drape for effortless layered wrapping.",
    description:
      "Lightweight indigo and warm terracotta Adire wrap crafted to breathe in tropical warmth while framing the face cleanly.",
    sizes: [{ size: "One Size", stock: 11 }],
    featured: true,
  },
  {
    id: "prod_sunglasses_09",
    slug: "ikoyi-brass-sunglasses",
    name: "Ikoyi Tortoise & Brass Frames",
    subtitle: "Amber tortoise acetate with UV400 smoked lenses",
    category: "Sunglasses",
    collection: "Atelier Objects",
    priceNgn: 58000,
    image: "/images/brass-sunglasses.svg",
    craftOrigin: "Designed in Lagos; hand-finished acetate & brass",
    fabric: "Plant-based amber tortoise acetate, brushed brass bridge & UV400 lenses",
    care: "Wipe with included microfiber cloth; store in leather case.",
    fitNote: "Medium-wide unisex square silhouette (52-20-145mm).",
    description:
      "Warm amber tortoise frames bridged with brushed gold-tone brass, engineered for glare-free Lagos afternoons.",
    sizes: [{ size: "One Size", stock: 9 }],
    featured: true,
  },
  {
    id: "prod_jewellery_10",
    slug: "kano-brass-collar-necklace",
    name: "Kano Brass & Bead Necklace",
    subtitle: "Hammered burnished brass discs & terracotta beads",
    category: "Jewellery",
    collection: "Atelier Objects",
    priceNgn: 48000,
    image: "/images/brass-jewellery.svg",
    badge: "Artisan Made",
    craftOrigin: "Forged & strung by artisans in Kano",
    fabric: "Recycled hammered brass, natural fired terracotta clay beads",
    care: "Avoid water & perfume; buff softly with dry cotton cloth.",
    fitNote: "Adjustable 42cm – 48cm layered collar drop.",
    description:
      "Two-tier statement necklace balancing hand-hammered brass medallions with earthy terracotta clay beads.",
    sizes: [{ size: "One Size", stock: 8 }],
    featured: true,
  },
  {
    id: "prod_footwear_11",
    slug: "benin-leather-loafers",
    name: "Benin Woven Leather Loafers",
    subtitle: "Cognac vegetable-tanned mules with Aso-Oke strap",
    category: "Footwear",
    collection: "Earth & Loom",
    priceNgn: 112000,
    image: "/images/benin-loafers.svg",
    badge: "Limited",
    craftOrigin: "Leather tanned in Kano; lasted in Lagos",
    fabric: "Full-grain cognac calfskin, hand-loomed Aso-Oke vamp strap, stacked sole",
    care: "Brush dust gently; nourish leather with neutral balm.",
    fitNote: "True to EU sizing. Size up if between sizes.",
    description:
      "Slip-on tailored mule loafers crafted from supple cognac leather and crowned with an indigo-and-gold Aso-Oke instep band.",
    sizes: [
      { size: "40", stock: 3 },
      { size: "41", stock: 5 },
      { size: "42", stock: 6 },
      { size: "43", stock: 4 },
      { size: "44", stock: 2 },
    ],
    featured: true,
  },
  {
    id: "prod_tote_06",
    slug: "kano-loomed-weekender-tote",
    name: "Kano Loomed Weekender Tote",
    subtitle: "Vegetable-tanned leather & indigo Aso-Oke panel",
    category: "Accessories",
    collection: "Atelier Objects",
    priceNgn: 95000,
    image: "/images/woven-tote.jpg",
    badge: "Limited",
    craftOrigin: "Leather tanned in Kano; hand-stitched in Lagos",
    fabric: "Full-grain vegetable-tanned leather, waxed charcoal canvas, Aso-Oke inlay",
    care: "Wipe leather with dry cloth; condition twice yearly.",
    fitNote: "Fits a 16-inch laptop plus overnight garments (44cm × 34cm × 16cm).",
    description:
      "Sized for a 16-inch laptop and weekend essentials, pairing rugged waxed canvas and hand-burnished cognac leather straps with an inset indigo Aso-Oke weave.",
    sizes: [{ size: "One Size", stock: 8 }],
    featured: true,
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: "look-01",
    lookNumber: "Look 01",
    title: "Harmattan Golden Hour",
    location: "Ikoyi Courtyard, Lagos",
    story:
      "Architectural indigo Aso-Oke layered over raw ivory tailoring—structured for crisp harmattan evenings without losing breathability.",
    image: "/images/hero-atelier.jpg",
    productSlugs: ["iseyin-cropped-aso-oke-jacket", "eko-raw-linen-agbada-overshirt", "benin-leather-loafers"],
  },
  {
    id: "look-02",
    lookNumber: "Look 02",
    title: "Indigo & Terracotta Resist",
    location: "Abeokuta Dye Pits",
    story:
      "Cassava-paste resist motifs meet lightweight organic cotton-silk, paired with hand-burnished Kano leather carryware and brass frames.",
    image: "/images/adire-shirt.jpg",
    productSlugs: ["abeokuta-adire-camp-shirt", "ikoyi-brass-sunglasses", "kano-loomed-weekender-tote"],
  },
  {
    id: "look-03",
    lookNumber: "Look 03",
    title: "Earth & Loom Study",
    location: "Victoria Island Studio",
    story:
      "Ochre mudcloth geometry and burnt sienna linen kaftan tailoring accented with hammered Kano brass and woven Aso-Oke headwear.",
    image: "/images/mudcloth-set.jpg",
    productSlugs: ["bogolanfini-pleated-set", "kumasi-draped-kaftan-tunic", "kano-brass-collar-necklace"],
  },
];

export const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Outerwear",
  "Shirts",
  "Sets",
  "Dresses & Kaftans",
  "Caps",
  "Hijabs",
  "Sunglasses",
  "Jewellery",
  "Footwear",
  "Accessories",
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
