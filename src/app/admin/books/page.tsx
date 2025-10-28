"use client";

// ==================== IMPORTS ====================
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-hot-toast";

// ==================== INTERFACES ====================
// Interface for book data structure
interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  stock: number;
  genre: string | null;
  description: string | null;
  coverUrl: string | null;
}

// ==================== MANAGE BOOKS COMPONENT ====================
export default function ManageBooksPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ✅ State management
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Redirect non-admin users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  // ✅ Fetch all books from database
  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      const fetchBooks = async () => {
        try {
          const res = await fetch("/api/admin/books");
          if (res.ok) {
            const data = await res.json();
            setBooks(data);
          } else {
            toast.error("Failed to fetch books");
          }
        } catch (err) {
          console.error("Error fetching books:", err);
          toast.error("Error loading books");
        } finally {
          setLoading(false);
        }
      };

      fetchBooks();
    }
  }, [status, session]);

  // ✅ Handle book deletion
  const handleDelete = async (bookId: number, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/books?id=${bookId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Remove from state
        setBooks((prev) => prev.filter((b) => b.id !== bookId));
        toast.success(`"${title}" deleted successfully`);
      } else {
        toast.error("Failed to delete book");
      }
    } catch (err) {
      console.error("Error deleting book:", err);
      toast.error("Error deleting book");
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
        <h1 className="text-3xl font-bold text-gray-900">📚 Manage Books</h1>
        <div className="flex gap-4">
          {/* Add New Book Button */}
          <Link
            href="/admin/books/add"
            className="bg-green-600 text-white font-semibold py-2 px-6 rounded-lg
                       hover:bg-green-700 transition shadow-md"
          >
            + Add New Book
          </Link>
          {/* Back to Dashboard Button */}
          <Link
            href="/admin"
            className="bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg
                       hover:bg-gray-700 transition shadow-md"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Books Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {books.length === 0 ? (
          // Empty state
          <div className="p-8 text-center text-gray-500">
            No books in the database. Click "Add New Book" to get started!
          </div>
        ) : (
          // Books table
          <table className="w-full">
            {/* Table Header */}
            <thead className="bg-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Cover
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Genre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            {/* Table Body */}
            <tbody className="divide-y divide-gray-200">
              {books.map((book) => (
                <tr key={book.id} className="hover:bg-gray-50">
                  {/* Book ID */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {book.id}
                  </td>

                  {/* Book Cover */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {book.coverUrl ? (
                      <img
                        src={book.coverUrl}
                        alt={book.title}
                        className="h-16 w-12 object-cover rounded"
                      />
                    ) : (
                      <div className="h-16 w-12 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                        No image
                      </div>
                    )}
                  </td>

                  {/* Book Title */}
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {book.title}
                  </td>

                  {/* Author */}
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {book.author}
                  </td>

                  {/* Genre */}
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {book.genre || "N/A"}
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4 text-sm text-gray-900 font-semibold">
                    ${book.price.toFixed(2)}
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded ${
                        book.stock > 10
                          ? "bg-green-100 text-green-800"
                          : book.stock > 0
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {book.stock}
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex gap-2">
                      {/* Edit Button */}
                      <Link
                        href={`/admin/books/edit/${book.id}`}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        Edit
                      </Link>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(book.id, book.title)}
                        className="text-red-600 hover:underline font-medium"
                      >
                        Delete
                      </button>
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
        <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
          <p className="text-blue-900 font-semibold">Total Books</p>
          <p className="text-3xl font-bold text-blue-700">{books.length}</p>
        </div>
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
          <p className="text-green-900 font-semibold">In Stock</p>
          <p className="text-3xl font-bold text-green-700">
            {books.filter((b) => b.stock > 0).length}
          </p>
        </div>
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
          <p className="text-red-900 font-semibold">Out of Stock</p>
          <p className="text-3xl font-bold text-red-700">
            {books.filter((b) => b.stock === 0).length}
          </p>
        </div>
      </div>
    </main>
  );
}