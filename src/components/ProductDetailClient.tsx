"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { buildWhatsappUrl, formatNgn } from "@/lib/brand";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { useToast } from "./ToastContext";
import { SizeGuideModal } from "./SizeGuideModal";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isSaved, toggleSaved } = useWishlist();
  const { showToast } = useToast();

  const initialSize = product.sizes.find((s) => s.stock > 0)?.size ?? product.sizes[0].size;
  const [selectedSize, setSelectedSize] = useState<string>(initialSize);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const selectedStock =
    product.sizes.find((s) => s.size === selectedSize)?.stock ?? 0;
  const saved = isSaved(product.id);

  function handleAddToBag() {
    addItem(product, selectedSize, quantity);
    showToast(`Added ${product.name} (${selectedSize}) to bag`);
  }

  function handleToggleSave() {
    const nowSaved = toggleSaved(product.id);
    showToast(nowSaved ? `Saved ${product.name}` : `Removed ${product.name} from saved`);
  }

  const bespokeHref = buildWhatsappUrl(
    `Hello Afro Atelier, I'd like to request custom measurements for ${product.name} (base size ${selectedSize}).`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
      <div className="mb-8 text-xs uppercase tracking-[0.14em] text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/#shop" className="hover:text-ink">
          {product.category}
        </Link>{" "}
        / <span className="text-ink">{product.name}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[var(--glass-ring)] bg-sand lg:col-span-6">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#181512]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FBF8F3] backdrop-blur-md">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              {product.collection}
            </p>
            <button
              type="button"
              onClick={handleToggleSave}
              aria-pressed={saved}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink hover:border-terracotta/50 cursor-pointer"
            >
              <svg
                className={`h-3.5 w-3.5 ${saved ? "text-terracotta" : "text-muted"}`}
                viewBox="0 0 24 24"
                fill={saved ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 21s-6.7-4.35-9.33-8.1C.73 10.12 1.4 6.2 4.6 4.65a5.28 5.28 0 0 1 6.13 1.15L12 7.1l1.27-1.3a5.28 5.28 0 0 1 6.13-1.15c3.2 1.55 3.87 5.47 1.93 8.25C18.7 16.65 12 21 12 21z" />
              </svg>
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
          </div>

          <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-muted">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-ink">
              {formatNgn(product.priceNgn)}
            </span>
            {product.compareAtNgn && (
              <span className="text-base text-muted line-through">
                {formatNgn(product.compareAtNgn)}
              </span>
            )}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-body">
            {product.description}
          </p>

          {/* Size selector */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-ink">Select Size</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="underline decoration-terracotta/60 underline-offset-4 text-terracotta hover:text-ink cursor-pointer"
                >
                  Size &amp; Fit Guide
                </button>
              </div>
              <span className="text-muted">
                {selectedStock > 0 ? `${selectedStock} in atelier stock` : "Sold out"}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.sizes.map((s) => (
                <button
                  key={s.size}
                  type="button"
                  disabled={s.stock === 0}
                  onClick={() => {
                    setSelectedSize(s.size);
                    setQuantity(1);
                  }}
                  className={`min-w-14 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                    selectedSize === s.size
                      ? "bg-btn text-btn-fg shadow-sm"
                      : "glass-pill text-ink hover:border-ink"
                  } disabled:opacity-40`}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="glass-pill inline-flex w-fit items-center rounded-full px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2 text-sm font-semibold hover:text-terracotta cursor-pointer"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(selectedStock || 1, q + 1))}
                className="px-3.5 py-2 text-sm font-semibold hover:text-terracotta cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={selectedStock === 0}
              onClick={handleAddToBag}
              className="w-full rounded-full bg-terracotta px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md transition hover:bg-btn hover:text-btn-fg disabled:opacity-40 cursor-pointer sm:flex-1 sm:py-3.5"
            >
              Add to Bag — {formatNgn(product.priceNgn * quantity)}
            </button>
          </div>

          <div className="mt-4">
            <a
              href={bespokeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-ink transition hover:border-terracotta/50"
            >
              <span>Need custom tailoring? Request bespoke fit via WhatsApp →</span>
            </a>
          </div>

          {/* Craft specs */}
          <dl className="glass-panel mt-8 divide-y divide-linen rounded-2xl px-5 text-sm">
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-3">
              <dt className="font-medium text-muted">Fit</dt>
              <dd className="text-ink sm:col-span-2">{product.fitNote}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-3">
              <dt className="font-medium text-muted">Origin</dt>
              <dd className="text-ink sm:col-span-2">{product.craftOrigin}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-3">
              <dt className="font-medium text-muted">Fabric</dt>
              <dd className="text-ink sm:col-span-2">{product.fabric}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-3">
              <dt className="font-medium text-muted">Care</dt>
              <dd className="text-ink sm:col-span-2">{product.care}</dd>
            </div>
          </dl>
        </div>
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        fitNote={product.fitNote}
      />
    </div>
  );
}
