"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "react-hot-toast";

interface ReviewFormProps {
  bookId: number;
  onReviewAdded?: () => void;
}

export default function ReviewForm({ bookId, onReviewAdded }: ReviewFormProps) {
  const { data: session, status } = useSession();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session || status === "unauthenticated") {
      toast.error("Please sign in to leave a review.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ bookId, rating, comment }),
      });

      if (res.ok) {
        setComment("");
        setRating(5);
        toast.success("Review submitted!");
        onReviewAdded?.();
      } else {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Failed to add review.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to add review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-6">
      <h3 className="font-bold text-lg">Leave a Review</h3>

      <div className="flex items-center gap-2">
        <label className="text-sm">Rating:</label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border rounded px-2 py-1"
        >
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r} ⭐
            </option>
          ))}
        </select>
      </div>

      <textarea
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full border rounded p-2"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}
