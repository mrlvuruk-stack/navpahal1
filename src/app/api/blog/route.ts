export const runtime = 'edge';
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAdminSession, unauthorizedResponse } from "@/lib/auth";

export async function GET() {
  try {
    const posts = await db.getBlogPosts();
    return NextResponse.json({ success: true, data: posts });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch blog posts" },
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
    const { title, slug, category, excerpt, content, featuredImage, status, authorId } = body;
    if (!title || !slug || !content) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: title, slug, and content are required" },
        { status: 400 }
      );
    }

    const post = await db.addBlogPost({
      title,
      slug,
      category: category || "Editorials",
      excerpt: excerpt || "",
      content,
      featuredImage: featuredImage || "/images/logo.png",
      status: status || "Draft",
      authorId: authorId || "usr-admin",
    });

    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create blog post" },
      { status: 500 }
    );
  }
}
