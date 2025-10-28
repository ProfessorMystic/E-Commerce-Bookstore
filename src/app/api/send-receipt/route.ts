// src/app/api/send-receipt/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email, name, items, total, tracking } = await req.json();

    // ✅ Basic validation
    if (!email || !name || !items || !total || !tracking) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // ✅ Configure transporter (Gmail example — use SMTP creds in production)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // in .env.local
        pass: process.env.EMAIL_PASS, // Gmail app password or SMTP password
      },
    });

    // ✅ Format items list
    const itemListText = items
      .map(
        (i: any) =>
          `- ${i.title} × ${i.quantity} = $${(i.price * i.quantity).toFixed(2)}`
      )
      .join("\n");

    const itemListHtml = items
      .map(
        (i: any) =>
          `<li>${i.title} × ${i.quantity} = $${(i.price * i.quantity).toFixed(
            2
          )}</li>`
      )
      .join("");

    // ✅ Plain text version (fallback)
    const plainMessage = `
Hi ${name},

🎉 Thank you for your order!

📚 Order details:
${itemListText}

💰 Total: $${total.toFixed(2)}

🚚 Tracking Number: ${tracking}

Track your order here:
${process.env.NEXT_PUBLIC_BASE_URL}/track/${tracking}

We’ll notify you when your books are shipped.
`;

    // ✅ HTML version (for modern email clients)
    const htmlMessage = `
      <h2>Thank you for your order, ${name}!</h2>
      <p>Here are your order details:</p>
      <ul>
        ${itemListHtml}
      </ul>
      <p><strong>Total:</strong> $${total.toFixed(2)}</p>
      <p><strong>Tracking Number:</strong> ${tracking}</p>
      <p>You can track your order anytime here:</p>
      <a href="${process.env.NEXT_PUBLIC_BASE_URL}/track/${tracking}">
        Track Your Order
      </a>
      <p>We’ll notify you when your books are shipped 🚚</p>
    `;

    // ✅ Send email
    await transporter.sendMail({
      from: `"E-Commerce Bookstore" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Your Order Confirmation (#${tracking})`,
      text: plainMessage,
      html: htmlMessage,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error("❌ Email send error:", err);
    return NextResponse.json(
      { error: "Failed to send receipt", details: err.message },
      { status: 500 }
    );
  }
}
