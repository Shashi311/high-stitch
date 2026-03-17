"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#0D3B2E] text-white">
      <nav className="relative max-w-7xl mx-auto px-8 py-5 flex items-center justify-between min-h-[80px]">

        <div className="hidden md:flex gap-8 text-sm tracking-wide flex-1">
          <Link href="#features" className="hover:opacity-80">
            {/* FEATURES */}
          </Link>
          <Link href="#pricing" className="hover:opacity-80">
            {/* PRICING */}
          </Link>
          <Link href="#contact" className="hover:opacity-80">
            {/* CONTACT */}
          </Link>
        </div>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 block">
          <Image
            src="/assets/landing/logo.svg"
            alt="Highstitch"
            width={200}
            height={100}
          />
        </div>

        <div className="flex-1" />

      </nav>
    </header>
  );
}
