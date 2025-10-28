// src/app/layout.tsx

// ---------------- GLOBAL IMPORTS ----------------
import "./globals.css";
import type { Metadata } from "next";
import { Merriweather, Inter } from "next/font/google";

// Import CartProvider (global cart state)
import { CartProvider } from "@/context/CartContext";

// Import NavBar & Footer components
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

// ✅ Import Providers (SessionProvider wrapper)
import Providers from "./providers";

// ---------------- FONT CONFIG ----------------
const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

// ---------------- PAGE METADATA ----------------
export const metadata: Metadata = {
  title: "E-Commerce Bookstore",
  description: "A modern online bookstore built with Next.js and Tailwind CSS",
};

// ---------------- ROOT LAYOUT ----------------
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${merriweather.variable} ${inter.variable}`}
    >
      <body className="font-sans flex flex-col min-h-screen">
        {/* ✅ Wrap the app with NextAuth SessionProvider */}
        <Providers>
          {/* ✅ Provide cart state to entire app */}
          <CartProvider>
            {/* ✅ NavBar always on top */}
            <NavBar />

            {/* ✅ Page content */}
            <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10">
              {children}
            </main>

            {/* ✅ Footer always at bottom */}
            <Footer />

          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
