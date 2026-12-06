"use client";

import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { useToast } from "./ToastContext";

export function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      showToast("Please enter a valid email address.");
      return;
    }
    setEmail("");
    showToast("You're on the Harmattan Drop list.");
  }

  return (
    <footer className="border-t border-linen bg-[#181512] text-[#FBF8F3]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-8 sm:py-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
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

        <div className="lg:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B4A]">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CFC6B8]">
            <li>
              <Link href="/#shop" className="hover:text-white">
                Shop Collection
              </Link>
            </li>
            <li>
              <Link href="/wardrobe" className="hover:text-white">
                Styling Wardrobe
              </Link>
            </li>
            <li>
              <Link href="/lookbook" className="hover:text-white">
                Lookbook
              </Link>
            </li>
            <li>
              <Link href="/atelier" className="hover:text-white">
                The Atelier
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-white">
                Delivery &amp; FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B4A]">
            Client Care &amp; Delivery
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CFC6B8]">
            <li>Lagos dispatch: 1–2 business days</li>
            <li>Nationwide delivery: 3–5 business days</li>
            <li>Complimentary delivery over ₦250,000</li>
            <li className="text-xs text-[#9C9386]">
              Card, Bank Transfer &amp; USSD accepted via Paystack
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B4A]">
            Private Drop Alerts
          </h3>
          <p className="mt-4 text-xs leading-relaxed text-[#CFC6B8]">
            Early access when limited Iseyin Aso-Oke and Adire runs restock.
          </p>
          <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email for drop alerts"
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white placeholder:text-[#9C9386] focus:border-[#C59B4A] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#B85D3B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#C59B4A] hover:text-[#181512] cursor-pointer"
            >
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-[#2E2823] px-4 py-4 text-center text-xs text-[#9C9386]">
        © 2026 {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
