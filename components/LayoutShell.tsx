"use client";

import { usePathname } from "next/navigation";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isVerificationPage = pathname.startsWith("/report/");

  return (
    <>
      {!isVerificationPage && (
        <header className="border-b border-slate-800 bg-slate-950">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
            <a href="/" className="text-2xl font-bold text-emerald-400">
              Scope3 Mini
            </a>

            <nav className="flex gap-6">
              <a
                href="/dashboard"
                className="text-slate-300 hover:text-emerald-400 transition"
              >
                My Reports
              </a>

              <a
                href="/assessment"
                className="text-slate-300 hover:text-emerald-400 transition"
              >
                New Assessment
              </a>
            </nav>
          </div>
        </header>
      )}

      {children}

      {!isVerificationPage && (
        <footer className="border-t border-slate-700 mt-16">
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 Scope3 Mini • Built by Ghanou
            </p>

            <div className="flex gap-6 text-sm">
              <a
                href="/contact"
                className="text-gray-400 hover:text-green-400 transition"
              >
                Contact
              </a>

              <a
                href="mailto:kherachighanou@gmail.com"
                className="text-gray-400 hover:text-green-400 transition"
              >
                Email
              </a>

              <a
                href="https://t.me/ghanou44"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-400 transition"
              >
                Telegram
              </a>
            </div>
          </div>
        </footer>
      )}
    </>
  );
}