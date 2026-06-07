export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { validateTurnstileToken } from "@/lib/turnstile";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const isAuth = await verifyAdminSession(request);
    if (!isAuth) return unauthorizedResponse();

    const registrations = await db.getRegistrations();
    return NextResponse.json({ success: true, data: registrations });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch event registrations" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Simple validation
    const { eventId, eventTitle, fullName, email, phone, organization, turnstileToken } = body;
    if (!eventId || !eventTitle || !fullName || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Turnstile Captcha verification
    if (turnstileToken) {
      const isValid = await validateTurnstileToken(turnstileToken);
      if (!isValid) {
        return NextResponse.json(
          { success: false, error: "Turnstile captcha verification failed." },
          { status: 400 }
        );
      }
    }

    const reg = await db.registerForEvent({
      eventId,
      eventTitle,
      fullName,
      email,
      phone,
      organization: organization || "Self",
    });

    return NextResponse.json({ success: true, data: reg });
  } catch (error: any) {
    if (error.message === "DuplicateRegistration") {
      return NextResponse.json(
        { success: false, error: "You are already registered for this event." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Failed to register for event" },
      { status: 500 }
    );
  }
}
