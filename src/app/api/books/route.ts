// src/app/api/books/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth"; // for auth
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; // adjust path if needed

/**
 * GET /api/books
 * Public endpoint → returns all books
 */
export async function GET() {
  try {
    const books = await prisma.book.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(books, { status: 200 });
  } catch (error) {
    console.error("GET /api/books error:", error);
    return NextResponse.json(
      { error: "Failed to fetch books" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/books
 * Admin-only → create a new book
 */
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    // ✅ Must be logged in AND an admin
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { title, author, price, stock, genre, description, coverUrl } = body;

    const book = await prisma.book.create({
      data: { title, author, price, stock, genre, description, coverUrl },
    });

    return NextResponse.json(book, { status: 201 });
  } catch (error) {
    console.error("POST /api/books error:", error);
    return NextResponse.json(
      { error: "Failed to create book" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/books
 * Admin-only → update an existing book
 */
export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { id, ...updateData } = body;

    const book = await prisma.book.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(book, { status: 200 });
  } catch (error) {
    console.error("PUT /api/books error:", error);
    return NextResponse.json(
      { error: "Failed to update book" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/books
 * Admin-only → delete a book
 */
export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    const { id } = await req.json();

    await prisma.book.delete({ where: { id } });

    return NextResponse.json({ message: "Book deleted" }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/books error:", error);
    return NextResponse.json(
      { error: "Failed to delete book" },
      { status: 500 }
    );
  }
}
