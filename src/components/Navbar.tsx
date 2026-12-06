"use client";

import Link from "next/link";
import { useCart } from "./CartContext";
import { ThemeToggle } from "./ThemeToggle";
import { BRAND } from "@/lib/brand";

export function Navbar() {
  const { itemCount, setCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--glass-border)] bg-[var(--bg-nav)] backdrop-blur-xl backdrop-saturate-150">
      <div className="bg-gradient-to-r from-[#182136] via-[#1f2a44] to-[#273556] px-4 py-1.5 text-center text-[11px] tracking-[0.18em] text-[#FBF8F3] uppercase">
        Harmattan Drop &apos;26 • Complimentary Lagos &amp; Nationwide Delivery Over ₦250,000
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-8">
        <nav className="hidden items-center gap-7 text-xs font-medium tracking-[0.15em] uppercase text-muted md:flex">
          <Link href="/#shop" className="transition hover:text-ink">
            Shop
          </Link>
          <Link href="/#craft" className="transition hover:text-ink">
            Our Craft
          </Link>
          <Link href="/#lookbook" className="transition hover:text-ink">
            Lookbook
          </Link>
        </nav>

        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-[0.16em] text-ink sm:text-3xl"
        >
          {BRAND.name}
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-4">
          <ThemeToggle />
          <Link
            href="/checkout"
            className="hidden text-xs font-medium tracking-[0.14em] uppercase text-muted transition hover:text-ink lg:inline-block"
          >
            Checkout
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
    </header>
  );
}
