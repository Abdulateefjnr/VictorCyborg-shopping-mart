"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    console.log("Searching for:", searchQuery);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
          <div className="flex items-center justify-between gap-4 md:gap-8">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex shrink-0 items-center"
              aria-label="Victorcyborg Mart home"
            >
              <Image
                src="/logo.png"
                alt="Victorcyborg Mart"
                width={2172}
                height={724}
                priority
                className="h-9 sm:h-10 w-auto"
              />
            </Link>

            {/* Desktop Search Bar */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-2xl items-center gap-2"
            >
              <div className="relative flex-1">
                <svg
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                  />
                </svg>

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands and categories..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20 transition-all"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>
            </form>

            {/* Account & Cart */}
            <div className="flex items-center gap-2 sm:gap-5 shrink-0">
              {/* Account */}
              <Link
                href="/account"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#047857] hover:bg-[#ECFDF5] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>

                <span className="hidden sm:inline">Account</span>
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#047857] hover:bg-[#ECFDF5] transition-colors"
              >
                <div className="relative">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                    />
                  </svg>

                  <span className="absolute -top-2 -right-2 bg-[#047857] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    2
                  </span>
                </div>

                <span className="hidden sm:inline">Cart</span>
              </Link>
            </div>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="mt-3 flex md:hidden gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, brands and categories..."
              className="flex-1 px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20"
            />

            <button
              type="submit"
              className="px-4 py-2 bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold uppercase rounded-lg transition-colors"
            >
              Search
            </button>
          </form>

          {/* Category Navigation */}
          <nav className="flex items-center gap-6 pt-3 mt-3 border-t border-slate-100 text-xs sm:text-sm font-medium text-slate-500 overflow-x-auto">
            <Link
              href="#shop"
              className="hover:text-[#047857] transition-colors shrink-0"
            >
              Shop
            </Link>

            <Link
              href="#new-arrivals"
              className="hover:text-[#047857] transition-colors shrink-0"
            >
              New arrivals
            </Link>

            <Link
              href="#collections"
              className="hover:text-[#047857] transition-colors shrink-0"
            >
              Collections
            </Link>

            <Link
              href="#about"
              className="hover:text-[#047857] transition-colors shrink-0"
            >
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF4] to-[#D1FAE5] border border-[#A7F3D0]/70 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-sm">
          {/* Decorative Accent */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-lg relative z-10">
            <p className="text-xs font-bold tracking-wider text-[#047857] uppercase mb-3">
              SMART SHOPPING. BETTER CHOICES.
            </p>

            <h1 className="text-4xl md:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              Find your next
              <br />
              everyday favourite.
            </h1>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-md">
              Discover quality products, explore exciting collections and enjoy
              smarter shopping every day.
            </p>

            <Link
              href="#shop"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-[#047857] hover:bg-[#065F46] text-white text-sm font-bold rounded-lg shadow-md shadow-emerald-900/10 transition-all hover:-translate-y-0.5"
            >
              Shop Now
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Hero Image */}
          <div className="relative z-10 w-full sm:w-80 md:w-[420px] aspect-video bg-[#B8E6DF] border border-white/80 rounded-2xl shrink-0 shadow-md overflow-hidden">
            <Image
              src="/hero.png"
              alt="Featured Victorcyborg Mart product"
              width={1408}
              height={768}
              priority
              className="w-full h-full object-cover object-center rounded-2xl"
            />
          </div>
        </section>

        {/* Shop by Category */}
        <section id="shop" className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#0F172A]">
              Shop by category
            </h2>

            <Link
              href="#collections"
              className="text-sm font-semibold text-[#047857] hover:text-[#065F46]"
            >
              View all →
            </Link>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {["Fashion", "Tech", "Home", "Beauty"].map((category) => (
              <Link
                key={category}
                href={`#${category.toLowerCase()}`}
                className="group flex items-center justify-between p-5 bg-white border border-[#E2E8F0] rounded-xl hover:border-[#10B981] hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <span className="text-sm font-semibold text-slate-800 group-hover:text-[#047857]">
                  {category}
                </span>

                <span className="text-slate-400 group-hover:text-[#047857] group-hover:translate-x-1 transition-all">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
