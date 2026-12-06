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
              <Link href="/#lookbook" className="hover:text-white">
                Lookbook
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-white">
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B4A]">
            Client Care &amp; Delivery
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CFC6B8]">
            <li>Lagos dispatch: 1–2 business days</li>
            <li>Nationwide delivery: 3–5 business days</li>
            <li>Complimentary delivery on orders over ₦250,000</li>
            <li className="text-xs text-[#9C9386]">
              Card, Bank Transfer &amp; USSD accepted via Paystack
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#2E2823] px-4 py-4 text-center text-xs text-[#9C9386]">
        © 2026 {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
