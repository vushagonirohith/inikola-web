"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(var(--stroke))] bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/icon.png"
            alt="Inikola logo"
            width={28}
            height={28}
            className="rounded"
            priority
          />
          <span className="text-lg font-semibold tracking-tight">
            Inikola
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link
            href="/products"
            className="text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] transition"
          >
            Products
          </Link>
          <Link
            href="/about"
            className="text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] transition"
          >
            About
          </Link>
          <Link
            href="/technology"
            className="text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] transition"
          >
            Technology
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-[rgb(var(--stroke))] px-4 py-2 hover:bg-black hover:text-white transition"
          >
            Contact
          </Link>
        </nav>

      </div>
    </header>
  );
}
