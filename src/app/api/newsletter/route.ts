export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { validateTurnstileToken } from "@/lib/turnstile";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, turnstileToken } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, error: "Email address is required." },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim();

    // Length limit
    if (trimmedEmail.length > 254) {
      return NextResponse.json(
        { success: false, error: "Email address is too long." },
        { status: 400 }
      );
    }

    // Format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Turnstile Captcha verification (if provided)
    if (turnstileToken) {
      const isValid = await validateTurnstileToken(turnstileToken);
      if (!isValid) {
        return NextResponse.json(
          { success: false, error: "Turnstile captcha verification failed." },
          { status: 400 }
        );
      }
    }

    await db.addNewsletterSubscriber(trimmedEmail);

    return NextResponse.json({
      success: true,
      message: "Successfully subscribed to the NavPahal newsletter!",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to subscribe to newsletter. Please try again." },
      { status: 500 }
    );
  }
}
