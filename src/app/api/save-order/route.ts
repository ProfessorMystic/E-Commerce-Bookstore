import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const { items, total, customer, tracking } = await req.json();

    if (!items || !total || !customer || !tracking) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const session = await getServerSession(authOptions);

    const order = await prisma.order.create({
      data: {
        tracking,
        items,
        total,
        name: customer.name,
        email: customer.email.toLowerCase(),
        address: customer.address,
        country: customer.country,
        postalCode: customer.postalCode,
        status: "Processing",
        userId: session?.user?.id ? parseInt(session.user.id, 10) : null,
      },
    });

    console.log("✅ Order created:", {
      tracking: order.tracking,
      userId: order.userId,
      email: order.email,
    });

    try {
      await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/send-receipt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: order.email,
          name: order.name,
          items,
          total,
          tracking: order.tracking,
        }),
      });
    } catch (emailErr) {
      console.error("❌ Failed to send receipt:", emailErr);
    }

    return NextResponse.json(order, { status: 201 });
  } catch (err: any) {
    console.error("❌ Save order error:", err);
    return NextResponse.json(
      { error: "Failed to save order" },
      { status: 500 }
    );
  }
}