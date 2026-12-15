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
      </main>
    </div>
  );
}
