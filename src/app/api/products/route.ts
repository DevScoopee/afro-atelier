import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.trim();
  const collection = searchParams.get("collection")?.trim();
  const query = searchParams.get("q")?.trim().toLowerCase();

  let items = PRODUCTS;

  if (category && category !== "All") {
    items = items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (collection) {
    items = items.filter((p) => p.collection.toLowerCase() === collection.toLowerCase());
  }

  if (query) {
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.fabric.toLowerCase().includes(query) ||
        p.craftOrigin.toLowerCase().includes(query)
    );
  }

  return NextResponse.json({
    currency: "NGN",
    count: items.length,
    products: items,
  });
}
