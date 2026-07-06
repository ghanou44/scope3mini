"use client";

import Link from "next/link";
import { UserButton, SignInButton, useUser } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isSignedIn } = useUser();

  return (
    /* Background changes to light-glass on light theme, and dark-glass on dark theme */
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-2xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl shadow-2xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300 transition"
        >
          🌍 Scope3 Mini
        </Link>

       {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={`transition ${
              pathname === "/" 
                ? "text-green-600 dark:text-green-400 font-semibold" 
                : "text-slate-900 dark:text-white hover:text-green-600 dark:hover:text-green-400"
            }`}
          >
            Home
          </Link>

          <Link
            href="/assessment"
            className={`transition ${
              pathname === "/assessment" 
                ? "text-green-600 dark:text-green-400 font-semibold" 
                : "text-slate-900 dark:text-white hover:text-green-600 dark:hover:text-green-400"
            }`}
          >
            Assessment
          </Link>

          <Link
            href="/contact"
            className={`transition ${
              pathname === "/contact" 
                ? "text-green-600 dark:text-green-400 font-semibold" 
                : "text-slate-900 dark:text-white hover:text-green-600 dark:hover:text-green-400"
            }`}
          >
            Contact
          </Link>

          <div className="flex items-center gap-3"> 
            {isSignedIn ? (
              <UserButton />
            ) : (
              <SignInButton mode="modal">
                <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-medium text-slate-900 transition">
                  Sign In
                </button>
              </SignInButton>
            )}
          </div>
        </div>

        {/* MOBILE MENU BUTTONS */}
        <div className="flex items-center gap-4 md:hidden">
          {isSignedIn && <UserButton />}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-slate-800 dark:text-white focus:outline-none"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

      </div>

      {/* MOBILE DROPDOWN MENU */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-b-2xl">
          <div className="flex flex-col p-6 space-y-5">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={`transition ${pathname === "/" ? "text-green-600 dark:text-green-400 font-semibold" : "text-slate-600 dark:text-gray-300"}`}
            >
              Home
            </Link>

            <Link
              href="/assessment"
              onClick={() => setMenuOpen(false)}
              className={`transition ${pathname === "/assessment" ? "text-green-600 dark:text-green-400 font-semibold" : "text-slate-600 dark:text-gray-300"}`}
            >
              Assessment
            </Link>

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className={`transition ${pathname === "/contact" ? "text-green-600 dark:text-green-400 font-semibold" : "text-slate-600 dark:text-gray-300"}`}
            >
              Contact
            </Link>

            {!isSignedIn && (
              <SignInButton mode="modal">
                <button className="bg-green-500 hover:bg-green-600 text-slate-900 rounded-xl py-3 font-semibold transition w-full">
                  Sign In
                </button>
              </SignInButton>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}