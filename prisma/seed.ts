import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // ✅ Create an admin user
  const adminPassword = await bcrypt.hash("admin123", 10); // change later!
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@example.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // ✅ Seed mainstream novels
  await prisma.book.createMany({
    data: [
      {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 14.99,
        stock: 25,
        genre: "Classic Literature",
        description: "A tragic story of wealth, love, and the American Dream set in the Jazz Age.",
        coverUrl: "https://example.com/gatsby.jpg",
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: 12.99,
        stock: 30,
        genre: "Classic Literature",
        description: "A timeless novel exploring racial injustice and moral growth in the American South.",
        coverUrl: "https://example.com/mockingbird.jpg",
      },
      {
        title: "1984",
        author: "George Orwell",
        price: 15.99,
        stock: 20,
        genre: "Dystopian",
        description: "A chilling depiction of a totalitarian regime and the dangers of surveillance.",
        coverUrl: "https://example.com/1984.jpg",
      },
      {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        price: 19.99,
        stock: 18,
        genre: "Fantasy",
        description: "Bilbo Baggins embarks on a grand adventure in this beloved fantasy classic.",
        coverUrl: "https://example.com/hobbit.jpg",
      },
      {
        title: "Harry Potter and the Sorcerer’s Stone",
        author: "J.K. Rowling",
        price: 24.99,
        stock: 40,
        genre: "Fantasy",
        description: "The first book in the world-famous Harry Potter series of magic and friendship.",
        coverUrl: "https://example.com/harrypotter1.jpg",
      },
    ],
  });
}

main()
  .then(() => {
    console.log("✅ Database seeded successfully!");
  })
  .catch((e) => {
    console.error("❌ Seeding error:", e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
