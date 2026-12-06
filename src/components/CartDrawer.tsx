"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartContext";
import { BRAND, formatNgn } from "@/lib/brand";

export function CartDrawer() {
  const {
    items,
    subtotalNgn,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, BRAND.shipping.freeThresholdNgn - subtotalNgn);
  const progressPct = Math.min(
    100,
    Math.round((subtotalNgn / BRAND.shipping.freeThresholdNgn) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />

      <aside className="glass-panel-strong relative z-10 flex h-[100dvh] w-full max-w-md flex-col border-l text-ink">
        <div className="flex items-center justify-between border-b border-linen px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-wide">Your Bag</h2>
            <p className="text-xs text-muted">
              Hand-crafted pieces reserved in small batches
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-full border border-linen px-3 py-1 text-xs uppercase tracking-widest text-muted hover:border-ink hover:text-ink cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="border-b border-linen bg-sand/70 px-6 py-3">
          <p className="text-xs text-ink">
            {remainingForFree === 0
              ? "You unlocked complimentary delivery across Nigeria."
              : `Add ${formatNgn(remainingForFree)} more for complimentary delivery.`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-linen">
            <div
              className="h-full bg-terracotta transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl text-ink">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-muted">
                Explore our Aso-Oke outerwear, hand-dyed Adire shirts, and woven accessories.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-6 rounded-full bg-btn px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-btn-fg cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-linen">
              {items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex gap-4 py-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-sand"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="text-sm font-medium text-ink hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted">Size: {item.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        className="text-xs text-muted hover:text-terracotta cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-linen bg-card">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          className="px-2.5 py-1 text-xs font-semibold hover:text-terracotta cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-xs font-semibold hover:text-terracotta cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-semibold">
                        {formatNgn(item.priceNgn * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-linen bg-card px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="text-lg font-semibold">{formatNgn(subtotalNgn)}</span>
            </div>
            <p className="mt-1 text-xs text-muted">
              Shipping calculated at checkout (Lagos ₦4,500 • Nationwide ₦7,500).
            </p>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="mt-4 block w-full rounded-full bg-btn py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-btn-fg transition hover:bg-terracotta hover:text-white"
            >
              Proceed to Paystack Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
