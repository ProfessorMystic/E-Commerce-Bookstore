// ==================== IMPORTS ====================
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// ==================== GET ALL BOOKS (ADMIN ONLY) ====================
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const books = await prisma.book.findMany({
      orderBy: { id: "asc" },
    });

    return NextResponse.json(books);
  } catch (err) {
    console.error("Error fetching books:", err);
    return NextResponse.json(
      { error: "Failed to fetch books" },
      { status: 500 }
    );
  }
}

// ==================== CREATE BOOK (ADMIN ONLY) ====================
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const { title, author, price, stock, genre, description, coverUrl } =
      await req.json();

    // Validation
    if (!title || !author || price === undefined) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create book
    const book = await prisma.book.create({
      data: {
        title,
        author,
        price: parseFloat(price),
        stock: parseInt(stock) || 0,
        genre: genre || null,
        description: description || null,
        coverUrl: coverUrl || null,
      },
    });

    return NextResponse.json(book, { status: 201 });
  } catch (err) {
    console.error("Error creating book:", err);
    return NextResponse.json(
      { error: "Failed to create book" },
      { status: 500 }
    );
  }
}

// ==================== DELETE BOOK (ADMIN ONLY) ====================
export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const bookId = searchParams.get("id");

    if (!bookId) {
      return NextResponse.json({ error: "Missing book ID" }, { status: 400 });
    }

    await prisma.book.delete({
      where: { id: parseInt(bookId, 10) },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting book:", err);
    return NextResponse.json(
      { error: "Failed to delete book" },
      { status: 500 }
    );
  }
}