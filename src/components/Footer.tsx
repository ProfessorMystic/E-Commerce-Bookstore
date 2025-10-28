// src/components/Footer.tsx

export default function Footer() {
  return (
    <footer className="bg-[var(--card-bg)] py-6 mt-6">
      <div className="max-w-7xl mx-auto text-center text-sm">
        <p>
          © {new Date().getFullYear()} E-Commerce Bookstore. All rights reserved.
        </p>
        <p className="mt-2">
          Built with <span className="font-semibold">Next.js</span> +{" "}
          <span className="font-semibold">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
