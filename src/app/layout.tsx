// src/app/layout.tsx
import "./globals.css";
import Link from "next/link";
import AuthNav from "@/components/AuthNav";
import NavLink from "@/components/NavLink";

export const metadata = {
  title: "Clear Ground Verify",
  description: "Modern tenant & broker background checks",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[radial-gradient(1200px_800px_at_50%_-200px,#f3f4f6_10%,white_60%)] text-zinc-900 antialiased flex flex-col">

        {/* HEADER */}
        <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">

            {/* LOGO + BRAND */}
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/logo1.png"
                alt="Clear Ground Verify logo"
                className="h-12 w-12 object-contain"
              />
              <span className="font-semibold tracking-tight text-lg text-zinc-800">
                Clear Ground Verify
              </span>
            </Link>

            {/* NAV */}
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <NavLink href="/how-it-works">How it works</NavLink>
              <NavLink href="/pricing">Pricing</NavLink>
              <NavLink href="/faq">FAQ</NavLink>
              <NavLink href="/contact">Contact</NavLink>
            </nav>

            {/* AUTH */}
            <AuthNav />
          </div>
        </header>

        {/* MAIN */}
        <main className="container mx-auto max-w-7xl flex-1 px-6 py-12">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="border-t border-zinc-200/70">
          <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-zinc-600 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>© {new Date().getFullYear()} Clear Ground Verify</div>
            <div className="flex gap-6">
              <Link href="/faq" className="hover:text-brand-600 transition-colors">FAQ</Link>
              <Link href="/privacy" className="hover:text-brand-600 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-brand-600 transition-colors">Terms</Link>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}