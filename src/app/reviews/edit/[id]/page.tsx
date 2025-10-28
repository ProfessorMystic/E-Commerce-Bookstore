"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "react-hot-toast";
import Link from "next/link";

// Interface for review data structure
interface Review {
  id: number;
  bookId: number;
  rating: number;
  comment: string;
  userId: number;
  book: {
    title: string;
  };
}

export default function EditReviewPage() {
  // State management
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [review, setReview] = useState<Review | null>(null);

  // Hooks
  const router = useRouter();
  const params = useParams();
  const { data: session, status } = useSession();

  // Extract review ID from URL params
  const reviewId = parseInt(params?.id as string, 10);

  // ✅ Fetch review data on component mount
  useEffect(() => {
    // Redirect if user is not authenticated
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    // Only fetch when user is authenticated
    if (status === "authenticated") {
      const fetchReview = async () => {
        try {
          // Fetch all reviews for this user from account API
          const res = await fetch("/api/account/reviews");
          if (res.ok) {
            const reviews = await res.json();
            // Find the specific review by ID
            const foundReview = reviews.find((r: Review) => r.id === reviewId);

            if (foundReview) {
              // Populate form with existing review data
              setReview(foundReview);
              setRating(foundReview.rating);
              setComment(foundReview.comment);
            } else {
              // Review not found or user doesn't own it
              toast.error("Review not found or you don't have permission to edit it");
              router.push("/account");
            }
          }
        } catch (err) {
          console.error("Error fetching review:", err);
          toast.error("Failed to load review");
        } finally {
          setLoading(false);
        }
      };

      fetchReview();
    }
  }, [status, reviewId, router]);

  // ✅ Handle form submission to update review
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate comment is not empty
    if (!comment.trim()) {
      toast.error("Please write a review comment.");
      return;
    }

    setSaving(true);
    try {
      // Send PUT request to update review
      const res = await fetch("/api/reviews", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, rating, comment }),
      });

      const data = await res.json();

      if (res.ok) {
        // Success - show message and redirect to account page
        toast.success("Review updated!");
        setTimeout(() => router.push("/account"), 800);
      } else {
        // Error from API
        toast.error(data.error || "Failed to update review.");
      }
    } catch (err) {
      console.error("Update review error:", err);
      toast.error("Something went wrong while updating your review.");
    } finally {
      setSaving(false);
    }
  };

  // Show loading state while checking authentication or fetching data
  if (status === "loading" || loading) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-12">
        <p className="text-center">Loading...</p>
      </main>
    );
  }

  // Don't render if no session or review
  if (!session || !review) {
    return null;
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      {/* Review Edit Form Container */}
      <div className="bg-[var(--card-bg)] p-6 rounded-lg shadow-md border border-amber-200">
        {/* Page Title */}
        <h1 className="text-2xl font-serif font-bold text-[var(--foreground)] mb-2">
          Edit Review
        </h1>
        {/* Book Title Subtitle */}
        <p className="text-gray-600 mb-6">for "{review.book.title}"</p>

        {/* Edit Review Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Rating Selector */}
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
              {/* Rating options from 5 to 1 stars */}
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>
                  {num} ⭐
                </option>
              ))}
            </select>
          </div>

          {/* Comment Textarea */}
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

          {/* Action Buttons */}
          <div className="flex gap-4">
            {/* Update Button */}
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-green-700 text-white font-semibold py-3 px-6
                         rounded-lg shadow-md hover:bg-green-800 hover:scale-[1.02]
                         transition transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? "Saving..." : "Update Review"}
            </button>

            {/* Cancel Button - Returns to account page */}
            <Link
              href="/account"
              className="flex-1 bg-red-600 !text-white font-semibold py-3 px-6
                         rounded-lg shadow-md hover:bg-red-700 text-center transition"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}