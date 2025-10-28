"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "react-hot-toast";

interface WishlistButtonProps {
  bookId: number;
}

export default function WishlistButton({ bookId }: WishlistButtonProps) {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleWishlist = async () => {
    // Show immediate feedback when logged out
    if (!session || status === "unauthenticated") {
      toast.error("Please sign in to add items to your wishlist.");
      return;
    }

    if (added || loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ bookId }),
      });

      if (res.ok) {
        setAdded(true);
        toast.success("Added to your wishlist!");
      } else {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Failed to add to wishlist.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to add to wishlist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleWishlist}
      disabled={loading || added}
      className={`px-3 py-1 rounded-lg text-sm font-medium shadow-md transition ${
        added
          ? "bg-green-600 text-white cursor-not-allowed"
          : "bg-pink-500 text-white hover:bg-pink-600"
      }`}
    >
      {added ? "❤️ In Wishlist" : "🤍 Add to Wishlist"}
    </button>
  );
}
