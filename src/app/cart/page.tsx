// src/app/cart/page.tsx
"use client";

import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const router = useRouter();

  // Empty cart UI
  if (items.length === 0) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md p-10 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[var(--foreground)] mb-6">
            Your Cart 🛒
          </h1>

          <p className="text-lg text-gray-700 mb-8">
            Your cart is empty. Browse our collection and add your favorite books!
          </p>

          <a
            href="/books"
            className="px-6 py-3 bg-white text-[var(--foreground)] font-semibold
                       rounded-lg shadow-md hover:bg-gray-100 transition inline-block"
          >
            Browse Books
          </a>
        </div>
      </section>
    );
  }

  // Filled cart UI
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      {/* Title */}
      <div className="bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md px-6 py-3 text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-serif font-bold text-[var(--foreground)]">
          Your Cart
        </h1>
      </div>

      {/* Cart Items */}
      <div className="space-y-6">
        {items.map((item) => (
          <CartItem key={item.id} {...item} />
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-12 bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md p-8 text-center">
        <p className="text-lg font-medium mb-6">
          Total ({totalItems} {totalItems === 1 ? "item" : "items"}):{" "}
          <span className="font-bold">${totalPrice.toFixed(2)}</span>
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={clearCart}
            className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg
                       shadow hover:bg-red-600 transition"
          >
            Clear Cart
          </button>

          {/* ✅ Use Next.js router navigation instead of hard redirect */}
          <button
            onClick={() => router.push("/checkout")}
            className="px-6 py-3 bg-green-700 text-white font-semibold rounded-lg
                       shadow hover:bg-green-800 transition"
          >
            Checkout
          </button>
        </div>
      </div>
    </section>
  );
}
