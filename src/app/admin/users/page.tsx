"use client";

// ==================== IMPORTS ====================
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-hot-toast";

// ==================== INTERFACES ====================
// Interface for user data structure
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== MANAGE USERS COMPONENT ====================
export default function ManageUsersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ State management
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Redirect non-admin users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  // ✅ Fetch all users from database
  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      const fetchUsers = async () => {
        try {
          const res = await fetch("/api/admin/users");
          if (res.ok) {
            const data = await res.json();
            setUsers(data);
          } else {
            toast.error("Failed to fetch users");
          }
        } catch (err) {
          console.error("Error fetching users:", err);
          toast.error("Error loading users");
        } finally {
          setLoading(false);
        }
      };

      fetchUsers();
    }
  }, [status, session]);

  // ✅ Handle role change (promote/demote user)
  const handleRoleChange = async (userId: number, newRole: string, userName: string) => {
    if (!confirm(`Are you sure you want to change ${userName}'s role to ${newRole}?`)) return;

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });

      if (res.ok) {
        // Update state
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
        );
        toast.success(`${userName}'s role updated to ${newRole}`);
      } else {
        toast.error("Failed to update role");
      }
    } catch (err) {
      console.error("Error updating role:", err);
      toast.error("Error updating role");
    }
  };

  // ✅ Handle user deletion
  const handleDelete = async (userId: number, userName: string) => {
    if (!confirm(`Are you sure you want to delete ${userName}'s account? This action cannot be undone.`)) return;

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Remove from state
        setUsers((prev) => prev.filter((u) => u.id !== userId));
        toast.success(`${userName}'s account deleted`);
      } else {
        toast.error("Failed to delete user");
      }
    } catch (err) {
      console.error("Error deleting user:", err);
      toast.error("Error deleting user");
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
        <h1 className="text-3xl font-bold text-gray-900">👥 Manage Users</h1>
        <Link
          href="/admin"
          className="bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg
                     hover:bg-gray-700 transition shadow-md"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {users.length === 0 ? (
          // Empty state
          <div className="p-8 text-center text-gray-500">
            No users found in the database.
          </div>
        ) : (
          // Users table
          <table className="w-full">
            {/* Table Header */}
            <thead className="bg-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            {/* Table Body */}
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  {/* User ID */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.id}
                  </td>

                  {/* User Name */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {user.name}
                  </td>

                  {/* User Email */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {user.email}
                  </td>

                  {/* User Role with Badge */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.role === "ADMIN"
                          ? "bg-red-100 text-red-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  {/* Join Date */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>

                  {/* Action Buttons */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex gap-3">
                      {/* Toggle Role Button */}
                      {user.id !== parseInt(session.user.id) && (
                        <button
                          onClick={() =>
                            handleRoleChange(
                              user.id,
                              user.role === "ADMIN" ? "USER" : "ADMIN",
                              user.name
                            )
                          }
                          className={`${
                            user.role === "ADMIN"
                              ? "text-orange-600 hover:underline"
                              : "text-green-600 hover:underline"
                          } font-medium`}
                        >
                          {user.role === "ADMIN" ? "Demote" : "Promote"}
                        </button>
                      )}

                      {/* Delete Button (Cannot delete yourself) */}
                      {user.id !== parseInt(session.user.id) && (
                        <button
                          onClick={() => handleDelete(user.id, user.name)}
                          className="text-red-600 hover:underline font-medium"
                        >
                          Delete
                        </button>
                      )}

                      {/* Current User Indicator */}
                      {user.id === parseInt(session.user.id) && (
                        <span className="text-gray-500 italic">
                          (You)
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {/* Total Users */}
        <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
          <p className="text-blue-900 font-semibold">Total Users</p>
          <p className="text-3xl font-bold text-blue-700">{users.length}</p>
        </div>

        {/* Admin Users */}
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
          <p className="text-red-900 font-semibold">Admins</p>
          <p className="text-3xl font-bold text-red-700">
            {users.filter((u) => u.role === "ADMIN").length}
          </p>
        </div>

        {/* Regular Users */}
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
          <p className="text-green-900 font-semibold">Regular Users</p>
          <p className="text-3xl font-bold text-green-700">
            {users.filter((u) => u.role === "USER").length}
          </p>
        </div>
      </div>
    </main>
  );
}