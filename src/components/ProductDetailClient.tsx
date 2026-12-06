"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { formatNgn } from "@/lib/brand";
import { useCart } from "./CartContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const initialSize = product.sizes.find((s) => s.stock > 0)?.size ?? product.sizes[0].size;
  const [selectedSize, setSelectedSize] = useState<string>(initialSize);
  const [quantity, setQuantity] = useState(1);

  const selectedStock =
    product.sizes.find((s) => s.size === selectedSize)?.stock ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
      <div className="mb-8 text-xs uppercase tracking-[0.14em] text-[#655D54]">
        <Link href="/" className="hover:text-[#181512]">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/#shop" className="hover:text-[#181512]">
          {product.category}
        </Link>{" "}
        / <span className="text-[#181512]">{product.name}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#F3EDE2] lg:col-span-6">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-[#181512]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FBF8F3]">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D3B]">
            {product.collection}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#181512] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-[#655D54]">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-[#181512]">
              {formatNgn(product.priceNgn)}
            </span>
            {product.compareAtNgn && (
              <span className="text-base text-[#655D54] line-through">
                {formatNgn(product.compareAtNgn)}
              </span>
            )}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[#3B342D]">
            {product.description}
          </p>

          {/* Size selector */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
              <span className="font-semibold text-[#181512]">Select Size</span>
              <span className="text-[#655D54]">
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
                      ? "bg-[#181512] text-[#FBF8F3]"
                      : "border border-[#E6DDD0] bg-white text-[#181512] hover:border-[#181512]"
                  } disabled:opacity-40`}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-[#E6DDD0] bg-white px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1.5 text-sm font-semibold hover:text-[#B85D3B] cursor-pointer"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(selectedStock || 1, q + 1))}
                className="px-3 py-1.5 text-sm font-semibold hover:text-[#B85D3B] cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={selectedStock === 0}
              onClick={() => addItem(product, selectedSize, quantity)}
              className="flex-1 rounded-full bg-[#B85D3B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#181512] disabled:opacity-40 cursor-pointer"
            >
              Add to Bag — {formatNgn(product.priceNgn * quantity)}
            </button>
          </div>

          {/* Craft specs */}
          <dl className="mt-10 divide-y divide-[#E6DDD0] border-y border-[#E6DDD0] text-sm">
            <div className="grid grid-cols-3 py-3.5">
              <dt className="font-medium text-[#655D54]">Origin</dt>
              <dd className="col-span-2 text-[#181512]">{product.craftOrigin}</dd>
            </div>
            <div className="grid grid-cols-3 py-3.5">
              <dt className="font-medium text-[#655D54]">Fabric</dt>
              <dd className="col-span-2 text-[#181512]">{product.fabric}</dd>
            </div>
            <div className="grid grid-cols-3 py-3.5">
              <dt className="font-medium text-[#655D54]">Care</dt>
              <dd className="col-span-2 text-[#181512]">{product.care}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
