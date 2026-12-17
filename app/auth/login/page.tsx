
"use client";

import React, { startTransition, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    startTransition(() => {
      setCurrentYear(new Date().getFullYear());
    });
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (isSignUp) {
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      if (!agreeToTerms) {
        setError("Please accept the Terms and Conditions.");
        return;
      }

      // Connect your registration API here.
      return;
    }

    // Connect your authentication API here.
    // Never log the user's password.
  };

  const switchMode = (signUp: boolean) => {
    setIsSignUp(signUp);
    setError("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <main className="min-h-screen lg:h-screen lg:overflow-y-auto lg:scrollbar-hide bg-background flex items-center justify-center p-4 sm:p-6 lg:p-5 font-sans">

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center lg:max-h-full">

        {/* LEFT PROMOTIONAL PANEL */}
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-accent to-primary-hover text-white pt-10 px-8 sm:px-12 flex flex-col justify-between min-h-[540px] sm:min-h-[600px] lg:min-h-0 lg:h-[calc(100vh-40px)] lg:max-h-[760px] shadow-lg shadow-primary/10">

          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full bg-white/15 border border-white/20 px-4 py-2 text-xs font-medium tracking-wide mb-7">
              Welcome to Victorcyborg Mart
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold leading-[1.2] tracking-tight">
              Smart shopping.
              <br />
              Better choices.
              <br />
              <span className="relative inline-block">
                Everyday value.
                <svg
                  className="absolute -bottom-2.5 left-0 w-full h-3 text-white"
                  viewBox="0 0 240 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 11C70 3 170 2 237 9"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 text-sm sm:text-base text-white/90 max-w-xs leading-relaxed">
              Discover quality products across fashion, technology, home
              and beauty. Everything you need, all in one place.
            </p>
          </div>

          {/* SHOPPING ILLUSTRATION */}
          <div className="relative z-10 mt-8 flex justify-center items-end">
            <div className="w-full max-w-[360px] rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm p-5 shadow-xl">

              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-white/70">
                    Your shopping experience
                  </p>
                  <p className="text-lg font-bold mt-1">
                    Everything you love.
                  </p>
                </div>

                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l2.4 11.5a2 2 0 002 1.5h8.8a2 2 0 002-1.5L22 7H6"
                    />
                    <circle cx="10" cy="20" r="1" />
                    <circle cx="18" cy="20" r="1" />
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: "👕", label: "Fashion" },
                  { icon: "⌚", label: "Technology" },
                  { icon: "🏠", label: "Home" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-white/15 border border-white/10 p-3 text-center"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <p className="text-[10px] sm:text-xs mt-2 font-medium">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-white text-foreground p-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-muted">
                    Your next favourite find
                  </p>
                  <p className="text-xs font-semibold mt-1">
                    Shop smarter today
                  </p>
                </div>

                <span className="w-8 h-8 rounded-full bg-primary-light text-primary flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-7-7l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* DECORATIVE CIRCLES */}
          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border border-white/10" />
          <div className="absolute -left-16 bottom-20 w-48 h-48 rounded-full border border-white/10" />
          <div className="absolute right-10 bottom-10 w-20 h-20 rounded-full bg-white/5 blur-xl" />
        </section>

        {/* RIGHT AUTHENTICATION PANEL */}
        <section className=" s-croll w-full max-w-md mx-auto px-2 sm:px-6 py-4 lg:max-h-[calc(100vh-40px)] lg:overflow-y-auto lg:scrollbar-hide">

          {/* BRAND LOGO */}
          <Link
            href="/"
            className="flex items-center justify-center gap-2.5 mb-6"
            aria-label="Victorcyborg Mart homepage"
          >
            <Image
              src="/favicon.png"
              alt=""
              width={44}
              height={44}
              className="w-11 h-11 rounded-xl object-cover shadow-md shadow-primary/20"
            />

            <span className="text-xl font-bold text-foreground tracking-tight">
              Victorcyborg <span className="text-primary">Mart</span>
            </span>
          </Link>

          {/* HEADING */}
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h2>

            <p className="text-sm text-muted mt-2">
              {isSignUp
                ? "Create your account and start shopping with us."
                : "Sign in to continue shopping with us."}
            </p>
          </div>

          {/* SIGN IN / CREATE ACCOUNT TABS */}
          <div className="grid grid-cols-2 bg-primary-light rounded-xl p-1 mb-6">
            <button
              type="button"
              onClick={() => switchMode(false)}
              className={`py-3 rounded-lg text-sm font-semibold transition ${
                !isSignUp
                  ? "bg-primary text-white shadow-sm"
                  : "text-primary hover:bg-white/60"
              }`}
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => switchMode(true)}
              className={`py-3 rounded-lg text-sm font-semibold transition ${
                isSignUp
                  ? "bg-primary text-white shadow-sm"
                  : "text-primary hover:bg-white/60"
              }`}
            >
              Create Account
            </button>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* FULL NAME */}
            {isSignUp && (
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Full name
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                />
              </div>
            )}

            {/* EMAIL + PHONE */}
            <div className={isSignUp ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : ""}>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-card border border-border text-foreground placeholder:text-muted text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                />
              </div>

              {isSignUp && (
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Phone number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="08012345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-card border border-border text-foreground placeholder:text-muted text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                  />
                </div>
              )}
            </div>

            {/* PASSWORD + CONFIRM PASSWORD */}
            <div className={isSignUp ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : ""}>

              {/* PASSWORD */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-foreground"
                  >
                    Password
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={isSignUp ? 8 : undefined}
                    autoComplete={
                      isSignUp ? "new-password" : "current-password"
                    }
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3.5 pr-12 rounded-xl bg-card border border-border text-foreground placeholder:text-muted text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition"
                  >
                    {showPassword ? (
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
                          d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c4.8 0 8.8 3.2 10.1 7.5a10.8 10.8 0 01-3.1 4.7M6.2 6.2A10.8 10.8 0 001.9 12c1.3 4.3 5.3 7.5 10.1 7.5 1.2 0 2.3-.2 3.3-.6"
                        />
                      </svg>
                    ) : (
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
                          d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"
                        />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              {isSignUp && (
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Confirm password
                  </label>

                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      className="w-full px-4 py-3.5 pr-12 rounded-xl bg-card border border-border text-foreground placeholder:text-muted text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* FORGOT PASSWORD */}
            {!isSignUp && (
              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-primary hover:text-primary-hover transition"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            {/* TERMS */}
            {isSignUp && (
              <label className="flex items-start gap-2.5 text-xs text-muted leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  className="mt-0.5 accent-primary"
                />

                <span>
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="text-primary font-semibold hover:underline"
                  >
                    Terms and Conditions
                  </Link>{" "}
                  and Privacy Policy.
                </span>
              </label>
            )}

            {/* ERROR */}
            {error && (
              <p
                role="alert"
                className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3"
              >
                {error}
              </p>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-hover active:scale-[0.99] text-white font-semibold text-sm shadow-md shadow-primary/15 transition"
            >
              {isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>

          {/* SOCIAL LOGIN - SIGN IN ONLY */}
          {!isSignUp && (
            <>
              <div className="relative my-7 flex items-center justify-center">
                <div className="border-t border-border w-full" />
                <span className="absolute bg-background px-3 text-xs text-muted whitespace-nowrap">
                  Or continue with
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">

                {/* GOOGLE */}
                <button
                  type="button"
                  disabled
                  title="Google sign-in is not configured yet"
                  className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border border-border bg-card text-sm font-medium text-foreground opacity-70 cursor-not-allowed"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                    />
                  </svg>
                  Google
                </button>

                {/* FACEBOOK */}
                <button
                  type="button"
                  disabled
                  title="Facebook sign-in is not configured yet"
                  className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border border-border bg-card text-sm font-medium text-foreground opacity-70 cursor-not-allowed"
                >
                  <svg
                    className="w-4 h-4 text-[#1877F2]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </button>
              </div>
            </>
          )}

          {/* SWITCH MODE */}
          <p className="text-center text-sm text-muted mt-8">
            {isSignUp
              ? "Already have an account? "
              : "Don't have an account? "}

            <button
              type="button"
              onClick={() => switchMode(!isSignUp)}
              className="font-semibold text-primary hover:text-primary-hover transition"
            >
              {isSignUp ? "Sign In" : "Create account"}
            </button>
          </p>

          {/* BACK TO STORE */}
          <div className="text-center mt-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-muted hover:text-primary transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 12H5m7 7l-7-7 7-7"
                />
              </svg>
              Back to shopping
            </Link>
          </div>

          {/* COPYRIGHT */}
          <p className="text-center text-[11px] text-muted mt-7">
            © {currentYear ?? ""} Victorcyborg Mart. All rights reserved.
          </p>
        </section>
      </div>
    </main>
  );
}
