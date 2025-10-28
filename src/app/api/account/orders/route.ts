import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const sessionEmail = session.user.email.toLowerCase();

    // Fetch ALL orders and filter in JavaScript for SQLite compatibility
    const allOrders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
    });

    // Filter by email (case-insensitive) in JavaScript
    const orders = allOrders.filter(
      (order) => order.email.toLowerCase() === sessionEmail
    );

    console.log("✅ Found", orders.length, "orders for", sessionEmail);

    return NextResponse.json(orders, { status: 200 });
  } catch (err) {
    console.error("❌ Error fetching orders:", err);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}