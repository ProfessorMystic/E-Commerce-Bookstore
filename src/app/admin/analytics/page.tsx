"use client";

// ==================== IMPORTS ====================
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-hot-toast";

// ==================== INTERFACES ====================
interface Analytics {
  totalUsers: number;
  totalBooks: number;
  totalOrders: number;
  totalRevenue: number;
  totalReviews: number;
  averageRating: number;
  ordersByStatus: {
    Processing: number;
    Shipped: number;
    Delivered: number;
  };
}

// ==================== ANALYTICS COMPONENT ====================
export default function AnalyticsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ State management
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Redirect non-admin users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  // ✅ Fetch analytics data
  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      const fetchAnalytics = async () => {
        try {
          const res = await fetch("/api/admin/analytics");
          if (res.ok) {
            const data = await res.json();
            setAnalytics(data);
          } else {
            toast.error("Failed to fetch analytics");
          }
        } catch (err) {
          console.error("Error fetching analytics:", err);
          toast.error("Error loading analytics");
        } finally {
          setLoading(false);
        }
      };

      fetchAnalytics();
    }
  }, [status, session]);

  // ✅ Show loading state
  if (status === "loading" || loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  // ✅ Don't render for non-admin users
  if (!session || session.user.role !== "ADMIN" || !analytics) {
    return null;
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">📊 Analytics Dashboard</h1>
        <Link
          href="/admin"
          className="bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg
                     hover:bg-gray-700 transition shadow-md"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Main Statistics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Total Revenue */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-900 font-semibold text-sm uppercase">Total Revenue</p>
              <p className="text-4xl font-bold text-green-700 mt-2">
                ${analytics.totalRevenue.toFixed(2)}
              </p>
            </div>
            <div className="text-5xl">💰</div>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-900 font-semibold text-sm uppercase">Total Orders</p>
              <p className="text-4xl font-bold text-blue-700 mt-2">
                {analytics.totalOrders}
              </p>
            </div>
            <div className="text-5xl">📦</div>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-900 font-semibold text-sm uppercase">Total Users</p>
              <p className="text-4xl font-bold text-purple-700 mt-2">
                {analytics.totalUsers}
              </p>
            </div>
            <div className="text-5xl">👥</div>
          </div>
        </div>

        {/* Total Books */}
        <div className="bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-300 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-900 font-semibold text-sm uppercase">Total Books</p>
              <p className="text-4xl font-bold text-pink-700 mt-2">
                {analytics.totalBooks}
              </p>
            </div>
            <div className="text-5xl">📚</div>
          </div>
        </div>

        {/* Total Reviews */}
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-300 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-900 font-semibold text-sm uppercase">Total Reviews</p>
              <p className="text-4xl font-bold text-yellow-700 mt-2">
                {analytics.totalReviews}
              </p>
            </div>
            <div className="text-5xl">⭐</div>
          </div>
        </div>

        {/* Average Rating */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-300 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-900 font-semibold text-sm uppercase">Average Rating</p>
              <p className="text-4xl font-bold text-orange-700 mt-2">
                {analytics.averageRating.toFixed(1)} ⭐
              </p>
            </div>
            <div className="text-5xl">🌟</div>
          </div>
        </div>
      </div>

      {/* Order Status Breakdown */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Status Breakdown</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Processing */}
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
            <p className="text-yellow-900 font-semibold">Processing</p>
            <p className="text-3xl font-bold text-yellow-700">
              {analytics.ordersByStatus.Processing}
            </p>
            <p className="text-sm text-yellow-700 mt-1">
              {analytics.totalOrders > 0
                ? ((analytics.ordersByStatus.Processing / analytics.totalOrders) * 100).toFixed(1)
                : 0}% of total
            </p>
          </div>

          {/* Shipped */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
            <p className="text-blue-900 font-semibold">Shipped</p>
            <p className="text-3xl font-bold text-blue-700">
              {analytics.ordersByStatus.Shipped}
            </p>
            <p className="text-sm text-blue-700 mt-1">
              {analytics.totalOrders > 0
                ? ((analytics.ordersByStatus.Shipped / analytics.totalOrders) * 100).toFixed(1)
                : 0}% of total
            </p>
          </div>

          {/* Delivered */}
          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
            <p className="text-green-900 font-semibold">Delivered</p>
            <p className="text-3xl font-bold text-green-700">
              {analytics.ordersByStatus.Delivered}
            </p>
            <p className="text-sm text-green-700 mt-1">
              {analytics.totalOrders > 0
                ? ((analytics.ordersByStatus.Delivered / analytics.totalOrders) * 100).toFixed(1)
                : 0}% of total
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}