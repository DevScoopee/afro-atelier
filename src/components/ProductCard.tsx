"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { formatNgn } from "@/lib/brand";
import { useCart } from "./CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const defaultSize = product.sizes.find((s) => s.stock > 0)?.size ?? "M";
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#F3EDE2]">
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
          <span className="absolute left-3 top-3 rounded-full bg-[#181512]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FBF8F3]">
            {product.badge}
          </span>
        )}

        <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-lg border border-[#E6DDD0]/80 bg-[#FBF8F3]/95 p-2.5 opacity-0 shadow-lg backdrop-blur-sm transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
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
                      ? "bg-[#181512] text-[#FBF8F3]"
                      : "bg-[#F3EDE2] text-[#181512] hover:bg-[#E6DDD0]"
                  } disabled:opacity-40`}
                >
                  {s.size}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => addItem(product, selectedSize, 1)}
              className="shrink-0 rounded-full bg-[#B85D3B] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#181512] cursor-pointer"
            >
              + Add
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#655D54]">
            {product.category}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="mt-0.5 block font-display text-xl font-semibold text-[#181512] hover:text-[#B85D3B]"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-xs text-[#655D54]">{product.subtitle}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-semibold text-[#181512]">
            {formatNgn(product.priceNgn)}
          </p>
          {product.compareAtNgn && (
            <p className="text-xs text-[#655D54] line-through">
              {formatNgn(product.compareAtNgn)}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
