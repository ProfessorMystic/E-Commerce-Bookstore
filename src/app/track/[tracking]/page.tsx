// src/app/track/[tracking]/page.tsx
import { prisma } from "@/lib/prisma";

interface Props {
  params: { tracking: string };
}

export default async function TrackOrderPage({ params }: Props) {
  const order = await prisma.order.findUnique({
    where: { tracking: params.tracking },
  });

  if (!order) {
    return <div className="p-6 text-red-600">No order found with that tracking number.</div>;
  }

  return (
    <main className="max-w-2xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4 text-green-800">Order Tracking</h1>
      <p><strong>Tracking #:</strong> {order.tracking}</p>
      <p><strong>Status:</strong> {order.status}</p>
      <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
      <p><strong>Name:</strong> {order.name}</p>
      <p><strong>Email:</strong> {order.email}</p>
      <p><strong>Address:</strong> {order.address}, {order.country}, {order.postalCode}</p>
    </main>
  );
}
