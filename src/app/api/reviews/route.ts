// src/app/api/reviews/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

// POST = add review
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { bookId, rating, comment } = await req.json();

    if (!bookId || !rating) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const userId = parseInt(session.user.id, 10);

    const review = await prisma.review.create({
      data: {
        userId,
        bookId: parseInt(bookId, 10),
        rating: parseInt(rating, 10),
        comment: comment || "",
      },
    });

    return NextResponse.json(review);
  } catch (e) {
    console.error("❌ Error creating review:", e);
    return NextResponse.json({ error: "Failed to add review" }, { status: 500 });
  }
}

// GET = reviews for a book
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const bookId = Number(searchParams.get("bookId"));

  if (!bookId) {
    return NextResponse.json({ error: "Missing bookId" }, { status: 400 });
  }

  try {
    const reviews = await prisma.review.findMany({
      where: { bookId },
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(reviews);
  } catch (e) {
    console.error("Error fetching reviews:", e);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

// PUT = update review
export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { reviewId, rating, comment } = await req.json();

    if (!reviewId || !rating) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const userId = parseInt(session.user.id, 10);

    // Check if review belongs to user
    const existingReview = await prisma.review.findUnique({
      where: { id: reviewId },
    });

    if (!existingReview || existingReview.userId !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const review = await prisma.review.update({
      where: { id: reviewId },
      data: {
        rating: parseInt(rating, 10),
        comment: comment || "",
      },
    });

    return NextResponse.json(review);
  } catch (e) {
    console.error("❌ Error updating review:", e);
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
  }
}

// DELETE = delete review
export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const reviewId = Number(searchParams.get("reviewId"));

    if (!reviewId) {
      return NextResponse.json({ error: "Missing reviewId" }, { status: 400 });
    }

    const userId = parseInt(session.user.id, 10);

    // Check if review belongs to user
    const existingReview = await prisma.review.findUnique({
      where: { id: reviewId },
    });

    if (!existingReview || existingReview.userId !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    await prisma.review.delete({
      where: { id: reviewId },
    });

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("❌ Error deleting review:", e);
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}