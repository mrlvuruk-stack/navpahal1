export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import {
  createSession,
  verifyAdminSession,
  withSessionCookie,
  clearSessionCookie,
  unauthorizedResponse,
} from "@/lib/auth";

/**
 * POST /api/admin/auth
 * Login: verify passcode against environment variable, issue session cookie.
 * The passcode is NEVER exposed to the client — comparison is server-only.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { passcode } = body;

    if (!passcode || typeof passcode !== "string") {
      return NextResponse.json(
        { success: false, error: "Passcode required" },
        { status: 400 }
      );
    }

    const adminPasscode = process.env.ADMIN_PASSCODE ?? "navpahal2026";

    // Constant-time comparison (prevents timing attacks)
    let mismatch = passcode.length !== adminPasscode.length ? 1 : 0;
    const len = Math.min(passcode.length, adminPasscode.length);
    for (let i = 0; i < len; i++) {
      mismatch |= passcode.charCodeAt(i) ^ adminPasscode.charCodeAt(i);
    }

    if (mismatch !== 0) {
      // Artificial delay to slow brute-force attempts
      await new Promise((r) => setTimeout(r, 400));
      return NextResponse.json(
        { success: false, error: "Invalid passcode" },
        { status: 401 }
      );
    }

    const token = await createSession();
    const res = NextResponse.json({ success: true, message: "Authenticated" });
    return withSessionCookie(res, token);
  } catch {
    return NextResponse.json(
      { success: false, error: "Authentication failed" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/admin/auth
 * Check if the current session cookie is valid. Used by dashboard on load.
 */
export async function GET(request: NextRequest) {
  const isAuth = await verifyAdminSession(request);
  if (!isAuth) return unauthorizedResponse();
  return NextResponse.json({ success: true, authenticated: true });
}

/**
 * DELETE /api/admin/auth
 * Logout: clear the session cookie.
 */
export async function DELETE() {
  const res = NextResponse.json({ success: true, message: "Logged out" });
  return clearSessionCookie(res);
}
