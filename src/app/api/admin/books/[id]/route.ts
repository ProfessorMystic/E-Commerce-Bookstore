// ==================== IMPORTS ====================
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// ==================== GET SINGLE BOOK (ADMIN ONLY) ====================
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const bookId = parseInt(params.id, 10);

    const book = await prisma.book.findUnique({
      where: { id: bookId },
    });

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json(book);
  } catch (err) {
    console.error("Error fetching book:", err);
    return NextResponse.json(
      { error: "Failed to fetch book" },
      { status: 500 }
    );
  }
}

// ==================== UPDATE BOOK (ADMIN ONLY) ====================
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const bookId = parseInt(params.id, 10);
    const { title, author, price, stock, genre, description, coverUrl } =
      await req.json();

    // Validation
    if (!title || !author || price === undefined) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Update book
    const book = await prisma.book.update({
      where: { id: bookId },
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

    return NextResponse.json(book);
  } catch (err) {
    console.error("Error updating book:", err);
    return NextResponse.json(
      { error: "Failed to update book" },
      { status: 500 }
    );
  }
}