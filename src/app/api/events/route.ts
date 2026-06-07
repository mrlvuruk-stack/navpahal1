export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";

export async function GET() {
  try {
    const events = await db.getEvents();
    return NextResponse.json({ success: true, data: events });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const isAuth = await verifyAdminSession(request);
    if (!isAuth) return unauthorizedResponse();

    const body = await request.json();
    
    // Simple validation
    const { title, slug, description, eventType, eventDate, startTime, endTime, venue, city, organizer, bannerImage, maxParticipants } = body;
    if (!title || !slug || !description || !eventType || !eventDate || !startTime || !endTime || !venue || !city || !organizer) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const event = await db.addEvent({
      title,
      slug,
      description,
      eventType,
      eventDate,
      startTime,
      endTime,
      venue,
      city,
      organizer,
      bannerImage: bannerImage || "/images/logo.png",
      maxParticipants: Number(maxParticipants || 100),
    });

    return NextResponse.json({ success: true, data: event });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create event" },
      { status: 500 }
    );
  }
}
