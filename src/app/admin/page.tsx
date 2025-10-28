"use client";

// ==================== IMPORTS ====================
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ==================== ADMIN DASHBOARD COMPONENT ====================
export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ Redirect non-admin users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  // ✅ Show loading state
  if (status === "loading") {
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
      <div className="flex justify-center mb-10">
        <h1
          className="text-4xl font-extrabold font-serif text-red-800
                     border-4 border-red-300 bg-red-50
                     px-6 py-3 rounded-lg shadow-md"
        >
          🛠️ Admin Dashboard
        </h1>
      </div>

      {/* Admin Actions Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Manage Books Card */}
        <Link
          href="/admin/books"
          className="bg-white border-2 border-blue-300 rounded-lg shadow-md p-6
                     hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="text-center">
            <div className="text-5xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-blue-800 mb-2">
              Manage Books
            </h2>
            <p className="text-gray-600">
              Add, edit, or delete books from the catalog
            </p>
          </div>
        </Link>

        {/* Manage Users Card */}
        <Link
          href="/admin/users"
          className="bg-white border-2 border-green-300 rounded-lg shadow-md p-6
                     hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="text-center">
            <div className="text-5xl mb-4">👥</div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">
              Manage Users
            </h2>
            <p className="text-gray-600">
              View and manage user accounts
            </p>
          </div>
        </Link>

        {/* Manage Orders Card */}
        <Link
          href="/admin/orders"
          className="bg-white border-2 border-purple-300 rounded-lg shadow-md p-6
                     hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="text-center">
            <div className="text-5xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-purple-800 mb-2">
              Manage Orders
            </h2>
            <p className="text-gray-600">
              View and update order statuses
            </p>
          </div>
        </Link>

        {/* Manage Reviews Card */}
        <Link
          href="/admin/reviews"
          className="bg-white border-2 border-yellow-300 rounded-lg shadow-md p-6
                     hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="text-center">
            <div className="text-5xl mb-4">⭐</div>
            <h2 className="text-2xl font-bold text-yellow-800 mb-2">
              Manage Reviews
            </h2>
            <p className="text-gray-600">
              Moderate and manage book reviews
            </p>
          </div>
        </Link>

        {/* Analytics Card */}
        <Link
          href="/admin/analytics"
          className="bg-white border-2 border-pink-300 rounded-lg shadow-md p-6
                     hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="text-center">
            <div className="text-5xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-pink-800 mb-2">
              Analytics
            </h2>
            <p className="text-gray-600">
              View sales and platform statistics
            </p>
          </div>
        </Link>

        {/* Back to Store Card */}
        <Link
          href="/"
          className="bg-white border-2 border-gray-300 rounded-lg shadow-md p-6
                     hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="text-center">
            <div className="text-5xl mb-4">🏠</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Back to Store
            </h2>
            <p className="text-gray-600">
              Return to the main bookstore
            </p>
          </div>
        </Link>
      </div>

      {/* Admin Info Banner */}
      <div className="mt-8 bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
        <h3 className="text-xl font-bold text-blue-900 mb-2">
          👋 Welcome, Admin {session.user.name}!
        </h3>
        <p className="text-blue-800">
          You have full access to manage all aspects of the bookstore.
          Use the cards above to navigate to different management sections.
        </p>
      </div>
    </main>
  );
}