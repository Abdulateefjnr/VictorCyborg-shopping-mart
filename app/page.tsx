"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useEffect, useState, type FormEvent } from "react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    startTransition(() => {
      setCurrentYear(new Date().getFullYear());
    });
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    console.log("Searching for:", searchQuery);
  };

  const [accountOpen, setAccountOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const productCategories = [
    {
      id: "fashion",
      title: "Fashion",
      subtitle: "Discover your everyday essentials",
      products: [
        {
          name: "Classic White Hoodie",
          image: "/products/hoodie-white.png",
          description: "Comfortable everyday cotton hoodie.",
          price: "$29.99",
          color: "#E2E8F0",
        },
        {
          name: "Premium Blue Hoodie",
          image: "/products/hoodie-blue.png",
          description: "Premium comfort with modern styling.",
          price: "$34.99",
          color: "#0891B2",
        },
        {
          name: "Classic Grey Hoodie",
          image: "/products/hoodie-grey.png",
          description: "Relaxed fit for everyday wear.",
          price: "$29.99",
          color: "#64748B",
        },
        {
          name: "Wireless Headphones",
          image: "/products/headphones.png",
          description: "Premium sound with modern comfort.",
          price: "$79.99",
          color: "#7C3AED",
        },
      ],
    },
    {
      id: "tech",
      title: "Tech",
      subtitle: "Upgrade your everyday tech",
      products: [
        {
          name: "Smart Watch",
          image: "/products/smart-watch.png",
          description: "Stay connected wherever you go.",
          price: "$59.99",
          color: "#047857",
        },
        {
          name: "Wireless Earbuds",
          image: "/products/earbuds.png",
          description: "Crystal-clear sound without limits.",
          price: "$39.99",
          color: "#6366F1",
        },
        {
          name: "Modern Table Lamp",
          image: "/products/lamp.png",
          description: "Beautiful lighting for your space.",
          price: "$24.99",
          color: "#D97706",
        },
        {
          name: "Luxury Wall Clock",
          image: "/products/clock.png",
          description: "Timeless design for modern living.",
          price: "$24.99",
          color: "#475569",
        },
      ],
    },
    {
      id: "home",
      title: "Home",
      subtitle: "Bring comfort and style into your space",
      products: [
        {
          name: "Decorative Vase",
          image: "/products/vase.png",
          description: "Minimal elegance for your home.",
          price: "$19.99",
          color: "#0D9488",
        },
        {
          name: "Classic White Hoodie",
          image: "/products/hoodie-white.png",
          description: "Soft cotton comfort for everyday wear.",
          price: "$29.99",
          color: "#E2E8F0",
        },
        {
          name: "Premium Skincare",
          image: "/products/skincare.png",
          description: "Give your skin the care it deserves.",
          price: "$39.99",
          color: "#DB2777",
        },
        {
          name: "Smart Watch",
          image: "/products/smart-watch.png",
          description: "Smart technology for everyday living.",
          price: "$59.99",
          color: "#047857",
        },
      ],
    },
    {
      id: "beauty",
      title: "Beauty",
      subtitle: "Little luxuries for everyday living",
      products: [
        {
          name: "Premium Skincare",
          image: "/products/skincare.png",
          description: "Give your skin the care it deserves.",
          price: "$39.99",
          color: "#DB2777",
        },
        {
          name: "Luxury Beauty Set",
          image: "/products/beauty-set.png",
          description: "Your complete beauty essentials.",
          price: "$49.99",
          color: "#9333EA",
        },
        {
          name: "Signature Perfume",
          image: "/products/perfume.png",
          description: "An unforgettable luxury fragrance.",
          price: "$59.99",
          color: "#B45309",
        },
        {
          name: "Decorative Vase",
          image: "/products/vase.png",
          description: "A touch of elegance for your lifestyle.",
          price: "$19.99",
          color: "#0D9488",
        },
      ],
    },
  ];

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

            {/* Account & Cart Dropdowns */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* ACCOUNT DROPDOWN */}
              <div className="relative">
                <button
                  onClick={() => {
                    setAccountOpen(!accountOpen);
                    setCartOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#047857] hover:bg-[#ECFDF5] transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>

                  <span className="hidden sm:inline">Account</span>

                  <svg
                    className={`w-3.5 h-3.5 transition-transform ${accountOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m6 9 6 6 6-6"
                    />
                  </svg>
                </button>

                {accountOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50">
                    <div className="px-3 py-3 border-b border-slate-100 mb-2">
                      <p className="text-sm font-bold text-slate-900">
                        My Account
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Manage your profile and orders
                      </p>
                    </div>

                    <Link
                      href="/auth/login"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.1a7.5 7.5 0 0115 0"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          Sign in / Sign up
                        </span>
                        <span className="text-xs text-slate-500">
                          Access your account
                        </span>
                      </span>
                    </Link>

                    <Link
                      href="/account"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          My Profile
                        </span>
                        <span className="text-xs text-slate-500">
                          Personal information
                        </span>
                      </span>
                    </Link>

                    <Link
                      href="/wishlist"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 00-.1-7.8z"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          Wishlist
                        </span>
                        <span className="text-xs text-slate-500">
                          Your saved products
                        </span>
                      </span>
                    </Link>

                    <Link
                      href="/orders"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 7h18M5 7l1 13h12l1-13M9 7V5a3 3 0 014-4 3 3 0 013 4v2"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          Track Orders
                        </span>
                        <span className="text-xs text-slate-500">
                          Check your order status
                        </span>
                      </span>
                    </Link>
                  </div>
                )}
              </div>

              {/* CART / SHOPPING DROPDOWN */}
              <div className="relative">
                <button
                  onClick={() => {
                    setCartOpen(!cartOpen);
                    setAccountOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#047857] hover:bg-[#ECFDF5] transition-colors"
                >
                  <div className="relative">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272"
                      />
                    </svg>
                    <span className="absolute -top-2 -right-2 bg-[#047857] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      2
                    </span>
                  </div>

                  <span className="hidden sm:inline">Shopping</span>

                  <svg
                    className={`w-3.5 h-3.5 transition-transform ${cartOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m6 9 6 6 6-6"
                    />
                  </svg>
                </button>

                {cartOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50">
                    <div className="px-3 py-3 border-b border-slate-100 mb-2">
                      <p className="text-sm font-bold text-slate-900">
                        Shopping
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Explore and shop with ease
                      </p>
                    </div>

                    <Link
                      href="/"
                      onClick={() => setCartOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m3 10 9-7 9 7v10a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1z"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          Home
                        </span>
                        <span className="text-xs text-slate-500">
                          Back to homepage
                        </span>
                      </span>
                    </Link>

                    <Link
                      href="/shop"
                      onClick={() => setCartOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          Shop / Categories
                        </span>
                        <span className="text-xs text-slate-500">
                          Browse all products
                        </span>
                      </span>
                    </Link>

                    <Link
                      href="/cart"
                      onClick={() => setCartOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218l2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          My Cart
                        </span>
                        <span className="text-xs text-slate-500">
                          Review your items
                        </span>
                      </span>
                    </Link>

                    <Link
                      href="/checkout"
                      onClick={() => setCartOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ECFDF5] group transition"
                    >
                      <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100">
                        <svg
                          className="w-5 h-5 text-slate-600 group-hover:text-[#047857]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 4h16v16H4zM8 9h8M8 13h5"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          Checkout
                        </span>
                        <span className="text-xs text-slate-500">
                          Complete your purchase
                        </span>
                      </span>
                    </Link>
                  </div>
                )}
              </div>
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

        {/* Product Category Collections */}
        <div className="mt-12 space-y-16">
          {productCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-44"
            >
              {/* Section Heading */}
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#047857]">
                    Explore our collection
                  </p>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                    {category.title}
                  </h2>

                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    {category.subtitle}
                  </p>
                </div>

                <Link
                  href={`#${category.id}`}
                  className="shrink-0 text-xs sm:text-sm font-semibold text-[#047857] hover:text-[#065F46]"
                >
                  View all →
                </Link>
              </div>

              {/* Collection Container */}
              <div className="rounded-[28px] bg-[#F5F7F7] border border-white p-3 sm:p-6 lg:p-8">
                {/* Four Column Product Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-6">
                  {category.products.map((product, index) => {
                    const featured = index % 2 === 1;

                    return (
                      <div
                        key={product.name}
                        className="group relative isolate flex flex-col items-center pt-2 pb-5 transition-transform duration-500 hover:-translate-y-2"
                      >
                        {/* Card Background */}
                        <div
                          style={{
                            backgroundColor: featured
                              ? product.color
                              : "#FFFFFF",
                          }}
                          className={`absolute inset-x-0 top-[95px] sm:top-[110px] bottom-0 -z-10 rounded-2xl transition-all duration-500 ${
                            featured
                              ? "shadow-xl shadow-black/10"
                              : "shadow-sm group-hover:shadow-lg"
                          }`}
                        />

                        {/* Floating Product Image */}
                        <div className="relative w-full h-[155px] sm:h-[190px] xl:h-[230px]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            unoptimized
                            loading={
                              product.image === "/products/clock.png"
                                ? "eager"
                                : "lazy"
                            }
                            sizes="(max-width: 1024px) 50vw, 25vw"
                            className="object-contain p-3 sm:p-5 drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2"
                          />
                        </div>

                        {/* Product Information */}
                        <div className="flex flex-1 flex-col items-center w-full px-3 sm:px-4 text-center">
                          {/* Product Name */}
                          <h3
                            className={`text-sm sm:text-base font-extrabold leading-tight ${
                              featured ? "text-white" : "text-[#0F172A]"
                            }`}
                          >
                            {product.name}
                          </h3>

                          {/* Description */}
                          <p
                            className={`mt-2 text-[10px] sm:text-xs leading-relaxed min-h-[36px] ${
                              featured ? "text-white/90" : "text-slate-500"
                            }`}
                          >
                            {product.description}
                          </p>

                          {/* Product Price */}
                          <p
                            className={`mt-3 mb-4 text-lg sm:text-xl font-extrabold ${
                              featured ? "text-white" : "text-[#0F172A]"
                            }`}
                          >
                            {product.price}
                          </p>

                          {/* Add to Cart */}
                          <button
                            type="button"
                            className={`mt-auto w-full sm:w-auto rounded-full px-3 sm:px-6 py-2.5 text-[9px] sm:text-[11px] font-bold tracking-wide transition-all duration-300 active:scale-95 hover:scale-105 ${
                              featured
                                ? "bg-white text-[#0F172A] hover:bg-slate-100"
                                : "bg-[#047857] text-white hover:bg-[#065F46]"
                            }`}
                          >
                            ADD TO CART
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Trending Products */}

        <section id="collections" className="mt-12 sm:mt-16">
          {/* Section Heading */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                Trending Products
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Discover our popular picks.
              </p>
            </div>

            <Link
              href="/products"
              className="text-xs sm:text-sm font-semibold text-[#047857] hover:text-[#065F46]"
            >
              View all →
            </Link>
          </div>

          {/* Four Mixed Products */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-6">
            {productCategories.slice(0, 4).map((category) => {
              const product = category.products[0];

              if (!product) return null;

              return (
                <div
                  key={product.name}
                  className="group relative isolate flex flex-col items-center pt-2 pb-5 transition-transform duration-500 hover:-translate-y-2"
                >
                  {/* Card Background */}

                  {/* Card Background */}
                  <div
                    style={{
                      backgroundColor: [
                        "#E8F1FF", // Soft blue
                        "#E9F7EF", // Soft green
                        "#FFF1E6", // Soft peach
                        "#F5EAFE", // Soft purple
                      ][productCategories.indexOf(category) % 4],
                    }}
                    className="absolute inset-x-0 top-[95px] sm:top-[110px] bottom-0 -z-10 rounded-2xl transition-all duration-500 shadow-sm group-hover:shadow-lg"
                  />

                  {/* Floating Product Image */}
                  <div className="relative w-full h-[155px] sm:h-[190px] xl:h-[230px]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-3 sm:p-5 drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2"
                    />
                  </div>

                  {/* Product Information */}
                  <div className="flex flex-1 flex-col items-center w-full px-3 sm:px-4 text-center">
                    {/* Product Name */}
                    <h3 className="text-sm sm:text-base font-extrabold leading-tight text-[#0F172A]">
                      {product.name}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-[10px] sm:text-xs leading-relaxed min-h-[36px] text-slate-500">
                      {product.description}
                    </p>

                    {/* Product Price */}
                    <p className="mt-3 mb-4 text-lg sm:text-xl font-extrabold text-[#0F172A]">
                      {product.price}
                    </p>

                    {/* Add to Cart */}
                    <button
                      type="button"
                      className="mt-auto w-full sm:w-auto rounded-full px-3 sm:px-6 py-2.5 text-[9px] sm:text-[11px] font-bold tracking-wide transition-all duration-300 active:scale-95 hover:scale-105 bg-[#047857] text-white hover:bg-[#065F46]"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <footer className="bg-neutral-950 text-neutral-300 border-t border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
              {/* Brand Column (Takes up 2 columns on large screens) */}
              <div className="lg:col-span-2 space-y-4">
                <Link href="/" className="flex items-center gap-3">
                  <img
                    src="/logo.png"
                    alt="Victorcyborg Mart"
                    className="h-8 w-auto brightness-0 invert"
                  />
                  <span className="text-xl font-bold tracking-tight text-white">
                    Victorcyborg Mart
                  </span>
                </Link>
                <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
                  Smart shopping. Better choices. Discover quality everyday
                  essentials across fashion, tech, home, and beauty.
                </p>

                {/* Newsletter Signup */}
                <div className="pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white mb-2">
                    Get 10% off your first order
                  </p>
                  <form className="flex max-w-sm gap-2">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      required
                      className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:border-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors shrink-0"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>
              </div>

              {/* Categories Column */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                  Categories
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/collections/fashion"
                      className="hover:text-white transition-colors"
                    >
                      Fashion
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/collections/tech"
                      className="hover:text-white transition-colors"
                    >
                      Tech
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/collections/home"
                      className="hover:text-white transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/collections/beauty"
                      className="hover:text-white transition-colors"
                    >
                      Beauty
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/new-arrivals"
                      className="hover:text-white transition-colors"
                    >
                      New Arrivals
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Company Column */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                  Company
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/about"
                      className="hover:text-white transition-colors"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/collections"
                      className="hover:text-white transition-colors"
                    >
                      Collections
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-white transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/careers"
                      className="hover:text-white transition-colors"
                    >
                      Careers
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Customer Care Column */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                  Support
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/faq"
                      className="hover:text-white transition-colors"
                    >
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shipping"
                      className="hover:text-white transition-colors"
                    >
                      Shipping & Returns
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/track-order"
                      className="hover:text-white transition-colors"
                    >
                      Track Order
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="hover:text-white transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms"
                      className="hover:text-white transition-colors"
                    >
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-14 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
              <p>
                © {currentYear ?? ""} Victorcyborg Mart. All rights reserved.
              </p>

              {/* Payment Badges */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Visa */}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 text-sm">
                  <svg
                    className="w-6 h-4 text-neutral-200"
                    viewBox="0 0 36 12"
                    fill="currentColor"
                  >
                    <path d="M13.5 11.6L15.3 0.4H18.2L16.4 11.6H13.5ZM26.8 0.7C26.2 0.5 25.3 0.2 24.2 0.2C21.3 0.2 19.3 1.7 19.3 3.9C19.3 5.5 20.8 6.4 21.9 7C23 7.5 23.4 7.9 23.4 8.4C23.4 9.1 22.5 9.5 21.7 9.5C20.5 9.5 19.9 9.3 18.9 8.9L18.5 8.7L18.1 11.2C18.8 11.5 20.1 11.8 21.4 11.8C24.5 11.8 26.5 10.3 26.5 8C26.5 6.7 25.7 5.7 24 4.9C23 4.4 22.3 4 22.3 3.5C22.3 3 22.9 2.5 24 2.5C24.9 2.5 25.6 2.7 26.1 2.9L26.4 3L26.8 0.7ZM34.1 0.4H31.8C31.1 0.4 30.6 0.6 30.3 1.3L26 11.6H29.1L29.7 9.9H33.5L33.9 11.6H36.6L34.1 0.4ZM30.5 7.6C30.8 6.9 31.8 4.2 31.8 4.2C31.8 4.2 32.1 3.5 32.2 3L32.4 4.1C32.4 4.1 33 7 33.1 7.6H30.5ZM11.1 0.4L8.2 8.1L7.9 6.5C7.4 4.7 5.7 2.8 3.8 1.8L6.4 11.6H9.5L14.2 0.4H11.1Z" />
                    <path d="M5.5 0.4H0.7L0.6 0.6C4.4 1.6 6.9 3.9 7.9 6.5L6.8 1.3C6.6 0.6 6.1 0.4 5.5 0.4Z" />
                  </svg>
                  Visa
                </span>

                {/* Mastercard */}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 text-sm">
                  <svg className="w-5 h-4" viewBox="0 0 24 16" fill="none">
                    <circle cx="8.5" cy="8" r="6.5" fill="#EB001B" />
                    <circle
                      cx="15.5"
                      cy="8"
                      r="6.5"
                      fill="#F79E1B"
                      fillOpacity="0.85"
                    />
                  </svg>
                  Mastercard
                </span>

                {/* PayPal */}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 text-sm">
                  <svg
                    className="w-4 h-4 text-[#0079C1]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" />
                  </svg>
                  PayPal
                </span>

                {/* Apple Pay */}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 text-sm">
                  <svg
                    className="w-4 h-4 text-neutral-200"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-1.01 2.96 1.07.08 2.16-.52 2.83-1.33z" />
                  </svg>
                  Apple Pay
                </span>
              </div>
            </div>
          </div>
        </footer>
    </div>
  );
}
