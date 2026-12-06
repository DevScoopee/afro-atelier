import crypto from "node:crypto";
import type { NextRequest } from "next/server";

export const CSRF_COOKIE_NAME = "aa_csrf";
export const CSRF_HEADER_NAME = "x-csrf-token";

export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getAllowedOrigins(request: NextRequest): Set<string> {
  const allowed = new Set<string>([request.nextUrl.origin]);
  const envOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envOrigin) {
    try {
      allowed.add(new URL(envOrigin).origin);
    } catch {
      // ignore invalid env URL
    }
  }
  const host = request.headers.get("host");
  if (host) {
    const proto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "") || "http";
    allowed.add(`${proto}://${host}`);
  }
  return allowed;
}

export interface CsrfCheckResult {
  ok: boolean;
  status: number;
  error?: string;
}

/**
 * Enforces Content-Type, Fetch Metadata, Origin/Referer, and double-submit CSRF token
 * checks on state-changing browser requests.
 */
export function verifyMutationSecurity(request: NextRequest): CsrfCheckResult {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return {
      ok: false,
      status: 415,
      error: "Content-Type must be application/json.",
    };
  }

  const fetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "same-site" && fetchSite !== "none") {
    return {
      ok: false,
      status: 403,
      error: "Cross-site requests are not permitted.",
    };
  }

  const allowedOrigins = getAllowedOrigins(request);
  const originHeader = request.headers.get("origin");
  if (originHeader) {
    if (!allowedOrigins.has(originHeader)) {
      return {
        ok: false,
        status: 403,
        error: "Origin mismatch.",
      };
    }
  } else {
    const refererHeader = request.headers.get("referer");
    if (refererHeader) {
      try {
        const refOrigin = new URL(refererHeader).origin;
        if (!allowedOrigins.has(refOrigin)) {
          return {
            ok: false,
            status: 403,
            error: "Referer origin mismatch.",
          };
        }
      } catch {
        return { ok: false, status: 403, error: "Invalid Referer header." };
      }
    }
  }

  const cookieToken = request.cookies.get(CSRF_COOKIE_NAME)?.value ?? "";
  const headerToken = request.headers.get(CSRF_HEADER_NAME) ?? "";
  if (!cookieToken || !headerToken || !timingSafeEqualStr(cookieToken, headerToken)) {
    return {
      ok: false,
      status: 403,
      error: "Missing or invalid CSRF token.",
    };
  }

  return { ok: true, status: 200 };
}

/**
 * Strips HTML angle brackets and control characters to prevent stored/reflected XSS
 * if order data is rendered in downstream emails, admin dashboards, or WebViews.
 */
export function sanitizeText(value: unknown, maxLength = 200): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidReference(reference: string): boolean {
  return /^[A-Za-z0-9_-]{6,80}$/.test(reference);
}

export function isSafeCheckoutRedirect(url: string): boolean {
  if (url.startsWith("/checkout/verify")) return true;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === "checkout.paystack.com" ||
        parsed.hostname.endsWith(".paystack.com"))
    );
  } catch {
    return false;
  }
}
