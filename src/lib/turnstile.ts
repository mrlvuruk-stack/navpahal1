/**
 * Validates a Cloudflare Turnstile token against the Cloudflare siteverify endpoint.
 * Bypasses verification if TURNSTILE_SECRET_KEY is not defined (for local dev environments).
 */
export async function validateTurnstileToken(token: string): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!secretKey) {
    // For local development or quick runs, bypass Turnstile if not configured
    return true;
  }
  
  if (!token) {
    return false;
  }
  
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: secretKey,
        response: token,
      }).toString(),
    });
    
    const data: any = await res.json();
    return !!data.success;
  } catch (e) {
    console.error("Turnstile token verification failed:", e);
    return false;
  }
}
