// src/app/books/page.tsx

"use client";

import Image from "next/image";
import Link from "next/link";
import { getBooks, Book } from "@/data/books";
import SectionTitle from "@/components/SectionTitle";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useSession } from "next-auth/react";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const { addToCart } = useCart();
  const { data: session } = useSession();

  useEffect(() => {
    const fetchBooks = async () => {
      const data = await getBooks();
      setBooks(data);
    };
    fetchBooks();

    if (session) {
      const fetchWishlist = async () => {
        const res = await fetch("/api/wishlist");
        if (res.ok) {
          const data = await res.json();
          setWishlist(data.map((item: { bookId: number }) => item.bookId));
        }
      };
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [session]);

  const toggleWishlist = async (bookId: number, title: string) => {
    if (!session) {
      toast.error("Please log in or sign up to use your wishlist.");
      return;
    }

    if (wishlist.includes(bookId)) {
      const res = await fetch(`/api/wishlist?bookId=${bookId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setWishlist((prev) => prev.filter((id) => id !== bookId));
        toast.error(`Removed "${title}" from wishlist`);
      }
    } else {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId }),
      });
      if (res.ok) {
        setWishlist((prev) => [...prev, bookId]);
        toast.success(`Added "${title}" to wishlist`);
      } else {
        console.error("Failed to add to wishlist");
        toast.error("Failed to add to wishlist");
      }
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <SectionTitle>📚 Our Collection</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {books.map((book) => (
          <article
            key={book.id}
            className="bg-[var(--card-bg)] border border-amber-200
                       rounded-lg shadow-md hover:shadow-xl transition
                       overflow-hidden flex flex-col"
          >
            <Link
              href={`/books/${book.id}`}
              className="relative aspect-[2/3] w-full bg-white"
            >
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
            </Link>

            <div className="p-4 flex flex-col flex-grow">
              <Link
                href={`/books/${book.id}`}
                className="text-lg font-serif font-semibold text-[var(--foreground)] hover:text-green-800 transition cursor-pointer"
              >
                {book.title}
              </Link>
              <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
              <p className="font-bold text-[var(--foreground)] mb-4">
                ${book.price.toFixed(2)}
              </p>

              <button
                type="button"
                onClick={() =>
                  addToCart({
                    id: book.id,
                    title: book.title,
                    price: book.price,
                    image: book.cover,
                  })
                }
                className="mt-auto bg-green-700 !text-white font-semibold
                           py-2 px-4 rounded-lg shadow-md
                           hover:bg-green-800 hover:scale-105
                           transition transform cursor-pointer"
              >
                Add to Cart
              </button>

              <div className="flex gap-2 mt-3">
                {session ? (
                  <Link
                    href={`/books/${book.id}/review`}
                    className="flex-1 bg-amber-500 !text-white font-semibold
                               py-2 px-4 rounded-lg shadow-md
                               hover:bg-amber-600 hover:scale-105
                               transition transform text-center cursor-pointer"
                  >
                    ⭐ Review
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      toast.error("Please log in or sign up to leave a review.")
                    }
                    className="flex-1 bg-amber-400 !text-white font-semibold
                               py-2 px-4 rounded-lg shadow-md
                               hover:bg-amber-500 hover:scale-105
                               transition transform cursor-pointer"
                  >
                    ⭐ Review
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleWishlist(book.id, book.title)}
                  className={`flex-1 py-2 px-4 rounded-lg shadow-md font-semibold transition transform cursor-pointer
                    ${
                      wishlist.includes(book.id)
                        ? "bg-pink-700 text-white hover:bg-pink-800"
                        : "bg-pink-500 text-white hover:bg-pink-600"
                    }`}
                >
                  {wishlist.includes(book.id) ? "✔ Added" : "❤️ Wishlist"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}