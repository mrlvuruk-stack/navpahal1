export const runtime = 'edge';
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";
import type { NextRequest } from "next/server";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // Admin-only
  const isAuth = await verifyAdminSession(request);
  if (!isAuth) return unauthorizedResponse();

  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (status !== "Approved" && status !== "Rejected") {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid status value. Must be 'Approved' or 'Rejected'.",
        },
        { status: 400 }
      );
    }

    const success = await db.updateApplicationStatus(id, status);
    if (!success) {
      return NextResponse.json(
        { success: false, error: "Application not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Application ${status.toLowerCase()} successfully`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update application status" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // Admin-only
  const isAuth = await verifyAdminSession(request);
  if (!isAuth) return unauthorizedResponse();

  try {
    const { id } = await params;
    const success = await db.deleteApplication(id);
    if (!success) {
      return NextResponse.json(
        { success: false, error: "Application not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to delete application" },
      { status: 500 }
    );
  }
}
