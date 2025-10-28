// src/app/api/wishlist/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

// POST = add book to wishlist
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  console.log("📝 Wishlist POST - Session:", session); // Debug

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { bookId } = await req.json();

  console.log("📝 Adding to wishlist - bookId:", bookId); // Debug

  if (!bookId) {
    return NextResponse.json({ error: "Missing bookId" }, { status: 400 });
  }

  const userId = parseInt(session.user.id, 10);

  try {
    const item = await prisma.wishlist.upsert({
      where: { userId_bookId: { userId, bookId: parseInt(bookId, 10) } },
      update: {},
      create: { userId, bookId: parseInt(bookId, 10) },
    });

    console.log("✅ Wishlist item created:", item); // Debug

    return NextResponse.json(item);
  } catch (e) {
    console.error("❌ Wishlist error:", e);
    return NextResponse.json({ error: "Failed to add wishlist item" }, { status: 500 });
  }
}

// DELETE = remove from wishlist
export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const bookId = searchParams.get("bookId");

  if (!bookId) {
    return NextResponse.json({ error: "Missing bookId" }, { status: 400 });
  }

  const userId = parseInt(session.user.id, 10);

  try {
    await prisma.wishlist.deleteMany({
      where: {
        userId,
        bookId: parseInt(bookId, 10)
      },
    });

    console.log("✅ Removed from wishlist"); // Debug

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("❌ Remove wishlist error:", e);
    return NextResponse.json({ error: "Failed to remove wishlist item" }, { status: 500 });
  }
}

// GET = list wishlist
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = parseInt(session.user.id, 10);

  try {
    const items = await prisma.wishlist.findMany({
      where: { userId },
      include: { book: true },
    });

    console.log("📋 Fetched wishlist:", items.length, "items"); // Debug

    return NextResponse.json(items);
  } catch (e) {
    console.error("❌ Get wishlist error:", e);
    return NextResponse.json({ error: "Failed to fetch wishlist" }, { status: 500 });
  }
}