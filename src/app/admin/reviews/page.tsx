"use client";

// ==================== IMPORTS ====================
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-hot-toast";

// ==================== INTERFACES ====================
// Interface for review data structure
interface Review {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
  book: {
    title: string;
  };
}

// ==================== MANAGE REVIEWS COMPONENT ====================
export default function ManageReviewsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ State management
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Redirect non-admin users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  // ✅ Fetch all reviews from database
  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      const fetchReviews = async () => {
        try {
          const res = await fetch("/api/admin/reviews");
          if (res.ok) {
            const data = await res.json();
            setReviews(data);
          } else {
            toast.error("Failed to fetch reviews");
          }
        } catch (err) {
          console.error("Error fetching reviews:", err);
          toast.error("Error loading reviews");
        } finally {
          setLoading(false);
        }
      };

      fetchReviews();
    }
  }, [status, session]);

  // ✅ Handle review deletion
  const handleDelete = async (reviewId: number, bookTitle: string) => {
    if (!confirm(`Are you sure you want to delete this review for "${bookTitle}"?`)) return;

    try {
      const res = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Remove from state
        setReviews((prev) => prev.filter((r) => r.id !== reviewId));
        toast.success("Review deleted successfully");
      } else {
        toast.error("Failed to delete review");
      }
    } catch (err) {
      console.error("Error deleting review:", err);
      toast.error("Error deleting review");
    }
  };

  // ✅ Show loading state
  if (status === "loading" || loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  // ✅ Don't render for non-admin users
  if (!session || session.user.role !== "ADMIN") {
    return null;
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">⭐ Manage Reviews</h1>
        <Link
          href="/admin"
          className="bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg
                     hover:bg-gray-700 transition shadow-md"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Reviews Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {reviews.length === 0 ? (
          // Empty state
          <div className="p-8 text-center text-gray-500">
            No reviews found in the database.
          </div>
        ) : (
          // Reviews table
          <table className="w-full">
            {/* Table Header */}
            <thead className="bg-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Book
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Comment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            {/* Table Body */}
            <tbody className="divide-y divide-gray-200">
              {reviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  {/* Review ID */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {review.id}
                  </td>

                  {/* Book Title */}
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {review.book.title}
                  </td>

                  {/* User Info */}
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <div>
                      <p className="font-medium">{review.user.name}</p>
                      <p className="text-gray-500 text-xs">{review.user.email}</p>
                    </div>
                  </td>

                  {/* Rating */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="text-yellow-500 font-semibold">
                      {"⭐".repeat(review.rating)} ({review.rating})
                    </span>
                  </td>

                  {/* Comment */}
                  <td className="px-6 py-4 text-sm text-gray-700 max-w-md">
                    <p className="truncate">{review.comment}</p>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </td>

                  {/* Action Buttons */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => handleDelete(review.id, review.book.title)}
                      className="text-red-600 hover:underline font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {/* Total Reviews */}
        <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
          <p className="text-blue-900 font-semibold">Total Reviews</p>
          <p className="text-3xl font-bold text-blue-700">{reviews.length}</p>
        </div>

        {/* Average Rating */}
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
          <p className="text-yellow-900 font-semibold">Average Rating</p>
          <p className="text-3xl font-bold text-yellow-700">
            {reviews.length > 0
              ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
              : "0"} ⭐
          </p>
        </div>

        {/* 5-Star Reviews */}
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
          <p className="text-green-900 font-semibold">5-Star Reviews</p>
          <p className="text-3xl font-bold text-green-700">
            {reviews.filter((r) => r.rating === 5).length}
          </p>
        </div>
      </div>
    </main>
  );
}