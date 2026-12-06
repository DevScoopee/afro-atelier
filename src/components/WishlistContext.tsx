"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

interface WishlistContextValue {
  savedIds: string[];
  savedCount: number;
  isSaved: (productId: string) => boolean;
  toggleSaved: (productId: string) => boolean;
}

const STORAGE_KEY = "afro-atelier-wishlist-v1";
const WISHLIST_EVENT = "afro-atelier-wishlist-change";
const EMPTY_LIST: string[] = [];

let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_LIST;

function readWishlistSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_LIST;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as string[];
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_LIST;
    return cachedParsed;
  } catch {
    return EMPTY_LIST;
  }
}

function writeWishlist(next: string[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(WISHLIST_EVENT));
  } catch {
    // ignore storage errors
  }
}

function subscribeWishlist(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(WISHLIST_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(WISHLIST_EVENT, handler);
  };
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const savedIds = useSyncExternalStore(
    subscribeWishlist,
    readWishlistSnapshot,
    () => EMPTY_LIST
  );

  const isSaved = (productId: string) => savedIds.includes(productId);

  const toggleSaved = (productId: string): boolean => {
    const current = readWishlistSnapshot();
    const exists = current.includes(productId);
    const next = exists
      ? current.filter((id) => id !== productId)
      : [...current, productId];
    writeWishlist(next);
    return !exists;
  };

  return (
    <WishlistContext.Provider
      value={{
        savedIds,
        savedCount: savedIds.length,
        isSaved,
        toggleSaved,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}
