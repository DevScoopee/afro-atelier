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

  const [selection, setSelection] = useState<WardrobeSelection>(initialSelection);
  const [activeTab, setActiveTab] = useState<WardrobeSlotKey>("top");
  const [sizesByProduct, setSizesByProduct] = useState<Record<string, string>>({});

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
    setSelection((prev) => {
      const fieldMap: Record<WardrobeSlotKey, keyof WardrobeSelection> = {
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
      const field = fieldMap[slot];
      const nextVal = prev[field] === slug ? null : slug;
      return { ...prev, [field]: nextVal };
    });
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
      const pool = allowNull ? [null, ...items.map((i) => i.slug)] : items.map((i) => i.slug);
      return pool[Math.floor(Math.random() * pool.length)] ?? null;
    };

    const next: WardrobeSelection = {
      capSlug: pick(WARDROBE_SLOTS[3].items, true),
      hijabSlug: Math.random() > 0.65 ? WARDROBE_SLOTS[4].items[0]?.slug ?? null : null,
      sunglassesSlug: pick(WARDROBE_SLOTS[5].items, true),
      jewellerySlug: pick(WARDROBE_SLOTS[6].items, true),
      outerwearSlug: pick(WARDROBE_SLOTS[1].items, true),
      topSlug: pick(WARDROBE_SLOTS[0].items, false),
      bottomSlug: pick(WARDROBE_SLOTS[2].items, true),
      footwearSlug: pick(WARDROBE_SLOTS[7].items, false),
      bagSlug: pick(WARDROBE_SLOTS[8].items, true),
    };
    setSelection(next);
    showToast("Dressed the Ghost Mannequin in a fresh look.");
  }

  function handleClear() {
    setSelection(EMPTY_SELECTION);
    showToast("Cleared Ghost Mannequin.");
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
      showToast("Fit link copied — share it anywhere.");
    } catch {
      window.history.replaceState(null, "", `/wardrobe?${params.toString()}`);
      showToast("Fit URL updated in your address bar.");
    }
  }

  function handleAddFullLook() {
    if (activeList.length === 0) {
      showToast("Tap at least one piece onto the mannequin first.");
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
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-linen pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Ghost Mannequin Studio
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-5xl">
            Style Your Wardrobe
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-muted">
            Tap any cap, hijab, sunglasses, jewellery, garment, footwear, or bag below to wear it
            live on the Ghost Mannequin—tap again to take it off.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleStyleMe}
            className="glass-pill rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-terracotta/60 cursor-pointer"
          >
            ✦ Style Me
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="glass-pill rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition hover:text-ink cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleShareFit}
            className="glass-pill rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-terracotta/60 cursor-pointer"
          >
            Share Fit
          </button>
        </div>
      </div>

      {/* Quick Curated Presets */}
      <div className="no-scrollbar mt-4 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        {CURATED_LOOKS.map((preset) => {
          const isMatch =
            JSON.stringify(preset.selection) === JSON.stringify(selection);
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelection(preset.selection)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                isMatch
                  ? "bg-btn text-btn-fg shadow-sm"
                  : "glass-pill text-ink hover:border-terracotta/50"
              }`}
            >
              {preset.name}
            </button>
          );
        })}
      </div>

      {/* Main Ghost Mannequin + Closet Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left/Top: Single Central Ghost Mannequin Stage */}
        <section className="glass-panel flex flex-col justify-between rounded-3xl p-5 sm:p-7 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
              Live Fitting • {activeList.length}{" "}
              {activeList.length === 1 ? "item" : "items"} worn
            </span>
            <span className="text-sm font-semibold text-ink">
              {formatNgn(totalPriceNgn)}
            </span>
          </div>

          <div className="py-4">
            <GhostMannequin selection={selection} />
          </div>

          <div>
            {/* Removable Worn Chips */}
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
                    <span className="text-terracotta font-bold">×</span>
                  </button>
                ))}
              </div>
            )}

            <p className="mt-3 rounded-2xl border border-linen bg-sand/70 px-4 py-3 text-xs leading-relaxed text-body">
              {stylingNote}
            </p>
          </div>
        </section>

        {/* Right/Bottom: Snapchat-Style Closet Tabs + Tap-to-Wear Cards */}
        <aside className="flex flex-col gap-5 lg:col-span-6">
          <div className="glass-panel rounded-3xl p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Closet Categories — Tap to Wear / Remove
            </p>

            {/* Scrollable Category Strip */}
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
                        : "bg-sand/80 text-muted hover:text-ink"
                    }`}
                  >
                    <span>{slot.label}</span>
                    {slotEquipped && (
                      <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tap-to-Wear Items Grid */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {activeSlotConfig.items.map((item) => {
                const worn = equippedSet.has(item.slug);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleSlotItem(activeTab, item.slug)}
                    aria-pressed={worn}
                    className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition cursor-pointer ${
                      worn
                        ? "border-terracotta ring-2 ring-terracotta/30 bg-card"
                        : "border-linen bg-card/70 hover:border-ink"
                    }`}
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
                        className={`absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          worn
                            ? "bg-terracotta text-white"
                            : "bg-[#181512]/65 text-white backdrop-blur-md"
                        }`}
                      >
                        {worn ? "Wearing ✓" : "Tap to Try"}
                      </span>
                    </div>
                    <div className="p-2.5">
                      <p className="truncate font-display text-sm font-semibold text-ink">
                        {item.name}
                      </p>
                      <p className="text-xs font-medium text-muted">
                        {formatNgn(item.priceNgn)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Per-Item Size Picker + 1-Tap Bag Checkout */}
          <div className="glass-panel rounded-3xl p-5 sm:p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Sizes &amp; Bag Summary
            </h2>

            {activeList.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                Tap pieces above to dress the Ghost Mannequin and pick your sizes here.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-linen">
                {activeList.map((product) => {
                  const currentSize = getSizeFor(product);
                  return (
                    <li key={product.id} className="py-3">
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
