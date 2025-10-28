"use client";

// ==================== IMPORTS ====================
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-hot-toast";

// ==================== INTERFACES ====================
// Interface for order data structure
interface Order {
  id: number;
  tracking: string;
  total: number;
  status: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
}

// ==================== MANAGE ORDERS COMPONENT ====================
export default function ManageOrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ State management
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  // ✅ Redirect non-admin users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  // ✅ Fetch all orders from database
  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      const fetchOrders = async () => {
        try {
          const res = await fetch("/api/admin/orders");
          if (res.ok) {
            const data = await res.json();
            setOrders(data);
          } else {
            toast.error("Failed to fetch orders");
          }
        } catch (err) {
          console.error("Error fetching orders:", err);
          toast.error("Error loading orders");
        } finally {
          setLoading(false);
        }
      };

      fetchOrders();
    }
  }, [status, session]);

  // ✅ Handle order status update
  const handleStatusChange = async (
    orderId: number,
    newStatus: string,
    tracking: string
  ) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        // Update state
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
        toast.success(`Order ${tracking} status updated to ${newStatus}`);
      } else {
        toast.error("Failed to update order status");
      }
    } catch (err) {
      console.error("Error updating order:", err);
      toast.error("Error updating order");
    }
  };

  // ✅ Filter orders based on status
  const filteredOrders =
    filterStatus === "ALL"
      ? orders
      : orders.filter((o) => o.status === filterStatus);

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
        <h1 className="text-3xl font-bold text-gray-900">📦 Manage Orders</h1>
        <Link
          href="/admin"
          className="bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg
                     hover:bg-gray-700 transition shadow-md"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-2 flex-wrap">
        {["ALL", "Processing", "Shipped", "Delivered"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterStatus === status
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {status} ({status === "ALL" ? orders.length : orders.filter((o) => o.status === status).length})
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {filteredOrders.length === 0 ? (
          // Empty state
          <div className="p-8 text-center text-gray-500">
            {filterStatus === "ALL"
              ? "No orders found in the database."
              : `No ${filterStatus} orders found.`}
          </div>
        ) : (
          // Orders table
          <table className="w-full">
            {/* Table Header */}
            <thead className="bg-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Tracking
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Status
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
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  {/* Order ID */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                    #{order.id}
                  </td>

                  {/* Tracking Number */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.tracking}
                  </td>

                  {/* Customer Info */}
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <div>
                      <p className="font-medium">{order.user.name}</p>
                      <p className="text-gray-500 text-xs">{order.user.email}</p>
                    </div>
                  </td>

                  {/* Order Total */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                    ${order.total.toFixed(2)}
                  </td>

                  {/* Order Status with Badge */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === "Processing"
                          ? "bg-yellow-100 text-yellow-800"
                          : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  {/* Order Date */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  {/* Action Buttons - Status Updates */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value, order.tracking)
                      }
                      className="px-3 py-1 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid md:grid-cols-4 gap-4">
        {/* Total Orders */}
        <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
          <p className="text-blue-900 font-semibold">Total Orders</p>
          <p className="text-3xl font-bold text-blue-700">{orders.length}</p>
        </div>

        {/* Processing Orders */}
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
          <p className="text-yellow-900 font-semibold">Processing</p>
          <p className="text-3xl font-bold text-yellow-700">
            {orders.filter((o) => o.status === "Processing").length}
          </p>
        </div>

        {/* Shipped Orders */}
        <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4">
          <p className="text-purple-900 font-semibold">Shipped</p>
          <p className="text-3xl font-bold text-purple-700">
            {orders.filter((o) => o.status === "Shipped").length}
          </p>
        </div>

        {/* Delivered Orders */}
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
          <p className="text-green-900 font-semibold">Delivered</p>
          <p className="text-3xl font-bold text-green-700">
            {orders.filter((o) => o.status === "Delivered").length}
          </p>
        </div>
      </div>

      {/* Total Revenue */}
      <div className="mt-4">
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-lg p-6">
          <p className="text-emerald-900 font-semibold text-lg">Total Revenue</p>
          <p className="text-4xl font-bold text-emerald-700">
            ${orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
          </p>
        </div>
      </div>
    </main>
  );
}