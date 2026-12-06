"use client";

import Link from "next/link";
import { useCart } from "./CartContext";
import { BRAND } from "@/lib/brand";

export function Navbar() {
  const { itemCount, setCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FBF8F3]/92 backdrop-blur-md">
      <div className="bg-[#1F2A44] px-4 py-1.5 text-center text-[11px] tracking-[0.18em] text-[#FBF8F3] uppercase">
        Harmattan Drop &apos;26 • Complimentary Lagos &amp; Nationwide Delivery Over ₦250,000
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
        <nav className="hidden items-center gap-7 text-xs font-medium tracking-[0.15em] uppercase text-[#655D54] md:flex">
          <Link href="/#shop" className="transition hover:text-[#181512]">
            Shop
          </Link>
          <Link href="/#craft" className="transition hover:text-[#181512]">
            Our Craft
          </Link>
          <Link href="/#lookbook" className="transition hover:text-[#181512]">
            Lookbook
          </Link>
        </nav>

        <Link
          href="/"
          className="font-display text-2xl font-semibold tracking-[0.16em] text-[#181512] sm:text-3xl"
        >
          {BRAND.name}
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/checkout"
            className="hidden text-xs font-medium tracking-[0.14em] uppercase text-[#655D54] transition hover:text-[#181512] sm:inline-block"
          >
            Checkout
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#181512] px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#181512] transition hover:bg-[#181512] hover:text-[#FBF8F3] cursor-pointer"
          >
            <span>Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B85D3B] px-1.5 text-[11px] font-bold text-white">
              {itemCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
