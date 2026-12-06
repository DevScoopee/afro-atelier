"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/components/CartContext";
import { formatNgn } from "@/lib/brand";
import type { StoredOrder } from "@/lib/orders";

interface VerifyResponse {
  verified: boolean;
  mode: "paystack" | "demo";
  reference: string;
  channel?: string;
  amountNgn: number;
  order: StoredOrder | null;
  error?: string;
}

function VerifyContent() {
  const params = useSearchParams();
  const reference = params.get("reference");
  const { clearCart } = useCart();

  const [state, setState] = useState<{
    loading: boolean;
    data: VerifyResponse | null;
    error: string | null;
  }>({
    loading: Boolean(reference),
    data: null,
    error: reference ? null : "No transaction reference provided.",
  });

  useEffect(() => {
    if (!reference) return;

    let cancelled = false;
    fetch(`/api/checkout/verify?reference=${encodeURIComponent(reference)}`)
      .then(async (res) => {
        const json = (await res.json()) as VerifyResponse;
        if (!res.ok) throw new Error(json.error || "Unable to verify payment.");
        return json;
      })
      .then((json) => {
        if (cancelled) return;
        if (json.verified) clearCart();
        setState({ loading: false, data: json, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setState({
          loading: false,
          data: null,
          error: err instanceof Error ? err.message : "Verification error.",
        });
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reference]);

  if (state.loading) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="font-display text-3xl text-[#181512]">Verifying payment...</p>
        <p className="mt-2 text-sm text-[#655D54]">Confirming reference {reference}</p>
      </div>
    );
  }

  if (state.error || !state.data) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#181512]">
          Verification Issue
        </h1>
        <p className="mt-3 text-sm text-[#B85D3B]">
          {state.error ?? "We could not confirm this payment."}
        </p>
        <Link
          href="/checkout"
          className="mt-8 inline-block rounded-full bg-[#181512] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white"
        >
          Return to Checkout
        </Link>
      </div>
    );
  }

  const { verified, mode, amountNgn, order } = state.data;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-8">
      <div className="rounded-3xl border border-[#E6DDD0] bg-white p-8 shadow-sm sm:p-10">
        <span
          className={`inline-block rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
            verified
              ? "bg-[#1F2A44] text-[#FBF8F3]"
              : "bg-[#B85D3B]/15 text-[#B85D3B]"
          }`}
        >
          {verified
            ? mode === "demo"
              ? "Order Confirmed (Demo Sandbox)"
              : "Payment Verified via Paystack"
            : "Payment Pending / Failed"}
        </span>

        <h1 className="mt-4 font-display text-4xl font-semibold text-[#181512]">
          {verified ? "Thank you for your order." : "Payment not completed."}
        </h1>
        <p className="mt-2 text-sm text-[#655D54]">
          Reference: <span className="font-mono text-[#181512]">{state.data.reference}</span>
        </p>

        {order && (
          <div className="mt-8 border-t border-[#E6DDD0] pt-6 text-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#655D54]">Customer</p>
                <p className="mt-1 font-medium text-[#181512]">{order.customerName}</p>
                <p className="text-[#655D54]">{order.customerEmail}</p>
                <p className="text-[#655D54]">{order.customerPhone}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#655D54]">Delivery</p>
                <p className="mt-1 font-medium text-[#181512]">{order.deliveryCity}</p>
                <p className="text-[#655D54]">{order.deliveryAddress}</p>
              </div>
            </div>

            <ul className="mt-6 divide-y divide-[#E6DDD0] border-y border-[#E6DDD0]">
              {order.items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex justify-between py-3"
                >
                  <span>
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                  <span className="font-semibold">{formatNgn(item.lineTotalNgn)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex justify-between text-base font-semibold">
              <span>Total Paid</span>
              <span>{formatNgn(amountNgn)}</span>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#181512] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FBF8F3]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl px-4 py-24 text-center text-sm text-[#655D54]">
          Loading order receipt...
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
