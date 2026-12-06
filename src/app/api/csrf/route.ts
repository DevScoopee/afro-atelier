import { NextRequest, NextResponse } from "next/server";
import { CSRF_COOKIE_NAME, generateCsrfToken } from "@/lib/security";

export async function GET(request: NextRequest) {
  const existing = request.cookies.get(CSRF_COOKIE_NAME)?.value;
  const token = existing && /^[a-f0-9]{64}$/.test(existing)
    ? existing
    : generateCsrfToken();

  const response = NextResponse.json(
    { csrfToken: token },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );

  response.cookies.set({
    name: CSRF_COOKIE_NAME,
    value: token,
    httpOnly: false, // double-submit cookie pattern read by same-origin client JS
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: 60 * 60 * 4,
  });

  return response;
}
