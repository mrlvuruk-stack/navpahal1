/**
 * Server-side admin authentication using HMAC-signed session tokens.
 * Works in both Node.js (local dev) and Cloudflare Workers (uses Web Crypto API).
 *
 * Session tokens are self-contained HMAC-SHA256 signed strings — no DB needed.
 * Format: `navpahal_admin:{timestamp}.{hex_signature}`
 */

import { NextRequest, NextResponse } from "next/server";

export const SESSION_COOKIE = "navpahal_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 8; // 8 hours

function getAdminPasscode(): string {
  // In production, ADMIN_PASSCODE is set in Cloudflare Pages env vars.
  // Never hardcode this in client-side code.
  return process.env.ADMIN_PASSCODE ?? "navpahal2026";
}

function bufferToHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function computeHmac(secret: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message)
  );
  return bufferToHex(signature);
}

/** Create a new signed session token. */
export async function createSession(): Promise<string> {
  const passcode = getAdminPasscode();
  const ts = Math.floor(Date.now() / 1000);
  const payload = `navpahal_admin:${ts}`;
  const sig = await computeHmac(passcode, payload);
  return `${payload}.${sig}`;
}

/** Verify a session token is valid and not expired. */
export async function verifySession(token: string): Promise<boolean> {
  try {
    const lastDot = token.lastIndexOf(".");
    if (lastDot === -1) return false;

    const payload = token.substring(0, lastDot);
    const providedSig = token.substring(lastDot + 1);

    // Validate payload format
    const parts = payload.split(":");
    if (parts.length !== 2 || parts[0] !== "navpahal_admin") return false;

    const ts = parseInt(parts[1], 10);
    if (isNaN(ts)) return false;

    // Check expiry
    const now = Math.floor(Date.now() / 1000);
    if (now - ts > SESSION_DURATION_SECONDS) return false;

    // Verify signature
    const passcode = getAdminPasscode();
    const expectedSig = await computeHmac(passcode, payload);

    // Constant-time comparison to prevent timing attacks
    if (expectedSig.length !== providedSig.length) return false;
    let diff = 0;
    for (let i = 0; i < expectedSig.length; i++) {
      diff |= expectedSig.charCodeAt(i) ^ providedSig.charCodeAt(i);
    }
    return diff === 0;
  } catch {
    return false;
  }
}

/** Extract and verify admin session from the incoming request cookie. */
export async function verifyAdminSession(
  request: NextRequest
): Promise<boolean> {
  const cookie = request.cookies.get(SESSION_COOKIE);
  if (!cookie?.value) return false;
  return verifySession(cookie.value);
}

/** Build a response that sets the session cookie. */
export function withSessionCookie(
  response: NextResponse,
  token: string
): NextResponse {
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: SESSION_DURATION_SECONDS,
    path: "/",
  });
  return response;
}

/** Build a response that clears the session cookie. */
export function clearSessionCookie(response: NextResponse): NextResponse {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 0,
    path: "/",
  });
  return response;
}

/** Standard 401 Unauthorized response for protected routes. */
export function unauthorizedResponse(): NextResponse {
  return NextResponse.json(
    { success: false, error: "Unauthorized" },
    { status: 401 }
  );
}
