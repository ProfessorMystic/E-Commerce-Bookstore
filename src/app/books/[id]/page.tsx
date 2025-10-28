"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { getBooks, Book } from "@/data/books";
import { toast } from "react-hot-toast";

interface Review {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  user: {
    name: string;
  };
}

export default function BookDetailPage() {
  const params = useParams();
  const { addToCart } = useCart();
  const { data: session } = useSession();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const bookId = parseInt(params?.id as string, 10);

  useEffect(() => {
    const fetchBookData = async () => {
      try {
        const allBooks = await getBooks();
        const foundBook = allBooks.find((b) => b.id === bookId);
        setBook(foundBook || null);

        const reviewsRes = await fetch(`/api/reviews?bookId=${bookId}`);
        if (reviewsRes.ok) {
          const reviewsData = await reviewsRes.json();
          setReviews(reviewsData);
        }
      } catch (err) {
        console.error("Error fetching book data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (bookId) {
      fetchBookData();
    }
  }, [bookId]);

  const handleAddToCart = () => {
    if (book) {
      addToCart({
        id: book.id,
        title: book.title,
        price: book.price,
        quantity: 1,
        image: book.cover,
      });
    }
  };

  const handleWriteReview = () => {
    if (!session) {
      toast.error("Please login or sign up to leave a review.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        <p className="text-center text-gray-600">Book not found</p>
        <Link href="/books" className="text-blue-600 hover:underline block text-center mt-4">
          ← Back to Books
        </Link>
      </div>
    );
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "No ratings";

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-[400px_1fr] gap-8 mb-12">
        <div className="flex justify-center md:justify-start">
          <div className="relative w-full max-w-[300px] aspect-[2/3] bg-white rounded-lg shadow-lg p-4">
            <Image
              src={book.cover}
              alt={book.title}
              fill
              className="object-contain rounded"
            />
          </div>
        </div>

        <div className="bg-[#fef9e7] border-2 border-amber-300 rounded-lg shadow-md p-8 space-y-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-green-800">
            {book.title}
          </h1>
          <p className="text-xl text-gray-800">by {book.author}</p>

          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-green-700">
              ${book.price.toFixed(2)}
            </span>
          </div>

          {book.description && (
            <div className="mt-4">
              <h2 className="text-xl font-semibold mb-2 text-green-800">Description</h2>
              <p className="text-gray-800 leading-relaxed">{book.description}</p>
            </div>
          )}

          <div className="flex items-center gap-2 pt-4">
            <span className="text-lg">⭐ {averageRating}</span>
            <span className="text-gray-700">({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})</span>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-green-700 text-white font-semibold py-3 px-6 rounded-lg
                         hover:bg-green-800 transition shadow-md"
            >
              Add to Cart
            </button>

            {session ? (
              <Link
                href={`/books/${bookId}/review`}
                className="flex-1 bg-orange-500 font-semibold py-3 px-6 rounded-lg
                           hover:bg-orange-600 text-center transition shadow-md !text-white"
              >
                Write a Review
              </Link>
            ) : (
              <button
                onClick={handleWriteReview}
                className="flex-1 bg-orange-500 text-white font-semibold py-3 px-6 rounded-lg
                           hover:bg-orange-600 transition shadow-md"
              >
                Write a Review
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mb-8">
        <Link
          href="/books"
          className="inline-flex items-center gap-2 bg-white text-gray-700 font-semibold
                     py-2 px-6 rounded-lg border-2 border-gray-300 hover:bg-gray-50
                     transition shadow-sm"
        >
          ← Back to Books
        </Link>
      </div>

      <div className="bg-[#fef9e7] border-2 border-amber-300 rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-serif font-bold mb-6 text-green-800">Customer Reviews</h2>

        {reviews.length === 0 ? (
          <p className="text-gray-700 italic">No reviews yet. Be the first to review this book!</p>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-amber-300 pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{review.user.name}</span>
                    <span className="text-yellow-500">{"⭐".repeat(review.rating)}</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-800">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}