// src/data/books.ts
// Mock book data — now with description field

export type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  cover: string;
  description: string; // ✅ new field
};

// Fake async fetcher
export async function getBooks(): Promise<Book[]> {
  return [
    {
      id: 1,
      title: "1984",
      author: "George Orwell",
      price: 12.99,
      cover: "/books/1984.jpg",
      description:
        "A dystopian novel that delves into totalitarianism, surveillance, and the suppression of individuality.",
    },
    {
      id: 2,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      price: 9.99,
      cover: "/books/pride.jpg",
      description:
        "A timeless romantic comedy about manners, love, and the challenges of social standing in 19th-century England.",
    },
    {
      id: 3,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      price: 11.5,
      cover: "/books/gatsby.jpg",
      description:
        "A story of ambition, love, and tragedy set in the roaring twenties, centered on the enigmatic Jay Gatsby.",
    },
    {
      id: 4,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      price: 10.75,
      cover: "/books/mockingbird.jpg",
      description:
        "A powerful novel about racial injustice and childhood innocence, told through the eyes of young Scout Finch.",
    },
  ];
}
