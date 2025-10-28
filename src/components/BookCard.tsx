"use client"; // required because we use hooks and interactivity

// -----------------------------
// COMPONENT: BookCard
// -----------------------------
// - Displays a single book card (cover, title, author, price).
// - Handles "Add to Cart" button → pushes book into CartContext.
// - Uses Next.js <Image> for optimized cover rendering.
// - This is a CLIENT component because it uses hooks (CartContext).
// -----------------------------

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Book } from "@/data/books"; // The Book type comes from your mock data

export default function BookCard({ book }: { book: Book }) {
  // Get addToCart function from global cart state
  const { addToCart } = useCart();

  return (
    <article className="bg-[var(--card-bg)] border border-amber-200 rounded-lg shadow-md hover:shadow-xl transition overflow-hidden flex flex-col">
      {/* ---------------- COVER ---------------- */}
      {/* Fixed 2:3 aspect ratio keeps all covers uniform */}
      <div className="relative aspect-[2/3] w-full bg-white">
        <Image
          src={book.cover}
          alt={book.title}
          fill
          className="object-contain p-2 rounded"
          sizes="(max-width: 640px) 100vw,
                 (max-width: 1024px) 50vw,
                 (max-width: 1280px) 33vw,
                 25vw"
        />
      </div>

      {/* ---------------- INFO ---------------- */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Title */}
        <h2 className="text-lg font-serif font-semibold text-[var(--foreground)]">
          {book.title}
        </h2>

        {/* Author */}
        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>

        {/* Price */}
        <p className="font-bold text-[var(--foreground)] mb-4">
          ${Number(book.price).toFixed(2)}
        </p>

        {/* ---------------- BUTTON ---------------- */}
        {/* Add this book to cart with all required properties */}
        <button
          type="button"
          onClick={() =>
            addToCart({
              id: book.id,
              title: book.title,
              price: Number(book.price), // ✅ ensure number
              image: book.cover, // ✅ include image for cart preview
            })
          }
          className="mt-auto bg-[var(--foreground)] text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
