"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";
import type { Product } from "@/lib/catalog";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  size: string;
  priceNgn: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalNgn: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (product: Product, size: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeItem: (productId: string, size: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "afro-atelier-cart-v1";
const CART_EVENT = "afro-atelier-cart-change";
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function readCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as CartItem[];
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function writeCart(next: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // ignore storage errors
  }
}

function subscribeCart(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(CART_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CART_EVENT, handler);
  };
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    readCartSnapshot,
    () => EMPTY_CART
  );
  const [isCartOpen, setCartOpen] = useState(false);

  const addItem = (product: Product, size: string, quantity = 1) => {
    const current = readCartSnapshot();
    const idx = current.findIndex((i) => i.productId === product.id && i.size === size);
    const next = [...current];
    if (idx >= 0) {
      next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
    } else {
      next.push({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        size,
        priceNgn: product.priceNgn,
        quantity,
      });
    }
    writeCart(next);
    setCartOpen(true);
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }
    const next = readCartSnapshot().map((i) =>
      i.productId === productId && i.size === size ? { ...i, quantity } : i
    );
    writeCart(next);
  };

  const removeItem = (productId: string, size: string) => {
    const next = readCartSnapshot().filter(
      (i) => !(i.productId === productId && i.size === size)
    );
    writeCart(next);
  };

  const clearCart = () => writeCart([]);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalNgn = items.reduce((sum, i) => sum + i.priceNgn * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotalNgn,
        isCartOpen,
        setCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
