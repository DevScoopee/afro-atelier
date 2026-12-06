"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatNgn } from "@/lib/brand";
import { getProductBySlug, type Product } from "@/lib/catalog";
import {
  CURATED_LOOKS,
  EMPTY_SELECTION,
  getStylingNote,
  resolveSelectionProducts,
  WARDROBE_SLOTS,
  type WardrobeSelection,
  type WardrobeSlotKey,
} from "@/lib/wardrobe";
import { GhostMannequin } from "./GhostMannequin";
import { useCart } from "./CartContext";
import { useToast } from "./ToastContext";

const SLOT_TO_FIELD: Record<WardrobeSlotKey, keyof WardrobeSelection> = {
  cap: "capSlug",
  hijab: "hijabSlug",
  sunglasses: "sunglassesSlug",
  jewellery: "jewellerySlug",
  outerwear: "outerwearSlug",
  top: "topSlug",
  bottom: "bottomSlug",
  footwear: "footwearSlug",
  bag: "bagSlug",
};

function validSlug(val: string | null): string | null {
  if (!val || val === "none") return null;
  return getProductBySlug(val)?.slug ?? null;
}

export function WardrobeStudio() {
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const initialSelection = useMemo<WardrobeSelection>(() => {
    const hasQuery =
      searchParams.has("top") ||
      searchParams.has("outerwear") ||
      searchParams.has("cap") ||
      searchParams.has("hijab") ||
      searchParams.has("sunglasses") ||
      searchParams.has("jewellery") ||
      searchParams.has("bottom") ||
      searchParams.has("footwear") ||
      searchParams.has("bag");

    if (!hasQuery) return CURATED_LOOKS[0].selection;

    return {
      capSlug: validSlug(searchParams.get("cap")),
      hijabSlug: validSlug(searchParams.get("hijab")),
      sunglassesSlug: validSlug(searchParams.get("sunglasses")),
      jewellerySlug: validSlug(searchParams.get("jewellery")),
      outerwearSlug: validSlug(searchParams.get("outerwear")),
      topSlug: validSlug(searchParams.get("top")),
      bottomSlug: validSlug(searchParams.get("bottom")),
      footwearSlug: validSlug(searchParams.get("footwear")),
      bagSlug: validSlug(searchParams.get("bag")),
    };
  }, [searchParams]);

  const [selection, setSelection] =
    useState<WardrobeSelection>(initialSelection);
  const [activeTab, setActiveTab] = useState<WardrobeSlotKey>("top");
  const [sizesByProduct, setSizesByProduct] = useState<Record<string, string>>(
    {}
  );

  const activeList = useMemo(
    () => resolveSelectionProducts(selection),
    [selection]
  );

  const totalPriceNgn = activeList.reduce((sum, p) => sum + p.priceNgn, 0);
  const stylingNote = getStylingNote(selection);

  function getSizeFor(product: Product): string {
    return (
      sizesByProduct[product.id] ??
      product.sizes.find((s) => s.stock > 0)?.size ??
      product.sizes[0].size
    );
  }

  function setSizeFor(productId: string, size: string) {
    setSizesByProduct((prev) => ({ ...prev, [productId]: size }));
  }

  function toggleSlotItem(slot: WardrobeSlotKey, slug: string) {
    const field = SLOT_TO_FIELD[slot];
    setSelection((prev) => ({
      ...prev,
      [field]: prev[field] === slug ? null : slug,
    }));
  }

  function clearSlot(slot: WardrobeSlotKey) {
    const field = SLOT_TO_FIELD[slot];
    setSelection((prev) => ({ ...prev, [field]: null }));
  }

  function removeProductFromMannequin(slug: string) {
    setSelection((prev) => ({
      capSlug: prev.capSlug === slug ? null : prev.capSlug,
      hijabSlug: prev.hijabSlug === slug ? null : prev.hijabSlug,
      sunglassesSlug: prev.sunglassesSlug === slug ? null : prev.sunglassesSlug,
      jewellerySlug: prev.jewellerySlug === slug ? null : prev.jewellerySlug,
      outerwearSlug: prev.outerwearSlug === slug ? null : prev.outerwearSlug,
      topSlug: prev.topSlug === slug ? null : prev.topSlug,
      bottomSlug: prev.bottomSlug === slug ? null : prev.bottomSlug,
      footwearSlug: prev.footwearSlug === slug ? null : prev.footwearSlug,
      bagSlug: prev.bagSlug === slug ? null : prev.bagSlug,
    }));
  }

  function handleStyleMe() {
    const pick = (items: Product[], allowNull = true) => {
      const pool = allowNull
        ? [null, ...items.map((i) => i.slug)]
        : items.map((i) => i.slug);
      return pool[Math.floor(Math.random() * pool.length)] ?? null;
    };

    const next: WardrobeSelection = {
      capSlug: pick(WARDROBE_SLOTS[3].items, true),
      hijabSlug:
        Math.random() > 0.65 ? WARDROBE_SLOTS[4].items[0]?.slug ?? null : null,
      sunglassesSlug: pick(WARDROBE_SLOTS[5].items, true),
      jewellerySlug: pick(WARDROBE_SLOTS[6].items, true),
      outerwearSlug: pick(WARDROBE_SLOTS[1].items, true),
      topSlug: pick(WARDROBE_SLOTS[0].items, false),
      bottomSlug: pick(WARDROBE_SLOTS[2].items, true),
      footwearSlug: pick(WARDROBE_SLOTS[7].items, false),
      bagSlug: pick(WARDROBE_SLOTS[8].items, true),
    };
    setSelection(next);
    showToast("Styled the Couture Form in a fresh atelier look.");
  }

  function handleClear() {
    setSelection(EMPTY_SELECTION);
    showToast("Cleared all pieces from the atelier form.");
  }

  async function handleShareFit() {
    const params = new URLSearchParams();
    const entries: [string, string | null][] = [
      ["cap", selection.capSlug],
      ["hijab", selection.hijabSlug],
      ["sunglasses", selection.sunglassesSlug],
      ["jewellery", selection.jewellerySlug],
      ["outerwear", selection.outerwearSlug],
      ["top", selection.topSlug],
      ["bottom", selection.bottomSlug],
      ["footwear", selection.footwearSlug],
      ["bag", selection.bagSlug],
    ];
    for (const [k, v] of entries) {
      if (v) params.set(k, v);
    }
    const shareUrl = `${window.location.origin}/wardrobe?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Look link copied — share your styling anywhere.");
    } catch {
      window.history.replaceState(null, "", `/wardrobe?${params.toString()}`);
      showToast("Look URL updated in your address bar.");
    }
  }

  function handleAddFullLook() {
    if (activeList.length === 0) {
      showToast("Pin at least one garment onto the dress form first.");
      return;
    }
    for (const product of activeList) {
      addItem(product, getSizeFor(product), 1);
    }
    showToast(`Added ${activeList.length} styled pieces to your bag.`);
  }

  const activeSlotConfig =
    WARDROBE_SLOTS.find((s) => s.key === activeTab) ?? WARDROBE_SLOTS[0];

  const equippedSet = new Set(activeList.map((p) => p.slug));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
      {/* Bespoke Editorial Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-linen pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
            Maison Fitting Suite · Lagos Atelier
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Couture Styling Wardrobe
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Select any pin directly on the dress form or browse the closet tray
            to wear caps, silk hijabs, eyewear, hammered brass jewellery,
            tailoring, footwear, and leather goods in real time.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleStyleMe}
            className="glass-pill rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-terracotta/60 cursor-pointer"
          >
            ✦ Curate Look
          </button>
          <button
            type="button"
            onClick={handleShareFit}
            className="glass-pill rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-terracotta/60 cursor-pointer"
          >
            Share Look
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="glass-pill rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition hover:text-ink cursor-pointer"
          >
            Reset Form
          </button>
        </div>
      </div>

      {/* Curated Editorial Look Presets */}
      <div className="no-scrollbar mt-5 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        <span className="shrink-0 pr-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
          Atelier Presets:
        </span>
        {CURATED_LOOKS.map((preset, idx) => {
          const isMatch =
            JSON.stringify(preset.selection) === JSON.stringify(selection);
          const count = resolveSelectionProducts(preset.selection).length;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelection(preset.selection)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                isMatch
                  ? "bg-btn text-btn-fg shadow-sm"
                  : "glass-pill text-ink hover:border-terracotta/50"
              }`}
            >
              <span className="opacity-65">0{idx + 1}</span>
              <span>{preset.name}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  isMatch ? "bg-white/20" : "bg-sand text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split Fitting Room Stage */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Couture Dress Form Mannequin Stage */}
        <section className="glass-panel flex flex-col justify-between rounded-3xl p-4 sm:p-6 lg:col-span-6 lg:sticky lg:top-24">
          <div className="mb-3 flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-terracotta" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                Live Fitting · {activeList.length}{" "}
                {activeList.length === 1 ? "piece" : "pieces"}
              </span>
            </div>
            <span className="font-display text-lg font-semibold text-ink sm:text-xl">
              {formatNgn(totalPriceNgn)}
            </span>
          </div>

          <GhostMannequin
            selection={selection}
            activeSlot={activeTab}
            onSelectSlot={setActiveTab}
            onRemoveSlot={clearSlot}
          />

          <div className="mt-4">
            {activeList.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {activeList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => removeProductFromMannequin(item.slug)}
                    title={`Tap to remove ${item.name}`}
                    className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-ink transition hover:border-terracotta cursor-pointer"
                  >
                    <span>{item.name}</span>
                    <span className="font-bold text-terracotta">×</span>
                  </button>
                ))}
              </div>
            )}

            <p className="mt-3 rounded-2xl border border-linen bg-sand/70 px-4 py-3 text-xs leading-relaxed text-body">
              <span className="mr-1.5 font-semibold uppercase tracking-[0.14em] text-terracotta">
                Stylist Note:
              </span>
              {stylingNote}
            </p>
          </div>
        </section>

        {/* Right: Snapchat-Style Closet Tabs + Size Allocation */}
        <aside className="flex flex-col gap-5 lg:col-span-6">
          <div className="glass-panel rounded-3xl p-4 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Atelier Closet — Tap to Wear or Remove
              </p>
              <span className="text-[11px] font-medium text-terracotta">
                {activeSlotConfig.label}
              </span>
            </div>

            {/* Category Selector Strip */}
            <div className="no-scrollbar mt-3 flex flex-nowrap gap-1.5 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
              {WARDROBE_SLOTS.map((slot) => {
                const active = activeTab === slot.key;
                const slotEquipped = slot.items.some((i) =>
                  equippedSet.has(i.slug)
                );
                return (
                  <button
                    key={slot.key}
                    type="button"
                    onClick={() => setActiveTab(slot.key)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                      active
                        ? "bg-btn text-btn-fg shadow-xs"
                        : "bg-sand/85 text-muted hover:text-ink"
                    }`}
                  >
                    <span>{slot.label}</span>
                    {slotEquipped && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? "bg-gold" : "bg-terracotta"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Garment Try-On Grid */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {activeSlotConfig.items.map((item) => {
                const worn = equippedSet.has(item.slug);
                return (
                  <div
                    key={item.id}
                    className={`group relative flex flex-col overflow-hidden rounded-2xl border transition ${
                      worn
                        ? "border-terracotta bg-card ring-2 ring-terracotta/30 shadow-sm"
                        : "border-linen bg-card/75 hover:border-ink"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSlotItem(activeTab, item.slug)}
                      aria-pressed={worn}
                      className="flex flex-1 flex-col text-left cursor-pointer"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 44vw, 18vw"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span
                          className={`absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${
                            worn
                              ? "bg-terracotta text-white shadow-xs"
                              : "bg-[#181512]/65 text-white"
                          }`}
                        >
                          {worn ? "Pinned ✓" : "Wear"}
                        </span>
                      </div>
                      <div className="p-2.5 pr-8">
                        <p className="truncate font-display text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="text-xs font-medium text-muted">
                          {formatNgn(item.priceNgn)}
                        </p>
                      </div>
                    </button>

                    {/* Direct link to full product story */}
                    <Link
                      href={`/products/${item.slug}`}
                      aria-label={`View full details for ${item.name}`}
                      title="Open garment page"
                      className="absolute bottom-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-linen bg-sand/90 text-[11px] text-ink transition hover:border-terracotta hover:bg-terracotta hover:text-white"
                    >
                      ↗
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Look Sizing & Bag Allocation */}
          <div className="glass-panel rounded-3xl p-4 sm:p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Look Allocation &amp; Sizing
              </h2>
              <span className="text-xs font-medium text-muted">
                {activeList.length} selected
              </span>
            </div>

            {activeList.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                Tap pieces in the closet above or click any pin on the dress
                form to assemble your outfit.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-linen">
                {activeList.map((product) => {
                  const currentSize = getSizeFor(product);
                  return (
                    <li
                      key={product.id}
                      className="flex items-start gap-3 py-3"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="relative h-14 w-11 shrink-0 overflow-hidden rounded-xl border border-linen bg-sand"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={`/products/${product.slug}`}
                            className="truncate text-sm font-medium text-ink hover:text-terracotta"
                          >
                            {product.name}
                          </Link>
                          <span className="shrink-0 text-xs font-semibold text-ink">
                            {formatNgn(product.priceNgn)}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {product.sizes.map((s) => (
                            <button
                              key={s.size}
                              type="button"
                              disabled={s.stock === 0}
                              onClick={() => setSizeFor(product.id, s.size)}
                              className={`min-h-7 min-w-8 rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                                currentSize === s.size
                                  ? "bg-btn text-btn-fg"
                                  : "bg-sand text-ink hover:bg-linen"
                              } disabled:opacity-40`}
                            >
                              {s.size}
                            </button>
                          ))}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <button
              type="button"
              onClick={handleAddFullLook}
              disabled={activeList.length === 0}
              className="mt-5 w-full rounded-full bg-terracotta py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md transition hover:bg-btn hover:text-btn-fg disabled:opacity-40 cursor-pointer"
            >
              Add Full Look to Bag — {formatNgn(totalPriceNgn)}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
