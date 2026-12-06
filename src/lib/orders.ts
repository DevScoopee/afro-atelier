import { BRAND } from "./brand";

export interface CheckoutLineItemInput {
  productId: string;
  size: string;
  quantity: number;
}

export interface VerifiedOrderItem {
  productId: string;
  name: string;
  size: string;
  quantity: number;
  unitPriceNgn: number;
  lineTotalNgn: number;
}

export interface StoredOrder {
  reference: string;
  mode: "paystack" | "demo";
  status: "pending" | "paid" | "failed";
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryCity: string;
  deliveryAddress: string;
  items: VerifiedOrderItem[];
  subtotalNgn: number;
  shippingNgn: number;
  totalNgn: number;
  createdAt: string;
  paidAt?: string;
}

// In-memory store for local/sandbox verification; swap for Supabase/Postgres before production.
const globalForOrders = globalThis as unknown as {
  __afroAtelierOrders?: Map<string, StoredOrder>;
};

export const orderStore =
  globalForOrders.__afroAtelierOrders ??
  (globalForOrders.__afroAtelierOrders = new Map<string, StoredOrder>());

export function calculateShippingNgn(subtotalNgn: number, city: string): number {
  if (subtotalNgn <= 0) return 0;
  if (subtotalNgn >= BRAND.shipping.freeThresholdNgn) return 0;
  return city.trim().toLowerCase() === "lagos"
    ? BRAND.shipping.lagosFlatNgn
    : BRAND.shipping.nationwideFlatNgn;
}
