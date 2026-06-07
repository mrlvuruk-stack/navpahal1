export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";

export async function GET() {
  try {
    const stats = await db.getStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch statistics" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const isAuth = await verifyAdminSession(request);
    if (!isAuth) return unauthorizedResponse();

    const body = await request.json();
    const { stats } = body; // Array of { id, value }
    if (!Array.isArray(stats)) {
      return NextResponse.json(
        { success: false, error: "Invalid stats format. Expected an array." },
        { status: 400 }
      );
    }

    await db.updateStats(stats);
    return NextResponse.json({ success: true, message: "Statistics updated successfully" });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update statistics" },
      { status: 500 }
    );
  }
}
