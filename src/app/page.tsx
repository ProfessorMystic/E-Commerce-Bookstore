// src/app/page.tsx

// ---------------- HOME PAGE ----------------
// Landing page of the bookstore
// - Hero card has amber border
// - Clean heading without border
// - Subtitle split into two lines

import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";

export default function Page() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ color: "var(--foreground)" }}
    >
      {/* ---------------- HERO SECTION ---------------- */}
      <section className="flex-1 flex items-center justify-center px-6 pt-12 pb-8">
        <div
          className="w-full max-w-5xl bg-[var(--card-bg)] rounded-xl shadow-lg p-12 text-center border border-amber-200"
        >
          {/* ✅ Title (no border) */}
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[var(--foreground)] mb-6">
            Welcome to the Bookstore 📚
          </h1>

          {/* ✅ Subtitle with controlled line breaks */}
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 font-sans text-black leading-relaxed whitespace-pre-line">
            Discover, explore, and buy your favorite books online.{"\n"}
            From timeless classics to modern bestsellers — your next great read is just a click away.
          </p>

          {/* CTA buttons (✅ now using Link, no reload) */}
          <div className="flex justify-center gap-4">
            <Link
              href="/books"
              className="px-6 py-3 bg-white text-[var(--foreground)] font-semibold
                         rounded-lg shadow-md hover:bg-gray-100 transition"
            >
              Browse Books
            </Link>
            <Link
              href="/cart"
              className="px-6 py-3 bg-white text-[var(--foreground)] font-semibold
                         rounded-lg shadow-md hover:bg-gray-100 transition"
            >
              View Cart
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- FEATURES SECTION ---------------- */}
      <section className="max-w-6xl mx-auto px-6 pb-12 mt-4">
        <SectionTitle>✨ Features</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-[var(--card-bg)] shadow-lg rounded-xl p-6
                          hover:shadow-xl transition text-center border border-amber-200">
            <div className="text-4xl mb-3">📖</div>
            <h2 className="text-xl font-bold mb-2 font-serif text-[var(--foreground)]">
              Wide Selection
            </h2>
            <p className="text-gray-700 font-sans">
              Thousands of books across every genre, from classics to the latest releases.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-[var(--card-bg)] shadow-lg rounded-xl p-6
                          hover:shadow-xl transition text-center border border-amber-200">
            <div className="text-4xl mb-3">⚡</div>
            <h2 className="text-xl font-bold mb-2 font-serif text-[var(--foreground)]">
              Fast Delivery
            </h2>
            <p className="text-gray-700 font-sans">
              Get your favorite books delivered to your doorstep quickly and reliably.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-[var(--card-bg)] shadow-lg rounded-xl p-6
                          hover:shadow-xl transition text-center border border-amber-200">
            <div className="text-4xl mb-3">🔒</div>
            <h2 className="text-xl font-bold mb-2 font-serif text-[var(--foreground)]">
              Secure Checkout
            </h2>
            <p className="text-gray-700 font-sans">
              Shop confidently with our secure and seamless checkout process.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
