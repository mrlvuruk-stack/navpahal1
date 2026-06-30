export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";

export async function GET() {
  try {
    const items = await db.getGalleryItems();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error("GET gallery error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch gallery items" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const isAuth = await verifyAdminSession(request);
    if (!isAuth) return unauthorizedResponse();

    const body = await request.json();
    const { title, category, desc, image } = body;
    
    if (!title || !category || !image) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: title, category, and image are required" },
        { status: 400 }
      );
    }

    const newItem = await db.addGalleryItem({
      title,
      category,
      desc: desc || "",
      image,
    });

    return NextResponse.json({ success: true, data: newItem });
  } catch (error) {
    console.error("POST gallery error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create gallery item" },
      { status: 500 }
    );
  }
}
