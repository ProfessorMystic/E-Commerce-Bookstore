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
  bookId: number;
  rating: number;
  comment: string;
  book: { title: string };
}

// Interface for wishlist item data structure
interface WishlistItem {
  id: number;
  bookId: number;
  book: { title: string };
}

// Interface for order data structure
interface Order {
  id: number;
  tracking: string;
  createdAt: string;
  total: number;
  status: string;
}

// ==================== MAIN COMPONENT ====================
export default function AccountPage() {
  // ✅ Session hook - get current user session
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ State management for user data
  const [reviews, setReviews] = useState<Review[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // ✅ Redirect to login if user is not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // ✅ Fetch all account data once user is logged in
  useEffect(() => {
    if (status === "authenticated") {
      (async () => {
        // Parallel fetch requests for better performance
        const [reviewsRes, wishlistRes, ordersRes] = await Promise.all([
          fetch("/api/account/reviews"),
          fetch("/api/account/wishlist"),
          fetch("/api/account/orders"),
        ]);

        // Update state with fetched data
        if (reviewsRes.ok) setReviews(await reviewsRes.json());
        if (wishlistRes.ok) setWishlist(await wishlistRes.json());
        if (ordersRes.ok) setOrders(await ordersRes.json());
      })();
    }
  }, [status]);

  // ==================== EVENT HANDLERS ====================

  // ✅ Handle review deletion
  const handleDeleteReview = async (reviewId: number) => {
    // Confirmation dialog before deletion
    if (!confirm("Are you sure you want to delete this review?")) return;

    // Send DELETE request to API
    const res = await fetch(`/api/reviews?reviewId=${reviewId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      // Remove from state and show success message
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      toast.success("Review deleted!");
    } else {
      toast.error("Failed to delete review");
    }
  };

  // ✅ Handle review edit - navigate to edit page
  const handleEditReview = (reviewId: number) => {
    router.push(`/reviews/edit/${reviewId}`);
  };

  // ✅ Handle wishlist item removal
  const handleRemoveWishlist = async (wishlistId: number, bookId: number) => {
    // Send DELETE request to API
    const res = await fetch(`/api/wishlist?bookId=${bookId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      // Remove from state and show success message
      setWishlist((prev) => prev.filter((w) => w.id !== wishlistId));
      toast.success("Removed from wishlist");
    } else {
      toast.error("Failed to remove from wishlist");
    }
  };

  // ✅ Show loading state while checking authentication
  if (status === "loading") {
    return <p className="p-6">Loading account…</p>;
  }

  // ==================== RENDER ====================
  return (
    <main className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      {/* Page Header */}
      <div className="flex justify-center mb-10">
        <h1
          className="text-4xl font-extrabold font-serif text-green-800
                     border-4 border-amber-200 bg-[var(--card-bg)]
                     px-6 py-3 rounded-lg shadow-md"
        >
          📖 My Account
        </h1>
      </div>

      {/* ==================== MY REVIEWS SECTION ==================== */}
      <section className="bg-white rounded-lg shadow p-6 border">
        {/* Section Title */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">My Reviews</h2>

        {/* Check if user has any reviews */}
        {reviews.length === 0 ? (
          // Empty state - no reviews yet
          <p className="text-gray-500 italic">You haven't left any reviews yet.</p>
        ) : (
          // Display list of user's reviews
          <ul className="space-y-4">
            {reviews.map((r) => (
              <li
                key={r.id}
                className="border p-4 rounded"
              >
                {/* Review Card Container */}
                <div className="flex justify-between items-start">
                  {/* Left side - Review Content */}
                  <div className="flex-1">
                    {/* Book Title - Clickable link to book detail page */}
                    <Link
                      href={`/books/${r.bookId}`}
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      {r.book.title}
                    </Link>

                    {/* Star Rating Display */}
                    <p className="text-sm text-gray-600 mt-1">{r.rating} ⭐</p>

                    {/* Review Comment Text */}
                    <p className="text-gray-700 mt-1">{r.comment}</p>
                  </div>

                  {/* Right side - Action Buttons */}
                  <div className="flex gap-3 ml-4">
                    {/* Edit Button - Opens edit review page */}
                    <button
                      onClick={() => handleEditReview(r.id)}
                      className="text-blue-600 hover:underline text-sm font-medium"
                    >
                      Edit
                    </button>

                    {/* Delete Button - Removes review from database */}
                    <button
                      onClick={() => handleDeleteReview(r.id)}
                      className="text-red-600 hover:underline text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ==================== MY WISHLIST SECTION ==================== */}
      <section className="bg-white rounded-lg shadow p-6 border">
        {/* Section Title */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">My Wishlist</h2>

        {/* Check if user has any wishlist items */}
        {wishlist.length === 0 ? (
          // Empty state - no wishlist items
          <p className="text-gray-500 italic">No wishlist items yet.</p>
        ) : (
          // Display list of wishlisted books
          <ul className="space-y-3">
            {wishlist.map((w) => (
              <li
                key={w.id}
                className="border p-3 rounded flex justify-between items-center"
              >
                {/* Book Title - Clickable link to book detail page */}
                <Link
                  href={`/books/${w.bookId}`}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {w.book.title}
                </Link>

                {/* Remove Button - Deletes item from wishlist */}
                <button
                  onClick={() => handleRemoveWishlist(w.id, w.bookId)}
                  className="text-red-600 hover:underline font-medium"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ==================== MY ORDERS SECTION ==================== */}
      <section className="bg-white rounded-lg shadow p-6 border">
        {/* Section Title */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">My Orders</h2>

        {/* Check if user has any orders */}
        {orders.length === 0 ? (
          // Empty state - no orders
          <p className="text-gray-500 italic">No orders yet.</p>
        ) : (
          // Display list of user's orders
          <ul className="space-y-3">
            {orders.map((o) => (
              <li
                key={o.id}
                className="border p-3 rounded flex justify-between items-center"
              >
                {/* Order Details */}
                <div>
                  {/* Tracking Number */}
                  <p>
                    <strong>Tracking:</strong> {o.tracking}
                  </p>

                  {/* Order Total */}
                  <p>
                    <strong>Total:</strong> ${o.total.toFixed(2)}
                  </p>

                  {/* Order Date */}
                  <p className="text-sm text-gray-600">
                    Placed on {new Date(o.createdAt).toLocaleDateString()}
                  </p>

                  {/* Order Status with color coding */}
                  <p className="text-sm">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`${
                        o.status === "Processing"
                          ? "text-yellow-600"
                          : o.status === "Shipped"
                          ? "text-blue-600"
                          : "text-green-600"
                      } font-semibold`}
                    >
                      {o.status}
                    </span>
                  </p>
                </div>

                {/* Track Order Link */}
                <Link
                  href={`/order/${o.tracking}`}
                  className="text-blue-600 hover:underline"
                >
                  Track
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}