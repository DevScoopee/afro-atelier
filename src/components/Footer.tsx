import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-[#E6DDD0] bg-[#181512] text-[#FBF8F3]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold tracking-[0.16em]">
            {BRAND.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CFC6B8]">
            {BRAND.description}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[#C59B4A]">
            {BRAND.city} • {BRAND.instagram}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B4A]">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CFC6B8]">
            <li>
              <Link href="/#shop" className="hover:text-white">
                Shop Collection
              </Link>
            </li>
            <li>
              <Link href="/#craft" className="hover:text-white">
                Heritage Textiles
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-white">
                Paystack Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B4A]">
            Mobile-Ready Store API
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#CFC6B8]">
            Catalog and checkout endpoints are exposed as JSON REST routes so a future React Native
            or Flutter app shares the exact same inventory and Paystack flow:
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-mono text-[#FBF8F3]">
            <Link
              href="/api/products"
              className="rounded border border-[#3B342D] px-2.5 py-1 hover:border-[#C59B4A]"
            >
              GET /api/products
            </Link>
            <span className="rounded border border-[#3B342D] px-2.5 py-1">
              POST /api/checkout/paystack
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#2E2823] px-4 py-4 text-center text-xs text-[#9C9386]">
        © 2026 {BRAND.name}. Built with Next.js + Tailwind CSS.
      </div>
    </footer>
  );
}
