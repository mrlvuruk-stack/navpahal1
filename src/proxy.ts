import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Must match SESSION_COOKIE in src/lib/auth.ts
const SESSION_COOKIE = "navpahal_session";

/**
 * NavPahal – Next.js 16 Proxy (previously called middleware)
 * Runs on every request BEFORE the page/API handler.
 * Responsibilities:
 *   1. Redirect unauthenticated users away from /admin/* pages
 *   2. Block unauthenticated access to admin-only API routes
 *   3. Add security headers to every response
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasSession = !!request.cookies.get(SESSION_COOKIE)?.value;

  // ── Admin PAGE protection ──────────────────────────────────────────────────
  // Allow /admin/login through; redirect everything else under /admin pages
  // to login if no valid session cookie exists.
  const isAdminPage =
    pathname.startsWith("/admin") && !pathname.startsWith("/admin/login");

  if (isAdminPage && !hasSession) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // ── Admin API protection ───────────────────────────────────────────────────
  // The /api/admin/* routes already validate the session server-side in the
  // route handlers. We do NOT redirect API calls (they should get a 401 JSON).
  // Nothing to do here for API routes — handlers are authoritative.

  // ── Security headers ────────────────────────────────────────────────────────
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  return response;
}

export const config = {
  // Run on all routes EXCEPT static assets and _next internals
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|otf|eot)).*)",
  ],
};
