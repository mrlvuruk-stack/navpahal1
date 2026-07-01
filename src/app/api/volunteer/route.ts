import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { validateTurnstileToken } from "@/lib/turnstile";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  // Admin-only: requires session cookie
  const isAuth = await verifyAdminSession(request);
  if (!isAuth) return unauthorizedResponse();

  try {
    const apps = await db.getApplications();
    return NextResponse.json({ success: true, data: apps });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch volunteer applications" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Simple validation
    const {
      fullName,
      email,
      phone,
      city,
      age,
      occupation,
      skills,
      motivation,
      availability,
      turnstileToken,
    } = body;
    if (
      !fullName ||
      !email ||
      !phone ||
      !city ||
      !age ||
      !occupation ||
      !motivation
    ) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Server-side length validation
    if (
      fullName.length > 200 ||
      email.length > 300 ||
      motivation.length > 5000
    ) {
      return NextResponse.json(
        { success: false, error: "Input too long" },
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

    const app = await db.addApplication({
      fullName,
      email,
      phone,
      city,
      age: Number(age),
      occupation,
      skills: skills || "",
      motivation,
      availability: availability || "Weekends",
    });

    return NextResponse.json({ success: true, data: app });
  } catch (error: any) {
    console.error("POST /api/volunteer error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit application" },
      { status: 500 }
    );
  }
}
