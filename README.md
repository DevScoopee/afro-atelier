# AFRO ATELIER

An Afro-contemporary fashion storefront built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring Naira (`₦` / `NGN`) pricing, a mobile-ready REST API layer, Paystack checkout integration (with local demo sandbox mode), and XSS/CSRF protections.

## Features

- **Editorial Storefront & Lookbook:** Category filtering, live search, and responsive product grid showcasing small-batch Aso-Oke, Adire, Kente, Bògòlanfini, and raw linen pieces.
- **Product Detail Pages:** Dynamic `/products/[slug]` pages with size selection, atelier stock counts, craft provenance, fabric, and care specs.
- **Persistent Bag Drawer:** Client-side cart synced via `useSyncExternalStore` + `localStorage` with complimentary delivery progress tracking (`₦250,000+`).
- **Paystack Checkout & Verification:**
  - Server-side catalog pricing and shipping calculation (`₦4,500` Lagos / `₦7,500` nationwide).
  - Supports hosted Paystack checkout (`Card`, `Bank Transfer`, `USSD`) when `PAYSTACK_SECRET_KEY` is configured, and falls back to a local Demo Sandbox when unset.
- **Mobile-Ready API Routes:** Clean JSON endpoints ready to be shared with a future React Native / Flutter mobile app:
  - `GET /api/products` (supports `?category=`, `?collection=`, `?q=`)
  - `GET /api/products/[slug]`
  - `GET /api/csrf`
  - `POST /api/checkout/paystack`
  - `GET /api/checkout/verify?reference=...`
- **Security Hardening:**
  - Content Security Policy (CSP), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
  - Double-submit CSRF token (`aa_csrf` cookie + `x-csrf-token` header), `Origin`/`Referer` + `Sec-Fetch-Site` checks, strict `application/json` enforcement, server-side input sanitization, and checkout redirect allowlisting.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment (optional for Demo Sandbox):**
   ```bash
   cp .env.example .env.local
   ```
   Leave `PAYSTACK_SECRET_KEY` empty to test in Demo Sandbox mode, or add your Paystack test/live keys from your Paystack dashboard. **Never commit `.env.local`.**

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Lint & production build:**
   ```bash
   npm run lint
   npm run build
   ```

## Deploying to Vercel

1. Push the repository to GitHub (keep `.env.local` out of Git).
2. Import the project in [Vercel](https://vercel.com).
3. Add `PAYSTACK_SECRET_KEY`, `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`, and `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** (optional if demoing without live Paystack keys).
4. Deploy.
