export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";

export async function GET() {
  try {
    const resources = await db.getResources();
    return NextResponse.json({ success: true, data: resources });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch resources" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const isAuth = await verifyAdminSession(request);
    if (!isAuth) return unauthorizedResponse();

    const body = await request.json();
    const { title, category, fileSize, desc } = body;

    if (!title || !category || !desc) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (title, category, desc)" },
        { status: 400 }
      );
    }

    const resource = await db.addResource({
      title,
      category,
      fileSize: fileSize || "1.0 MB",
      desc,
    });

    return NextResponse.json({ success: true, data: resource });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create resource" },
      { status: 500 }
    );
  }
}
