"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { ThemeToggle } from "./ThemeToggle";
import { BRAND } from "@/lib/brand";

export function Navbar() {
  const { itemCount, setCartOpen } = useCart();
  const { savedCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--glass-border)] bg-[var(--bg-nav)] backdrop-blur-xl backdrop-saturate-150">
      <div className="bg-gradient-to-r from-[#182136] via-[#1f2a44] to-[#273556] px-4 py-1.5 text-center text-[11px] tracking-[0.18em] text-[#FBF8F3] uppercase">
        Harmattan Drop &apos;26 • Complimentary Lagos &amp; Nationwide Delivery Over ₦250,000
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-ink md:hidden cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          <nav className="hidden items-center gap-6 text-xs font-medium tracking-[0.15em] uppercase text-muted md:flex">
            <Link href="/#shop" className="transition hover:text-ink">
              Shop
            </Link>
            <Link href="/lookbook" className="transition hover:text-ink">
              Lookbook
            </Link>
            <Link href="/atelier" className="transition hover:text-ink">
              Atelier
            </Link>
          </nav>
        </div>

        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-[0.16em] text-ink sm:text-3xl"
        >
          {BRAND.name}
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <Link
            href="/#shop"
            aria-label={`Saved pieces (${savedCount})`}
            title={`Saved pieces (${savedCount})`}
            className="glass-pill hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink transition hover:border-terracotta/50 sm:inline-flex"
          >
            <svg className="h-3.5 w-3.5 text-terracotta" viewBox="0 0 24 24" fill={savedCount > 0 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21s-6.7-4.35-9.33-8.1C.73 10.12 1.4 6.2 4.6 4.65a5.28 5.28 0 0 1 6.13 1.15L12 7.1l1.27-1.3a5.28 5.28 0 0 1 6.13-1.15c3.2 1.55 3.87 5.47 1.93 8.25C18.7 16.65 12 21 12 21z" />
            </svg>
            <span>{savedCount}</span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-ink transition hover:border-terracotta/50 hover:bg-btn hover:text-btn-fg cursor-pointer sm:px-4"
          >
            <span>Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1.5 text-[11px] font-bold text-white">
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-linen bg-[var(--bg-nav)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-xs font-semibold tracking-[0.15em] uppercase text-ink">
            <Link href="/#shop" onClick={() => setMobileOpen(false)} className="py-1">
              Shop Collection
            </Link>
            <Link href="/lookbook" onClick={() => setMobileOpen(false)} className="py-1">
              Harmattan &apos;26 Lookbook
            </Link>
            <Link href="/atelier" onClick={() => setMobileOpen(false)} className="py-1">
              Our Atelier &amp; Craft
            </Link>
            <Link href="/#faq" onClick={() => setMobileOpen(false)} className="py-1">
              Delivery &amp; FAQ
            </Link>
            <Link href="/checkout" onClick={() => setMobileOpen(false)} className="py-1 text-terracotta">
              Checkout
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
