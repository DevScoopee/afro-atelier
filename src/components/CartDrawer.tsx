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
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FBF8F3] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6DDD0] px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-wide">Your Bag</h2>
            <p className="text-xs text-[#655D54]">
              Hand-crafted pieces reserved in small batches
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-full border border-[#E6DDD0] px-3 py-1 text-xs uppercase tracking-widest text-[#655D54] hover:border-[#181512] hover:text-[#181512] cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="border-b border-[#E6DDD0] bg-[#F3EDE2]/70 px-6 py-3">
          <p className="text-xs text-[#181512]">
            {remainingForFree === 0
              ? "You unlocked complimentary delivery across Nigeria."
              : `Add ${formatNgn(remainingForFree)} more for complimentary delivery.`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DDD0]">
            <div
              className="h-full bg-[#B85D3B] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl text-[#181512]">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#655D54]">
                Explore our Aso-Oke outerwear, hand-dyed Adire shirts, and woven accessories.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-6 rounded-full bg-[#181512] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FBF8F3] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E6DDD0]">
              {items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex gap-4 py-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-[#F3EDE2]"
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
                          className="text-sm font-medium text-[#181512] hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#655D54]">Size: {item.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        className="text-xs text-[#655D54] hover:text-[#B85D3B] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E6DDD0] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          className="px-2.5 py-1 text-xs font-semibold hover:text-[#B85D3B] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-xs font-semibold hover:text-[#B85D3B] cursor-pointer"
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
          <div className="border-t border-[#E6DDD0] bg-white px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#655D54]">Subtotal</span>
              <span className="text-lg font-semibold">{formatNgn(subtotalNgn)}</span>
            </div>
            <p className="mt-1 text-xs text-[#655D54]">
              Shipping calculated at checkout (Lagos ₦4,500 • Nationwide ₦7,500).
            </p>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="mt-4 block w-full rounded-full bg-[#181512] py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF8F3] transition hover:bg-[#B85D3B]"
            >
              Proceed to Paystack Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
