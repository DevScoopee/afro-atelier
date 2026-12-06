"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";
import { BRAND, formatNgn } from "@/lib/brand";

function isSafeCheckoutRedirect(url: string): boolean {
  if (url.startsWith("/checkout/verify")) return true;
  try {
    const parsed = new URL(url);
    if (typeof window !== "undefined" && parsed.origin === window.location.origin) {
      return parsed.pathname.startsWith("/checkout/verify");
    }
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === "checkout.paystack.com" ||
        parsed.hostname.endsWith(".paystack.com"))
    );
  } catch {
    return false;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalNgn } = useCart();

  const [csrfToken, setCsrfToken] = useState<string>("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("Lagos");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/csrf", { credentials: "same-origin" })
      .then((r) => r.json())
      .then((data: { csrfToken?: string }) => {
        if (active && data.csrfToken) setCsrfToken(data.csrfToken);
      })
      .catch(() => {
        // will retry on submit
      });
    return () => {
      active = false;
    };
  }, []);

  const shippingNgn =
    subtotalNgn === 0
      ? 0
      : subtotalNgn >= BRAND.shipping.freeThresholdNgn
        ? 0
        : deliveryCity.trim().toLowerCase() === "lagos"
          ? BRAND.shipping.lagosFlatNgn
          : BRAND.shipping.nationwideFlatNgn;

  const totalNgn = subtotalNgn + shippingNgn;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      let token = csrfToken;
      if (!token) {
        const csrfRes = await fetch("/api/csrf", { credentials: "same-origin" });
        const csrfData = (await csrfRes.json()) as { csrfToken?: string };
        token = csrfData.csrfToken ?? "";
        if (token) setCsrfToken(token);
      }

      const res = await fetch("/api/checkout/paystack", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": token,
        },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          deliveryCity,
          deliveryAddress,
          items: items.map((i) => ({
            productId: i.productId,
            size: i.size,
            quantity: i.quantity,
          })),
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        authorizationUrl?: string;
      };

      if (!res.ok || !data.authorizationUrl) {
        setError(data.error || "Unable to start Paystack checkout.");
        setSubmitting(false);
        return;
      }

      if (!isSafeCheckoutRedirect(data.authorizationUrl)) {
        setError("Blocked an unexpected checkout redirect URL.");
        setSubmitting(false);
        return;
      }

      if (data.authorizationUrl.startsWith("http")) {
        window.location.href = data.authorizationUrl;
      } else {
        router.push(data.authorizationUrl);
      }
    } catch {
      setError("Network error while connecting to checkout.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          Your bag is currently empty
        </h1>
        <p className="mt-3 text-sm text-muted">
          Add at least one piece from the collection before proceeding to Paystack checkout.
        </p>
        <Link
          href="/#shop"
          className="mt-8 inline-block rounded-full bg-btn px-7 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-btn-fg"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Secure Checkout • Paystack NGN
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-ink">
          Delivery &amp; Payment
        </h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-linen bg-card p-6 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-display text-2xl font-semibold text-ink">
            Customer &amp; Delivery Details
          </h2>

          {error && (
            <div className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-sm text-terracotta">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Full Name
              </label>
              <input
                required
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Tunde Adebayo"
                className="mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Email Address
              </label>
              <input
                required
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Phone / WhatsApp
              </label>
              <input
                required
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Delivery City
              </label>
              <select
                value={deliveryCity}
                onChange={(e) => setDeliveryCity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
              >
                <option value="Lagos">Lagos (₦4,500 standard)</option>
                <option value="Abuja">Abuja (₦7,500 express)</option>
                <option value="Port Harcourt">Port Harcourt (₦7,500 express)</option>
                <option value="Ibadan">Ibadan (₦7,500 express)</option>
                <option value="Other Nigeria">Other State in Nigeria (₦7,500)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Street Address &amp; Landmark
            </label>
            <textarea
              required
              rows={3}
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="House number, street, estate, and nearest bus stop"
              className="mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-sand p-4 text-xs leading-relaxed text-muted">
            <strong className="text-ink">Paystack Card, Bank Transfer &amp; USSD:</strong>{" "}
            Encrypted checkout powered by Paystack. Complete your order quickly using your debit
            card, instant bank transfer, or USSD.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-btn py-4 text-xs font-semibold uppercase tracking-[0.16em] text-btn-fg transition hover:bg-terracotta hover:text-white disabled:opacity-50 cursor-pointer"
          >
            {submitting
              ? "Initializing Paystack..."
              : `Pay ${formatNgn(totalNgn)} with Paystack`}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-linen bg-sand/70 p-6 sm:p-8 lg:col-span-5">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Order Summary
          </h2>

          <ul className="mt-6 divide-y divide-linen">
            {items.map((item) => (
              <li key={`${item.productId}-${item.size}`} className="flex gap-3 py-3.5">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-card">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium text-ink">{item.name}</p>
                  <p className="text-xs text-muted">
                    Size {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold">
                  {formatNgn(item.priceNgn * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2.5 border-t border-linen pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span>{formatNgn(subtotalNgn)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery ({deliveryCity})</span>
              <span>{shippingNgn === 0 ? "Complimentary" : formatNgn(shippingNgn)}</span>
            </div>
            <div className="flex justify-between border-t border-linen pt-3 text-base font-semibold">
              <span>Total</span>
              <span>{formatNgn(totalNgn)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
