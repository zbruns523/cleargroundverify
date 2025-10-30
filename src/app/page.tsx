export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Welcome to Clear Ground Verify
      </h1>

      {/* 👇 Tailwind test line (this is JSX) */}
      <p className="text-red-500 mt-4">
        If this text is red, Tailwind is working ✅
      </p>

      <p className="text-gray-600 mt-2">
        This simple page helps confirm your Tailwind and Next.js setup.
      </p>
    </main>
  );
}
