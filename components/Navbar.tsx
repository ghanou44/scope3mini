'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Globe, ArrowRight, Menu, X } from 'lucide-react';
import Link from "next/link";
import {
  SignInButton,
  UserButton,
  Show,
  useUser,
} from "@clerk/nextjs";

export default function Navbar() {
  const pathname = usePathname();
  const { isSignedIn } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  // Consolidated global navigation menu items across all routes
const publicLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/#features" },
  { name: "Methodology", href: "/#methodology" },
  { name: "Contact", href: "/contact" },
];

const appLinks = [
  { name: "Reports", href: "/dashboard" },
  { name: "New Assessment", href: "/assessment" },
  { name: "Company Profile", href: "/dashboard/profile" },
];

const navLinks = isSignedIn ? appLinks : publicLinks;
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-900/80 bg-slate-950/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Left Side: Consolidated Brand Identity Logo */}
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
              <Globe className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">
              Scope3 <span className="text-emerald-400">Mini</span>
            </span>
          </Link>

          {/* Right Side: Integrated Links, Log In, and Button Context Matrix */}
          <div className="hidden md:flex items-center gap-8">
            {/* Standard Page Navigation Layout Array */}
            <div className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                <Link
  key={link.name}
  href={link.href}
  className={`text-sm font-medium transition-colors hover:text-white ${
    isActive ? "text-emerald-400 font-semibold" : "text-slate-400"
  }`}
>
  {link.name}
</Link>
                );
              })}
            </div>

            {/* Actions Action Matrix: Log In link and Primary CTA */}
            <div className="flex items-center gap-6 border-l border-slate-900 pl-6">

              <Show when="signed-out">
  <SignInButton mode="modal">
    <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
      Log In
    </button>
  </SignInButton>
</Show>

<Show when="signed-in">
<UserButton />
</Show>
              
              {(!isSignedIn || pathname !== "/assessment") && (
  <Link
    href={isSignedIn ? "/assessment" : "/"}
    className="group flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/5"
  >
    <span>
      {isSignedIn ? "+ New Assessment" : "Start Free"}
    </span>

    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
  </Link>
)}
            </div>
          </div>

          {/* Mobile Controller Actions Trigger Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Responsive Mobile Drawer Submenu Overlays */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-900 bg-slate-950 px-4 pt-2 pb-6 space-y-1.5 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => {
            const isActive =
  pathname === link.href ||
  (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-xl text-base font-medium transition-colors ${
                  isActive ? 'bg-slate-900/80 text-emerald-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          {/* Mobile Separator Line and Secondary Menu items */}
          <div className="pt-4 mt-2 border-t border-slate-900 px-3 space-y-4">
           <Show when="signed-out">
  <SignInButton mode="modal">
    <button
      onClick={() => setIsOpen(false)}
      className="block w-full text-center py-1 text-base font-medium text-slate-400 hover:text-white transition-colors"
    >
      Log In
    </button>
  </SignInButton>
</Show>

<Show when="signed-in">
  <div className="flex justify-center">
    <UserButton />
  </div>
</Show>
           {(!isSignedIn || pathname !== "/assessment") && (
  <Link
    href={isSignedIn ? "/assessment" : "/"}
    onClick={() => setIsOpen(false)}
    className="flex w-full items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-400 text-slate-950 font-bold text-sm"
  >
    <span>
      {isSignedIn ? "+ New Assessment" : "Start Free"}
    </span>

    <ArrowRight className="w-4 h-4" />
  </Link>
)}
          </div>
        </div>
      )}
    </nav>
  );
}