import { NextRequest, NextResponse } from "next/server";
import { orderStore } from "@/lib/orders";
import { isValidReference } from "@/lib/security";

export async function GET(request: NextRequest) {
  const reference = request.nextUrl.searchParams.get("reference")?.trim() ?? "";
  if (!reference || !isValidReference(reference)) {
    return NextResponse.json(
      { error: "Invalid or missing transaction reference." },
      { status: 400 }
    );
  }

  const existing = orderStore.get(reference);
  const paystackSecret = process.env.PAYSTACK_SECRET_KEY?.trim();

  if (paystackSecret && (!existing || existing.mode === "paystack")) {
    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${paystackSecret}`,
        },
        cache: "no-store",
      }
    );

    const verifyJson = (await verifyRes.json()) as {
      status?: boolean;
      message?: string;
      data?: {
        status?: string;
        amount?: number;
        paid_at?: string;
        channel?: string;
        customer?: { email?: string };
      };
    };

    if (!verifyRes.ok || !verifyJson.status || !verifyJson.data) {
      return NextResponse.json(
        { error: verifyJson.message || "Verification failed." },
        { status: 502 }
      );
    }

    const isSuccess = verifyJson.data.status === "success";
    if (existing) {
      existing.status = isSuccess ? "paid" : "failed";
      existing.paidAt = verifyJson.data.paid_at || existing.paidAt;
      orderStore.set(reference, existing);
    }

    return NextResponse.json(
      {
        verified: isSuccess,
        mode: "paystack",
        reference,
        channel: verifyJson.data.channel,
        amountNgn: (verifyJson.data.amount ?? 0) / 100,
        order: existing ?? null,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  if (!existing) {
    return NextResponse.json(
      { error: "Order reference not found in this session." },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      verified: existing.status === "paid",
      mode: existing.mode,
      reference: existing.reference,
      amountNgn: existing.totalNgn,
      order: existing,
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
