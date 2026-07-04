"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          href="/"
          className="text-2xl font-bold text-green-400"
        >
          🌍 Scope3 Mini
        </Link>

        <div className="flex gap-6 text-gray-300">

          <Link
            href="/"
            className="hover:text-green-400 transition"
          >
            Home
          </Link>

          <Link
            href="/assessment"
            className="hover:text-green-400 transition"
          >
            Assessment
          </Link>

          <Link
            href="/contact"
            className="hover:text-green-400 transition"
          >
            Contact
          </Link>

        </div>

      </div>
    </nav>
  );
}