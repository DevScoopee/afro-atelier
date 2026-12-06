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
        <h1 className="font-display text-4xl font-semibold text-[#181512]">
          Your bag is currently empty
        </h1>
        <p className="mt-3 text-sm text-[#655D54]">
          Add at least one piece from the collection before proceeding to Paystack checkout.
        </p>
        <Link
          href="/#shop"
          className="mt-8 inline-block rounded-full bg-[#181512] px-7 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FBF8F3]"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D3B]">
          Secure Checkout • Paystack NGN
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-[#181512]">
          Delivery &amp; Payment
        </h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#E6DDD0] bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-display text-2xl font-semibold text-[#181512]">
            Customer &amp; Delivery Details
          </h2>

          {error && (
            <div className="rounded-xl border border-[#B85D3B]/40 bg-[#B85D3B]/10 px-4 py-3 text-sm text-[#8B3A1E]">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#655D54]">
                Full Name
              </label>
              <input
                required
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Tunde Adebayo"
                className="mt-1.5 w-full rounded-xl border border-[#E6DDD0] px-4 py-2.5 text-sm focus:border-[#181512] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#655D54]">
                Email Address
              </label>
              <input
                required
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#E6DDD0] px-4 py-2.5 text-sm focus:border-[#181512] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#655D54]">
                Phone / WhatsApp
              </label>
              <input
                required
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="mt-1.5 w-full rounded-xl border border-[#E6DDD0] px-4 py-2.5 text-sm focus:border-[#181512] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#655D54]">
                Delivery City
              </label>
              <select
                value={deliveryCity}
                onChange={(e) => setDeliveryCity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E6DDD0] bg-white px-4 py-2.5 text-sm focus:border-[#181512] focus:outline-none"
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#655D54]">
              Street Address &amp; Landmark
            </label>
            <textarea
              required
              rows={3}
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="House number, street, estate, and nearest bus stop"
              className="mt-1.5 w-full rounded-xl border border-[#E6DDD0] px-4 py-2.5 text-sm focus:border-[#181512] focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-[#F3EDE2] p-4 text-xs leading-relaxed text-[#655D54]">
            <strong className="text-[#181512]">Paystack Card, Bank Transfer &amp; USSD:</strong>{" "}
            When <code className="font-mono text-[#181512]">PAYSTACK_SECRET_KEY</code> is set in{" "}
            <code className="font-mono text-[#181512]">.env.local</code>, you are redirected to
            Paystack&apos;s hosted checkout. Without a key set, clicking Pay runs our local Demo
            Sandbox so you can test the full receipt verification flow.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#181512] py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF8F3] transition hover:bg-[#B85D3B] disabled:opacity-50 cursor-pointer"
          >
            {submitting
              ? "Initializing Paystack..."
              : `Pay ${formatNgn(totalNgn)} with Paystack`}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-[#E6DDD0] bg-[#F3EDE2]/60 p-6 sm:p-8 lg:col-span-5">
          <h2 className="font-display text-2xl font-semibold text-[#181512]">
            Order Summary
          </h2>

          <ul className="mt-6 divide-y divide-[#E6DDD0]">
            {items.map((item) => (
              <li key={`${item.productId}-${item.size}`} className="flex gap-3 py-3.5">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-white">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium text-[#181512]">{item.name}</p>
                  <p className="text-xs text-[#655D54]">
                    Size {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold">
                  {formatNgn(item.priceNgn * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2.5 border-t border-[#E6DDD0] pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[#655D54]">Subtotal</span>
              <span>{formatNgn(subtotalNgn)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#655D54]">Delivery ({deliveryCity})</span>
              <span>{shippingNgn === 0 ? "Complimentary" : formatNgn(shippingNgn)}</span>
            </div>
            <div className="flex justify-between border-t border-[#E6DDD0] pt-3 text-base font-semibold">
              <span>Total</span>
              <span>{formatNgn(totalNgn)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
