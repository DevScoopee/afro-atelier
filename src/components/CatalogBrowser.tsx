"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type ProductCategory } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

export function CatalogBrowser() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProductCategory>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const catMatch =
        activeCategory === "All" || product.category === activeCategory;
      const textMatch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.fabric.toLowerCase().includes(q) ||
        product.craftOrigin.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, search]);

  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
      <div className="flex flex-col gap-6 border-b border-linen pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Harmattan Drop &apos;26
          </p>
          <h2 className="mt-1 font-display text-4xl font-semibold tracking-tight text-ink">
            The Collection
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Aso-Oke, Adire, linen..."
            className="w-full rounded-full border border-linen bg-card px-4 py-2 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none sm:w-64"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition cursor-pointer ${
                active
                  ? "bg-btn text-btn-fg"
                  : "border border-linen bg-card text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-linen bg-card p-12 text-center">
          <p className="font-display text-2xl text-ink">No pieces match your filter</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearch("");
            }}
            className="mt-4 rounded-full bg-btn px-5 py-2 text-xs font-semibold uppercase tracking-widest text-btn-fg cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
