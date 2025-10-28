// Reusable styled section heading
// Keeps a consistent look across "Our Collection", "Features", etc.

type SectionTitleProps = {
  children: React.ReactNode;
};

export default function SectionTitle({ children }: SectionTitleProps) {
  return (
    <div className="flex justify-center mb-8">
      <h2
        className="inline-block bg-[var(--card-bg)] border border-amber-200
                   shadow-md rounded-lg px-6 py-3
                   text-3xl md:text-4xl font-serif font-bold text-[var(--foreground)]"
      >
        {children}
      </h2>
    </div>
  );
}
