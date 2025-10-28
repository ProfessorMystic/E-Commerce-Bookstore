// ==================== IMPORTS ====================
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// ==================== GET ANALYTICS (ADMIN ONLY) ====================
export async function GET() {
  // ✅ Check if user is admin
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    // Fetch all analytics data in parallel
    const [users, books, orders, reviews] = await Promise.all([
      prisma.user.count(),
      prisma.book.count(),
      prisma.order.findMany(),
      prisma.review.findMany(),
    ]);

    // Calculate total revenue
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

    // Calculate average rating
    const averageRating =
      reviews.length > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
        : 0;

    // Count orders by status
    const ordersByStatus = {
      Processing: orders.filter((o) => o.status === "Processing").length,
      Shipped: orders.filter((o) => o.status === "Shipped").length,
      Delivered: orders.filter((o) => o.status === "Delivered").length,
    };

    // Return analytics object
    const analytics = {
      totalUsers: users,
      totalBooks: books,
      totalOrders: orders.length,
      totalRevenue,
      totalReviews: reviews.length,
      averageRating,
      ordersByStatus,
    };

    return NextResponse.json(analytics);
  } catch (err) {
    console.error("Error fetching analytics:", err);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}