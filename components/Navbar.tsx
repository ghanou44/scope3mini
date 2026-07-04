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
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          href="/"
          className="text-2xl font-bold text-green-400 hover:text-green-300 transition"
        >
          🌍 Scope3 Mini
        </Link>

<div className="hidden md:flex items-center gap-8">
        

          <Link
  href="/"
  className={`transition ${
    pathname === "/"
      ? "text-green-400 font-semibold"
      : "text-gray-300 hover:text-green-400"
  }`}
>
  Home
</Link>

          <Link
  href="/assessment"
  className={`transition ${
    pathname === "/assessment"
      ? "text-green-400 font-semibold"
      : "text-gray-300 hover:text-green-400"
  }`}
>
  Assessment
</Link>

         <Link
  href="/contact"
  className={`transition ${
    pathname === "/contact"
      ? "text-green-400 font-semibold"
      : "text-gray-300 hover:text-green-400"
  }`}
>
  Contact
</Link>
      <div className="flex items-center gap-3"> 

  {isSignedIn ? (
    <UserButton />
  ) : (
    <SignInButton mode="modal">
      <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-medium">
        Sign In
      </button>
    </SignInButton>
  )}
</div>
<button
  onClick={() => setMenuOpen(!menuOpen)}
  className="md:hidden text-white"
>
  {menuOpen ? <X size={28} /> : <Menu size={28} />}
</button>
</div>

      </div>
      {menuOpen && (
  <div className="md:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur-xl">

    <div className="flex flex-col p-6 space-y-5">

      <Link
        href="/"
        onClick={() => setMenuOpen(false)}
        className="text-gray-300 hover:text-green-400"
      >
        Home
      </Link>

      <Link
        href="/assessment"
        onClick={() => setMenuOpen(false)}
        className="text-gray-300 hover:text-green-400"
      >
        Assessment
      </Link>

      <Link
        href="/contact"
        onClick={() => setMenuOpen(false)}
        className="text-gray-300 hover:text-green-400"
      >
        Contact
      </Link>

      {!isSignedIn && (
        <SignInButton mode="modal">
          <button className="bg-green-500 hover:bg-green-600 rounded-xl py-3 font-semibold">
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