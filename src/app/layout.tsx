import "./globals.css";
import Link from "next/link";
import AuthNav from "@/components/AuthNav";

export const metadata = {
  title: "Clear Ground Verify",
  description: "Modern tenant & broker background checks",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[radial-gradient(1200px_800px_at_50%_-200px,#f3f4f6_10%,white_60%)] text-zinc-900 antialiased flex flex-col">
        <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-black" />
              <span className="font-semibold tracking-tight text-lg">Clear Ground Verify</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/how-it-works" className="hover:opacity-80">How it works</Link>
              <Link href="/pricing" className="hover:opacity-80">Pricing</Link>
              <Link href="/faq" className="hover:opacity-80">FAQ</Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition bg-black text-white hover:bg-zinc-800"
              >
                Contact
              </Link>
            </nav>

            <AuthNav />
          </div>
        </header>

        <main className="container mx-auto max-w-7xl flex-1 px-6 py-12">
          {children}
        </main>

        <footer className="border-t border-zinc-200/70">
          <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-zinc-600 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>© {new Date().getFullYear()} Clear Ground Verify</div>
            <div className="flex gap-6">
              <Link href="/faq" className="hover:opacity-80">FAQ</Link>
              <Link href="/privacy" className="hover:opacity-80">Privacy</Link>
              <Link href="/terms" className="hover:opacity-80">Terms</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}