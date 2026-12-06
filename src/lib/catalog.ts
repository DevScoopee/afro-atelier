export type ProductCategory = "Outerwear" | "Shirts" | "Sets" | "Dresses & Kaftans" | "Accessories";

export interface ProductSizeStock {
  size: "S" | "M" | "L" | "XL" | "One Size";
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
  description: string;
  sizes: ProductSizeStock[];
  featured: boolean;
}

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
    description:
      "Sized for a 16-inch laptop and weekend essentials, pairing rugged waxed canvas and hand-burnished cognac leather straps with an inset indigo Aso-Oke weave.",
    sizes: [{ size: "One Size", stock: 8 }],
    featured: true,
  },
];

export const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Outerwear",
  "Shirts",
  "Sets",
  "Dresses & Kaftans",
  "Accessories",
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
