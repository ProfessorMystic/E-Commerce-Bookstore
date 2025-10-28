// src/app/api/orders/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// POST = create new order
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const body = await req.json();
  const { items, total, name, email, address, country, postalCode } = body;

  try {
    const order = await prisma.order.create({
      data: {
        tracking: `TRK-${Date.now()}`,   // generate unique tracking number
        items,
        total,
        status: "Processing",
        name,
        email,
        address,
        country,
        postalCode,
        userId: session?.user?.id ? Number(session.user.id) : null, // ✅ logged-in users get linked
      },
    });

    return NextResponse.json(order);
  } catch (err) {
    console.error("Error creating order:", err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
