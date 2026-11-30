"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 p-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">
            Відчуття.Тиші
          </span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link href="/" className="text-sm font-medium hover:underline">
            Home
          </Link>
          <Link href="/songs" className="text-sm font-medium hover:underline">
            Songs
          </Link>
          <Link
            href="https://www.facebook.com/sensilence"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium hover:underline"
          >
            Facebook
          </Link>
          <Link
            href="https://www.instagram.com/sensilence/"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium hover:underline"
          >
            Instagram
          </Link>
        </nav>
      </div>
    </header>
  );
}
