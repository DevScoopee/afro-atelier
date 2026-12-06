"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type ProductCategory } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";
import { useWishlist } from "./WishlistContext";

type SortOption = "featured" | "price-asc" | "price-desc";

export function CatalogBrowser() {
  const { savedIds, savedCount } = useWishlist();
  const [activeCategory, setActiveCategory] = useState<"All" | ProductCategory>("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [savedOnly, setSavedOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const catMatch =
        activeCategory === "All" || product.category === activeCategory;
      const savedMatch = !savedOnly || savedIds.includes(product.id);
      const textMatch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.fabric.toLowerCase().includes(q) ||
        product.craftOrigin.toLowerCase().includes(q);
      return catMatch && savedMatch && textMatch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceNgn - b.priceNgn);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceNgn - a.priceNgn);
    }
    return list;
  }, [activeCategory, search, sortBy, savedOnly, savedIds]);

  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
      <div className="flex flex-col gap-6 border-b border-linen pb-6 lg:flex-row lg:items-end lg:justify-between">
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
            className="glass-pill w-full rounded-full px-4 py-2 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none sm:w-60"
          />

          <select
            aria-label="Sort collection"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="glass-pill rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider text-ink focus:border-ink focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition cursor-pointer ${
                  active
                    ? "bg-btn text-btn-fg shadow-sm"
                    : "glass-pill text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((v) => !v)}
          aria-pressed={savedOnly}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition cursor-pointer ${
            savedOnly
              ? "bg-terracotta text-white shadow-sm"
              : "glass-pill text-muted hover:text-ink"
          }`}
        >
          <span>♥ Saved ({savedCount})</span>
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel mt-12 rounded-2xl p-12 text-center">
          <p className="font-display text-2xl text-ink">
            {savedOnly
              ? "No saved pieces yet"
              : "No pieces match your filter"}
          </p>
          <p className="mt-2 text-sm text-muted">
            {savedOnly
              ? "Tap the heart icon on any garment to save it for later."
              : "Try clearing your search or switching categories."}
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearch("");
              setSavedOnly(false);
            }}
            className="mt-5 rounded-full bg-btn px-5 py-2 text-xs font-semibold uppercase tracking-widest text-btn-fg cursor-pointer"
          >
            Show All Pieces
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
