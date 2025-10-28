"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";

interface Book {
  id: number;
  title: string;
  author: string;
}

const sampleBooks: Book[] = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "Pride and Prejudice", author: "Jane Austen" },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  { id: 4, title: "To Kill a Mockingbird", author: "Harper Lee" },
];

export default function NavBar() {
  const { totalItems } = useCart();
  const { data: session } = useSession();

  const [search, setSearch] = useState("");
  const [results, setResults] = useState<Book[]>([]);
  const [open, setOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const [panelRect, setPanelRect] = useState<{ top: number; left: number; width: number } | null>(null);

  // Filter search results when typing
  useEffect(() => {
    if (!search.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }
    const filtered = sampleBooks.filter((b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
    );
    setResults(filtered);
    setOpen(true);
    requestAnimationFrame(() => updatePanelPosition());
  }, [search]);

  // Position floating panel under search input
  const updatePanelPosition = () => {
    const el = inputRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPanelRect({
      top: rect.bottom + 8,
      left: rect.left,
      width: rect.width,
    });
  };

  // Keep panel aligned on resize/scroll
  useEffect(() => {
    const onResize = () => updatePanelPosition();
    const onScroll = () => updatePanelPosition();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, []);

  // Close panel when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!inputRef.current) return;
      const panel = document.getElementById("search-results-panel");
      if (inputRef.current.contains(target) || (panel && panel.contains(target))) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <nav className="bg-[var(--card-bg)] text-black shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center py-4 px-6">
          {/* Left: Logo + Auth */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <Link
              href="/"
              className="text-2xl font-extrabold font-serif hover:text-green-800 transition-colors flex items-center gap-1"
              onClick={() => setOpen(false)}
            >
              📚 Bookstore
            </Link>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3 ml-6">
              {session ? (
                <>
                  <Link
                    href="/account"
                    className="px-3 py-1 bg-white text-[var(--foreground)] font-semibold rounded-lg shadow hover:bg-gray-100 transition text-sm"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="px-3 py-1 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-3 py-1 bg-white text-[var(--foreground)] font-semibold rounded-lg shadow hover:bg-gray-100 transition text-sm"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="px-3 py-1 bg-green-700 !text-white font-semibold rounded-lg shadow hover:bg-green-800 transition text-sm"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Center: Nav Links */}
          <div className="flex justify-center gap-4 text-sm md:text-base font-medium">
            <Link
              href="/"
              className="px-4 py-2 bg-white text-[var(--foreground)] font-semibold
                         rounded-lg shadow-md hover:bg-gray-100 transition"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/books"
              className="px-4 py-2 bg-white text-[var(--foreground)] font-semibold
                         rounded-lg shadow-md hover:bg-gray-100 transition"
              onClick={() => setOpen(false)}
            >
              Books
            </Link>
            <Link
              href="/cart"
              className="px-4 py-2 bg-white text-[var(--foreground)] font-semibold
                         rounded-lg shadow-md hover:bg-gray-100 transition relative"
              onClick={() => setOpen(false)}
            >
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Right: Search */}
          <div className="flex justify-end items-center">
            <input
              ref={inputRef}
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => {
                if (search.trim()) {
                  setOpen(true);
                  updatePanelPosition();
                }
              }}
              className="w-56 px-4 py-2 rounded-lg
                         bg-white border border-gray-300
                         text-black placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-green-800
                         shadow-sm"
            />
          </div>
        </div>
      </nav>

      {/* Floating Search Panel */}
      {open && panelRect && (
        <div
          id="search-results-panel"
          style={{
            position: "fixed",
            top: panelRect.top,
            left: panelRect.left,
            width: panelRect.width,
            zIndex: 60,
          }}
        >
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
            <div className="px-3 py-2 text-sm text-gray-600 border-b border-gray-100">
              Search results
            </div>
            <div className="max-h-64 overflow-auto">
              {results.length > 0 ? (
                results.map((book) => (
                  <Link
                    key={book.id}
                    href={`/books/${book.id}`} // ✅ goes to book detail
                    className="block px-4 py-3 hover:bg-gray-50 cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    <div className="font-semibold text-green-800">{book.title}</div>
                    <div className="text-gray-600 text-sm">by {book.author}</div>
                  </Link>
                ))
              ) : (
                <div className="px-4 py-3 text-gray-500">No results found</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
