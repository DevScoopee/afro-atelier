# AFRO ATELIER — Product Roadmap

This file tracks planned next-phase upgrades so they are never forgotten as the storefront grows.

## Phase 1 (Implemented)
- Editorial Next.js + Tailwind storefront (`NGN` / Paystack checkout + XSS/CSRF hardening)
- Light / Dark / System single-tap theme switcher & liquid-glass UI
- Adaptive mobile / tablet / desktop layout (`useDeviceProfile`)
- Interactive **Styling Wardrobe (`/wardrobe`) — Version 1**:
  - Mix-and-match Outerwear, Tops & Sets, and Carry/Accessories
  - **"Style Me"** curated outfit shuffler
  - **"Share Fit"** URL query state (`/wardrobe?outerwear=...&top=...&carry=...`)
  - **1-Tap "Add Full Look to Bag"** with per-piece size selection

## Phase 2 — Virtual Try-On ("Wardrobe Version 2")
- **Goal:** Let shoppers preview selected Afro-contemporary garments on real human model presets (multiple body types & skin tones) or upload their own full-body photo.
- **Architecture Hook Ready:** `src/lib/wardrobe.ts` already defines `VirtualTryOnRequest` and `VirtualTryOnResult` interfaces so an image-to-garment Virtual Try-On API route (`POST /api/wardrobe/try-on`) can plug directly into `/wardrobe` without redesigning the Studio UI.
- **Guardrails when enabling:**
  - Require CSRF verification + rate limiting on `POST /api/wardrobe/try-on` (since AI try-on calls incur API cost).
  - Never persist uploaded customer photos permanently without explicit consent; process ephemerally or auto-expire storage objects.
  - Update `Content-Security-Policy` `img-src` in `next.config.ts` if generated try-on images are served from an external CDN/storage bucket.

## Phase 3 — Persistence, Admin & Mobile App
- **Supabase (Postgres + Auth + Storage):** Persistent orders, live stock decrements, Paystack HMAC webhook (`POST /api/webhooks/paystack`), and protected `/admin` catalog/order management.
- **Mobile App (React Native / Expo):** Shares `/api/products`, `/api/checkout/paystack`, and `/wardrobe` outfit payloads.
