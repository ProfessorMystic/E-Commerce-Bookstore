"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "react-hot-toast";
import Link from "next/link";

export default function ReviewPage() {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const { data: session, status } = useSession();

  const bookId = parseInt(params?.id as string, 10);

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session || status === "unauthenticated") {
      toast.error("Please login or sign up to leave a review.");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write a review comment.");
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

      const data = await res.json();

      if (res.ok) {
        toast.success("Review submitted!");
        setComment("");
        setRating(5);
        setTimeout(() => router.push(`/books/${bookId}`), 800);
      } else {
        toast.error(data.error || "Failed to submit review.");
      }
    } catch (err) {
      console.error("Submit review error:", err);
      toast.error("Something went wrong while submitting your review.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <main className="max-w-2xl mx-auto px-6 py-12">
        <p className="text-center">Loading...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="bg-[var(--card-bg)] p-8 rounded-lg shadow-md border border-amber-200 text-center">
          <h1 className="text-2xl font-serif font-bold text-[var(--foreground)] mb-4">
            Leave a Review
          </h1>
          <p className="text-gray-700 mb-6">
            You need to be logged in to leave a review.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="bg-green-700 text-white font-semibold py-2 px-6 rounded-lg
                         hover:bg-green-800 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-amber-600 text-white font-semibold py-2 px-6 rounded-lg
                         hover:bg-amber-700 transition"
            >
              Sign Up
            </Link>
          </div>
          <Link
            href={`/books/${bookId}`}
            className="text-blue-600 hover:underline block mt-6"
          >
            ← Back to Book
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <div className="bg-[var(--card-bg)] p-6 rounded-lg shadow-md border border-amber-200">
        <h1 className="text-2xl font-serif font-bold text-[var(--foreground)] mb-6">
          Leave a Review
        </h1>

        <form onSubmit={submitReview} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating:
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-28 px-3 py-2 border rounded-lg bg-white shadow-sm
                         focus:ring-2 focus:ring-green-700 focus:outline-none cursor-pointer"
            >
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>
                  {num} ⭐
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Review:
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={5}
              className="w-full px-4 py-3 border rounded-lg bg-white shadow-sm
                         focus:ring-2 focus:ring-green-700 focus:outline-none resize-none"
              placeholder="Write your review..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white font-semibold py-3 px-6
                       rounded-lg shadow-md hover:bg-green-800 hover:scale-[1.02]
                       transition transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>
    </main>
  );
}