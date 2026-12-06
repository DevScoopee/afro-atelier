import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { getProductById } from "@/lib/catalog";
import {
  calculateShippingNgn,
  CheckoutLineItemInput,
  orderStore,
  StoredOrder,
  VerifiedOrderItem,
} from "@/lib/orders";
import {
  isValidEmail,
  sanitizeText,
  verifyMutationSecurity,
} from "@/lib/security";

interface PaystackInitBody {
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  deliveryCity?: string;
  deliveryAddress?: string;
  items?: CheckoutLineItemInput[];
}

export async function POST(request: NextRequest) {
  const sec = verifyMutationSecurity(request);
  if (!sec.ok) {
    return NextResponse.json({ error: sec.error }, { status: sec.status });
  }

  try {
    const body = (await request.json()) as PaystackInitBody;
    const customerName = sanitizeText(body.customerName, 120);
    const customerEmail = sanitizeText(body.customerEmail, 254).toLowerCase();
    const customerPhone = sanitizeText(body.customerPhone, 32);
    const deliveryCity = sanitizeText(body.deliveryCity, 64);
    const deliveryAddress = sanitizeText(body.deliveryAddress, 300);
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !isValidEmail(customerEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid name and email address." },
        { status: 400 }
      );
    }

    if (!customerPhone || customerPhone.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (!deliveryCity || !deliveryAddress) {
      return NextResponse.json(
        { error: "Please provide your delivery city and street address." },
        { status: 400 }
      );
    }

    if (rawItems.length === 0 || rawItems.length > 25) {
      return NextResponse.json(
        { error: "Your bag must contain between 1 and 25 line items." },
        { status: 400 }
      );
    }

    // Re-price every item from the server catalog so client tampering is impossible.
    const verifiedItems: VerifiedOrderItem[] = [];
    let subtotalNgn = 0;

    for (const entry of rawItems) {
      const productId = sanitizeText(entry?.productId, 64);
      const size = sanitizeText(entry?.size, 16);
      const product = getProductById(productId);
      const qty = Math.max(1, Math.min(20, Math.floor(Number(entry?.quantity) || 1)));
      if (!product) {
        return NextResponse.json(
          { error: "One or more items in your bag are invalid." },
          { status: 400 }
        );
      }

      const sizeMatch = product.sizes.find((s) => s.size === size);
      if (!sizeMatch || sizeMatch.stock < qty) {
        return NextResponse.json(
          { error: `${product.name} (${size}) has insufficient stock.` },
          { status: 400 }
        );
      }

      const lineTotalNgn = product.priceNgn * qty;
      subtotalNgn += lineTotalNgn;
      verifiedItems.push({
        productId: product.id,
        name: product.name,
        size: sizeMatch.size,
        quantity: qty,
        unitPriceNgn: product.priceNgn,
        lineTotalNgn,
      });
    }

    const shippingNgn = calculateShippingNgn(subtotalNgn, deliveryCity);
    const totalNgn = subtotalNgn + shippingNgn;
    const reference = `AA-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || request.nextUrl.origin;
    const callbackUrl = `${siteUrl}/checkout/verify?reference=${encodeURIComponent(reference)}`;
    const paystackSecret = process.env.PAYSTACK_SECRET_KEY?.trim();

    if (paystackSecret) {
      const psRes = await fetch("https://api.paystack.co/transaction/initialize", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${paystackSecret}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: customerEmail,
          amount: totalNgn * 100, // Paystack expects amount in kobo
          currency: "NGN",
          reference,
          callback_url: callbackUrl,
          channels: ["card", "bank", "ussd", "bank_transfer"],
          metadata: {
            customerName,
            customerPhone,
            deliveryCity,
            deliveryAddress,
            items: verifiedItems,
          },
        }),
      });

      const psJson = (await psRes.json()) as {
        status?: boolean;
        message?: string;
        data?: { authorization_url?: string; reference?: string };
      };

      if (!psRes.ok || !psJson.status || !psJson.data?.authorization_url) {
        return NextResponse.json(
          { error: psJson.message || "Unable to initialize Paystack transaction." },
          { status: 502 }
        );
      }

      const order: StoredOrder = {
        reference,
        mode: "paystack",
        status: "pending",
        customerName,
        customerEmail,
        customerPhone,
        deliveryCity,
        deliveryAddress,
        items: verifiedItems,
        subtotalNgn,
        shippingNgn,
        totalNgn,
        createdAt: new Date().toISOString(),
      };
      orderStore.set(reference, order);

      return NextResponse.json(
        {
          mode: "paystack",
          reference,
          authorizationUrl: psJson.data.authorization_url,
          totalNgn,
        },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }

    // Demo sandbox mode when PAYSTACK_SECRET_KEY is not yet configured.
    const demoOrder: StoredOrder = {
      reference,
      mode: "demo",
      status: "paid",
      customerName,
      customerEmail,
      customerPhone,
      deliveryCity,
      deliveryAddress,
      items: verifiedItems,
      subtotalNgn,
      shippingNgn,
      totalNgn,
      createdAt: new Date().toISOString(),
      paidAt: new Date().toISOString(),
    };
    orderStore.set(reference, demoOrder);

    return NextResponse.json(
      {
        mode: "demo",
        reference,
        authorizationUrl: `${callbackUrl}&mode=demo`,
        totalNgn,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("Paystack checkout error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
