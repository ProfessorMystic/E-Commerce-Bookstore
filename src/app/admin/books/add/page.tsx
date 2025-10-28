"use client";

// ==================== IMPORTS ====================
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import Link from "next/link";

// ==================== ADD BOOK COMPONENT ====================
export default function AddBookPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ Form state management
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    stock: "",
    genre: "",
    description: "",
    coverUrl: "",
  });
  const [saving, setSaving] = useState(false);

  // ✅ Redirect non-admin users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  // ✅ Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.title || !formData.author || !formData.price) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          author: formData.author,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock) || 0,
          genre: formData.genre || null,
          description: formData.description || null,
          coverUrl: formData.coverUrl || null,
        }),
      });

      if (res.ok) {
        toast.success("Book added successfully!");
        router.push("/admin/books");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to add book");
      }
    } catch (err) {
      console.error("Error adding book:", err);
      toast.error("Error adding book");
    } finally {
      setSaving(false);
    }
  };

  // ✅ Show loading state
  if (status === "loading") {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  // ✅ Don't render for non-admin users
  if (!session || session.user.role !== "ADMIN") {
    return null;
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">➕ Add New Book</h1>
        <Link
          href="/admin/books"
          className="bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg
                     hover:bg-gray-700 transition"
        >
          ← Back to Books
        </Link>
      </div>

      {/* Add Book Form */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field (Required) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter book title"
            />
          </div>

          {/* Author Field (Required) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Author <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter author name"
            />
          </div>

          {/* Price and Stock Fields (Side by Side) */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Price Field (Required) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price ($) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                step="0.01"
                min="0"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="9.99"
              />
            </div>

            {/* Stock Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stock
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="10"
              />
            </div>
          </div>

          {/* Genre Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Genre
            </label>
            <input
              type="text"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Fiction, Mystery, Romance, etc."
            />
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              placeholder="Enter book description..."
            />
          </div>

          {/* Cover URL Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cover Image URL
            </label>
            <input
              type="text"
              name="coverUrl"
              value={formData.coverUrl}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="/books/cover.jpg"
            />
            {formData.coverUrl && (
              <div className="mt-2">
                <p className="text-sm text-gray-600 mb-1">Preview:</p>
                <img
                  src={formData.coverUrl}
                  alt="Cover preview"
                  className="h-32 w-24 object-cover rounded border"
                  onError={(e) => {
                    e.currentTarget.src = "";
                    e.currentTarget.alt = "Invalid URL";
                  }}
                />
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            {/* Submit Button */}
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-green-600 text-white font-semibold py-3 px-6 rounded-lg
                         hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? "Adding Book..." : "Add Book"}
            </button>

            {/* Cancel Button */}
            <Link
              href="/admin/books"
              className="flex-1 bg-red-600 text-white font-semibold py-3 px-6 rounded-lg
                         hover:bg-red-700 transition text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}