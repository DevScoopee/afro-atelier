"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { formatNgn } from "@/lib/brand";
import { useDeviceProfile } from "@/lib/useDevice";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { useToast } from "./ToastContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isSaved, toggleSaved } = useWishlist();
  const { showToast } = useToast();
  const { device, isTouch } = useDeviceProfile();

  const defaultSize = product.sizes.find((s) => s.stock > 0)?.size ?? "M";
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const saved = isSaved(product.id);
  const useTapBar = isTouch || device !== "desktop";

  function handleSaveToggle() {
    const nowSaved = toggleSaved(product.id);
    showToast(nowSaved ? `Saved ${product.name}` : `Removed ${product.name} from saved`);
  }

  function handleQuickAdd() {
    addItem(product, selectedSize, 1);
    showToast(`Added ${product.name} (${selectedSize}) to bag`);
  }

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[var(--glass-ring)] bg-sand shadow-sm">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-[#181512]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FBF8F3] backdrop-blur-md">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={handleSaveToggle}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={saved}
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#181512]/55 text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#181512]/80 cursor-pointer"
        >
          <svg
            className={`h-4 w-4 transition ${saved ? "text-[#D16E49]" : "text-white"}`}
            viewBox="0 0 24 24"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 21s-6.7-4.35-9.33-8.1C.73 10.12 1.4 6.2 4.6 4.65a5.28 5.28 0 0 1 6.13 1.15L12 7.1l1.27-1.3a5.28 5.28 0 0 1 6.13-1.15c3.2 1.55 3.87 5.47 1.93 8.25C18.7 16.65 12 21 12 21z" />
          </svg>
        </button>

        {!useTapBar && (
          <div className="glass-panel-strong absolute inset-x-3 bottom-3 translate-y-2 rounded-xl p-2.5 opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {product.sizes.map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    disabled={s.stock === 0}
                    onClick={() => setSelectedSize(s.size)}
                    className={`rounded px-2 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                      selectedSize === s.size
                        ? "bg-btn text-btn-fg"
                        : "bg-sand text-ink hover:bg-linen"
                    } disabled:opacity-40`}
                  >
                    {s.size}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleQuickAdd}
                className="shrink-0 rounded-full bg-terracotta px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-btn hover:text-btn-fg cursor-pointer"
              >
                + Add
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            {product.category}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="mt-0.5 block font-display text-xl font-semibold text-ink hover:text-terracotta"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-xs text-muted">{product.subtitle}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-sm font-semibold text-ink">
            {formatNgn(product.priceNgn)}
          </p>
          {product.compareAtNgn && (
            <p className="text-xs text-muted line-through">
              {formatNgn(product.compareAtNgn)}
            </p>
          )}
        </div>
      </div>

      {useTapBar && (
        <div className="glass-panel mt-3 flex items-center justify-between gap-2 rounded-xl p-2">
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((s) => (
              <button
                key={s.size}
                type="button"
                disabled={s.stock === 0}
                onClick={() => setSelectedSize(s.size)}
                className={`min-h-8 min-w-8 rounded-lg px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  selectedSize === s.size
                    ? "bg-btn text-btn-fg"
                    : "bg-sand/80 text-ink hover:bg-linen"
                } disabled:opacity-40`}
              >
                {s.size}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="shrink-0 rounded-full bg-terracotta px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition active:scale-95 cursor-pointer"
          >
            + Bag
          </button>
        </div>
      )}
    </article>
  );
}
