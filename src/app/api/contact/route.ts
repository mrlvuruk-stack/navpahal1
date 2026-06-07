export const runtime = 'edge';
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { validateTurnstileToken } from "@/lib/turnstile";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  // Admin-only: reading PII
  const isAuth = await verifyAdminSession(request);
  if (!isAuth) return unauthorizedResponse();

  try {
    const inquiries = await db.getInquiries();
    return NextResponse.json({ success: true, data: inquiries });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch contact inquiries" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, organization, message, inquiryType } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Server-side length limits
    if (name.length > 200 || email.length > 300 || message.length > 5000) {
      return NextResponse.json(
        { success: false, error: "Input too long" },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    const inquiry = await db.addInquiry({
      name,
      email,
      phone: phone || "",
      organization: organization || "Individual",
      inquiryType: inquiryType || "General",
      message,
    });

    return NextResponse.json({ success: true, data: inquiry });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}
