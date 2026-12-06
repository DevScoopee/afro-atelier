"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatNgn } from "@/lib/brand";
import { getProductBySlug, type Product } from "@/lib/catalog";
import {
  CURATED_LOOKS,
  getStylingNote,
  resolveSelectionProducts,
  WARDROBE_SLOTS,
  type WardrobeSelection,
  type WardrobeSlotKey,
} from "@/lib/wardrobe";
import { useCart } from "./CartContext";
import { useToast } from "./ToastContext";

function sanitizeSlugParam(val: string | null, allowNone: boolean): string | null {
  if (!val) return null;
  if (allowNone && val === "none") return null;
  return getProductBySlug(val)?.slug ?? null;
}

export function WardrobeStudio() {
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const initialSelection = useMemo<WardrobeSelection>(() => {
    const fallback = CURATED_LOOKS[0].selection;
    const owParam = searchParams.get("outerwear");
    const topParam = searchParams.get("top");
    const carryParam = searchParams.get("carry");

    return {
      outerwearSlug:
        owParam !== null
          ? sanitizeSlugParam(owParam, true)
          : fallback.outerwearSlug,
      topSlug:
        sanitizeSlugParam(topParam, false) ?? fallback.topSlug,
      carrySlug:
        carryParam !== null
          ? sanitizeSlugParam(carryParam, true)
          : fallback.carrySlug,
    };
  }, [searchParams]);

  const [selection, setSelection] = useState<WardrobeSelection>(initialSelection);
  const [activeTab, setActiveTab] = useState<WardrobeSlotKey>("top");
  const [sizesByProduct, setSizesByProduct] = useState<Record<string, string>>({});

  const { outerwear, top, carry, activeList } = useMemo(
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

  function equipItem(slot: WardrobeSlotKey, slug: string | null) {
    setSelection((prev) => {
      if (slot === "outerwear") return { ...prev, outerwearSlug: slug };
      if (slot === "carry") return { ...prev, carrySlug: slug };
      return slug ? { ...prev, topSlug: slug } : prev;
    });
  }

  function handleStyleMe() {
    const outerPool = [null, ...WARDROBE_SLOTS[0].items.map((i) => i.slug)];
    const topPool = WARDROBE_SLOTS[1].items.map((i) => i.slug);
    const carryPool = [null, ...WARDROBE_SLOTS[2].items.map((i) => i.slug)];

    let next: WardrobeSelection = selection;
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate: WardrobeSelection = {
        outerwearSlug: outerPool[Math.floor(Math.random() * outerPool.length)],
        topSlug: topPool[Math.floor(Math.random() * topPool.length)],
        carrySlug: carryPool[Math.floor(Math.random() * carryPool.length)],
      };
      if (
        candidate.outerwearSlug !== selection.outerwearSlug ||
        candidate.topSlug !== selection.topSlug ||
        candidate.carrySlug !== selection.carrySlug
      ) {
        next = candidate;
        break;
      }
    }
    setSelection(next);
    showToast("Styled a fresh look for you.");
  }

  async function handleShareFit() {
    const params = new URLSearchParams({
      outerwear: selection.outerwearSlug ?? "none",
      top: selection.topSlug,
      carry: selection.carrySlug ?? "none",
    });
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
    for (const product of activeList) {
      addItem(product, getSizeFor(product), 1);
    }
    showToast(`Added ${activeList.length} styled pieces to your bag.`);
  }

  const activeSlotConfig =
    WARDROBE_SLOTS.find((s) => s.key === activeTab) ?? WARDROBE_SLOTS[1];

  const equippedSlugForTab =
    activeTab === "outerwear"
      ? selection.outerwearSlug
      : activeTab === "carry"
        ? selection.carrySlug
        : selection.topSlug;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-linen pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Interactive Fitting Studio
          </p>
          <h1 className="mt-1 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Style Your Wardrobe
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Mix and match real Afro-contemporary pieces across outerwear, tops, and carryware,
            pick individual sizes, and add the complete fit to your bag in one tap.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleStyleMe}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-terracotta/60 cursor-pointer"
          >
            <span>✦ Style Me</span>
          </button>
          <button
            type="button"
            onClick={handleShareFit}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-terracotta/60 cursor-pointer"
          >
            <span>Share Fit</span>
          </button>
        </div>
      </div>

      {/* Curated Presets Bar */}
      <div className="mt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
          Quick Curated Fits
        </p>
        <div className="no-scrollbar mt-2.5 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {CURATED_LOOKS.map((preset) => {
            const isMatch =
              preset.selection.outerwearSlug === selection.outerwearSlug &&
              preset.selection.topSlug === selection.topSlug &&
              preset.selection.carrySlug === selection.carrySlug;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelection(preset.selection)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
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
      </div>

      {/* Main Studio Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Live Styled Outfit Canvas */}
        <section className="glass-panel rounded-3xl p-5 sm:p-7 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                Your Current Look ({activeList.length}{" "}
                {activeList.length === 1 ? "piece" : "pieces"})
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-ink">
                Outfit Board
              </h2>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-wider text-muted">Look Total</p>
              <p className="text-lg font-semibold text-ink">{formatNgn(totalPriceNgn)}</p>
            </div>
          </div>

          {/* Layered Visual Board */}
          <div
            className={`mt-6 grid gap-4 ${
              activeList.length === 1
                ? "grid-cols-1 max-w-sm mx-auto"
                : activeList.length === 2
                  ? "grid-cols-2"
                  : "grid-cols-2 sm:grid-cols-3"
            }`}
          >
            {outerwear && (
              <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-linen bg-card">
                <button
                  type="button"
                  onClick={() => setActiveTab("outerwear")}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-sand text-left cursor-pointer"
                >
                  <Image
                    src={outerwear.image}
                    alt={outerwear.name}
                    fill
                    sizes="(max-width: 640px) 45vw, 22vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#181512]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF8F3] backdrop-blur-md">
                    Outerwear
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => equipItem("outerwear", null)}
                  aria-label="Remove outerwear"
                  className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#181512]/70 text-xs text-white backdrop-blur-md hover:bg-terracotta cursor-pointer"
                >
                  ×
                </button>
                <div className="p-3">
                  <p className="truncate font-display text-base font-semibold text-ink">
                    {outerwear.name}
                  </p>
                  <p className="text-xs text-muted">{formatNgn(outerwear.priceNgn)}</p>
                </div>
              </div>
            )}

            <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-terracotta/40 bg-card shadow-sm">
              <button
                type="button"
                onClick={() => setActiveTab("top")}
                className="relative aspect-[3/4] w-full overflow-hidden bg-sand text-left cursor-pointer"
              >
                <Image
                  src={top.image}
                  alt={top.name}
                  fill
                  sizes="(max-width: 640px) 45vw, 22vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Core Piece
                </span>
              </button>
              <div className="p-3">
                <p className="truncate font-display text-base font-semibold text-ink">
                  {top.name}
                </p>
                <p className="text-xs text-muted">{formatNgn(top.priceNgn)}</p>
              </div>
            </div>

            {carry && (
              <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-linen bg-card">
                <button
                  type="button"
                  onClick={() => setActiveTab("carry")}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-sand text-left cursor-pointer"
                >
                  <Image
                    src={carry.image}
                    alt={carry.name}
                    fill
                    sizes="(max-width: 640px) 45vw, 22vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#181512]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF8F3] backdrop-blur-md">
                    Carry
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => equipItem("carry", null)}
                  aria-label="Remove accessory"
                  className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#181512]/70 text-xs text-white backdrop-blur-md hover:bg-terracotta cursor-pointer"
                >
                  ×
                </button>
                <div className="p-3">
                  <p className="truncate font-display text-base font-semibold text-ink">
                    {carry.name}
                  </p>
                  <p className="text-xs text-muted">{formatNgn(carry.priceNgn)}</p>
                </div>
              </div>
            )}
          </div>

          {/* Styling Note */}
          <div className="mt-5 rounded-2xl border border-linen bg-sand/70 p-4 text-xs leading-relaxed text-body">
            <span className="font-semibold uppercase tracking-wider text-terracotta">
              Stylist Note:{" "}
            </span>
            {stylingNote}
          </div>
        </section>

        {/* Right: Snapchat-style Closet Tabs & Piece Picker */}
        <aside className="flex flex-col gap-5 lg:col-span-5">
          {/* Closet Picker */}
          <div className="glass-panel rounded-3xl p-5 sm:p-6">
            <div className="flex gap-2 rounded-full bg-sand/80 p-1">
              {WARDROBE_SLOTS.map((slot) => {
                const active = activeTab === slot.key;
                return (
                  <button
                    key={slot.key}
                    type="button"
                    onClick={() => setActiveTab(slot.key)}
                    className={`flex-1 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                      active
                        ? "bg-btn text-btn-fg shadow-xs"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {activeSlotConfig.allowNone && (
                <button
                  type="button"
                  onClick={() => equipItem(activeTab, null)}
                  className={`flex aspect-[3/4] flex-col items-center justify-center rounded-2xl border p-4 text-center transition cursor-pointer ${
                    equippedSlugForTab === null
                      ? "border-terracotta bg-terracotta/10 text-ink"
                      : "border-linen bg-card/60 text-muted hover:border-ink"
                  }`}
                >
                  <span className="text-2xl">∅</span>
                  <span className="mt-2 text-xs font-semibold uppercase tracking-wider">
                    No {activeSlotConfig.label}
                  </span>
                </button>
              )}

              {activeSlotConfig.items.map((item) => {
                const equipped = equippedSlugForTab === item.slug;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => equipItem(activeTab, item.slug)}
                    className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition cursor-pointer ${
                      equipped
                        ? "border-terracotta ring-2 ring-terracotta/30 bg-card"
                        : "border-linen bg-card/70 hover:border-ink"
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 45vw, 18vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                      {equipped && (
                        <span className="absolute left-2 top-2 rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                          Equipped
                        </span>
                      )}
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

          {/* Per-Piece Size Selection & Checkout CTA */}
          <div className="glass-panel rounded-3xl p-5 sm:p-6">
            <h3 className="font-display text-2xl font-semibold text-ink">
              Select Sizes &amp; Add Look
            </h3>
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
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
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

            <button
              type="button"
              onClick={handleAddFullLook}
              className="mt-5 w-full rounded-full bg-terracotta py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md transition hover:bg-btn hover:text-btn-fg cursor-pointer"
            >
              Add Full Look to Bag — {formatNgn(totalPriceNgn)}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
