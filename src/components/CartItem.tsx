// src/components/CartItem.tsx
"use client";

import { useCart } from "@/context/CartContext";

interface CartItemProps {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

export default function CartItem({
  id,
  title,
  price,
  quantity,
  image,
}: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md p-4 flex items-center gap-6 hover:shadow-lg transition">
      {/* ---------------- Cover image ---------------- */}
      {image && (
        <img
          src={image}
          alt={title}
          className="w-20 h-28 object-contain rounded bg-white border"
        />
      )}

      {/* ---------------- Title & Price ---------------- */}
      <div className="flex-1">
        <h3 className="font-serif font-semibold text-lg text-[var(--foreground)]">
          {title}
        </h3>
        <p className="text-sm text-gray-600 font-medium">${price.toFixed(2)}</p>
      </div>

      {/* ---------------- Quantity controls ---------------- */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(id, quantity - 1)}
          className="px-3 py-1 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition disabled:opacity-50"
          disabled={quantity <= 1}
        >
          -
        </button>
        <span className="font-medium text-[var(--foreground)]">{quantity}</span>
        <button
          onClick={() => updateQuantity(id, quantity + 1)}
          className="px-3 py-1 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition"
        >
          +
        </button>
      </div>

      {/* ---------------- Remove button ---------------- */}
      <button
        onClick={() => removeFromCart(id)}
        className="ml-4 px-3 py-1 bg-red-500 text-white text-sm rounded-md shadow hover:bg-red-600 transition"
      >
        Remove
      </button>
    </div>
  );
}
