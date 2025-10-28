// ==================== IMPORTS ====================
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// ==================== UPDATE ORDER STATUS (ADMIN ONLY) ====================
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  // ✅ Check if user is admin
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const orderId = parseInt(params.id, 10);
    const { status } = await req.json();

    // Validation
    const validStatuses = ["Processing", "Shipped", "Delivered"];
    if (!status || !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: "Invalid status. Must be Processing, Shipped, or Delivered" },
        { status: 400 }
      );
    }

    // Update order status
    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json(order);
  } catch (err) {
    console.error("Error updating order:", err);
    return NextResponse.json(
      { error: "Failed to update order" },
      { status: 500 }
    );
  }
}