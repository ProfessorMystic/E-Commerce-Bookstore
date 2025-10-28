// src/app/order/[tracking]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { XCircle } from "lucide-react";
import Link from "next/link";

interface Order {
  tracking: string;
  status: string;
  items: any;
  total: number;
  name: string;
  email: string;
  address: string;
  country: string;
  postalCode: string;
}

export default function OrderTrackingPage() {
  const { tracking } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`/api/get-order/${tracking}`);
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        } else {
          setOrder(null);
        }
      } catch (err) {
        console.error(err);
        setOrder(null);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [tracking]);

  if (loading) {
    return <p className="text-center py-20">Loading...</p>;
  }

  if (!order) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="bg-white border border-red-200 rounded-2xl shadow-lg max-w-lg w-full p-10 text-center">
          <div className="flex justify-center mb-6">
            <XCircle className="w-16 h-16 text-red-500" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-red-600 mb-4">
            Order Not Found
          </h1>
          <p className="text-gray-700 mb-6">
            We couldn’t find an order with that tracking number.
          </p>
          <Link
            href="/books"
            className="px-6 py-2 bg-green-700 !text-white rounded-lg shadow hover:bg-green-800 transition"
          >
            Browse Books
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <div className="bg-white border border-amber-200 rounded-2xl shadow-lg p-10">
        <h1 className="text-3xl font-serif font-bold text-[var(--foreground)] mb-6">
          Order Tracking
        </h1>

        <p className="mb-4">
          <strong>Tracking Number:</strong> {order.tracking}
        </p>
        <p className="mb-4">
          <strong>Status:</strong>{" "}
          <span className="text-green-600">{order.status}</span>
        </p>

        <h2 className="text-xl font-bold mb-3">Order Items</h2>
        <ul className="divide-y divide-gray-200 mb-6">
          {Array.isArray(order.items) &&
            order.items.map((item: any, i: number) => (
              <li key={i} className="flex justify-between py-3">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
        </ul>

        <h2 className="text-xl font-bold mb-3">Shipping Info</h2>
        <p>{order.name}</p>
        <p>{order.email}</p>
        <p>
          {order.address}, {order.postalCode}, {order.country}
        </p>

        <p className="mt-6 text-lg font-bold text-green-700">
          Total: ${order.total.toFixed(2)}
        </p>
      </div>
    </section>
  );
}
