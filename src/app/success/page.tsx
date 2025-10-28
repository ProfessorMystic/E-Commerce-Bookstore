"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const tracking = searchParams.get("tracking"); // ✅ read tracking number

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-[url('/pattern.svg')] bg-repeat px-6">
      <div className="relative z-10 max-w-2xl w-full text-center bg-white border border-amber-200 shadow-2xl rounded-2xl p-10">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-green-700 mb-4">
          🎉 Payment Successful!
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Thank you for your order. <br />
          Your payment has been processed successfully, and your books will be
          on their way soon!
        </p>

        {/* ✅ Tracking number */}
        {tracking && (
          <p className="text-md font-mono text-gray-800 bg-gray-100 border border-gray-300 rounded-lg p-3 mb-8">
            📦 Tracking Number: <span className="font-bold">{tracking}</span>
          </p>
        )}

        {/* Button */}
        <Link
          href="/books"
          className="px-8 py-3 bg-green-700 !text-white font-semibold rounded-lg shadow hover:bg-green-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
