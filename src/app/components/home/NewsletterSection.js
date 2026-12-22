"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import api from "@/lib/api";

export default function NewsletterSection() {
  const shouldReduceMotion = useReducedMotion();

  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setFeedback({
        type: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    setLoading(true);
    setFeedback({ type: "", message: "" });

    try {
      const response = await api("/subscriptions", {
        method: "POST",
        body: JSON.stringify({
          email: normalizedEmail,
          website,
        }),
      });

      setFeedback({
        type: "success",
        message:
          response.message ||
          "Your subscription has been submitted successfully.",
      });

      setEmail("");
      setWebsite("");
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative isolate w-full overflow-hidden bg-[#090909] px-4 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-14"
    >
      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[350px] w-[350px] rounded-full bg-[#641B32]/10 blur-[130px] md:top-1/2"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-[350px] w-[350px] rounded-full bg-[#8C2045]/10 blur-[130px]"
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mx-auto w-full max-w-[1600px]"
      >
        {/* MOBILE DESIGN */}
        <div className="relative py-3 md:hidden">
          <div className="relative border-l-2 border-[#C2184B]/80 bg-[#090909]/50 py-5 pl-4 pr-3 sm:pl-5 sm:pr-4">
            {/* Brand label */}
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-5 bg-[#C2184B]" />

              <span className="text-[8px] text-center font-semibold uppercase tracking-[0.25em] text-white/60">
                DXM INDIA
              </span>
            </div>

            {/* Heading */}
            <h2
              id="newsletter-heading"
              className="mb-5 text-xl text-center font-extrabold uppercase leading-tight tracking-[-0.035em] text-white sm:text-2xl"
            >
              Join Newsletter
            </h2>

            {/* Subscription form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              {/* Email input */}
              <div className="w-full">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>

                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  maxLength={254}
                  autoComplete="email"
                  disabled={loading}
                  className="h-10 w-full rounded-sm border border-white/15 bg-black/50 px-3 text-xs text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#C2184B] disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              {/* Honeypot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
              >
                <label htmlFor="newsletter-website">
                  Leave this field empty
                </label>

                <input
                  id="newsletter-website"
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* CTA */}
              <button
                type="submit"
                disabled={loading}
                className="main-cta shine flex h-9 w-full items-center justify-center gap-2 rounded-sm text-[9px] font-bold tracking-[0.2em] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    />
                    SUBMITTING
                  </>
                ) : (
                  <>
                    SUBSCRIBE
                    <span aria-hidden="true">↗</span>
                  </>
                )}
              </button>
            </form>

            {/* Feedback */}
            <div
              aria-live="polite"
              aria-atomic="true"
              className="mt-2 min-h-4 text-[10px]"
            >
              {feedback.message && (
                <p
                  className={
                    feedback.type === "success"
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {feedback.message}
                </p>
              )}
            </div>

            {/* Supporting text */}
            <p className="mt-1 text-[9px] text-center leading-4 tracking-wide text-white/40">
              No spam. Stay updated with gigs, tours and DXM news.
            </p>
          </div>
        </div>

        {/* DESKTOP DESIGN */}
        <div className="relative hidden overflow-hidden rounded-lg border border-white/10 bg-[#100D0F] md:block">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-[#641B32] via-[#C2184B] to-transparent"
          />

          <div className="relative grid items-center gap-10 px-9 py-10 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:px-14 lg:py-12">
            {/* Content */}
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-7 bg-[#C2184B]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#D65A7C]">
                  DXM INDIA / NEWSLETTER
                </span>
              </div>

              <h2 className="text-3xl font-black uppercase leading-[1.1] tracking-[-0.04em] text-white lg:text-4xl">
                Stay Connected to the{" "}
                <span className="text-[#C2184B]">Underground.</span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-white/50">
                Gig announcements, international acts, tour updates and
                underground news. Straight to your inbox.
              </p>
            </div>

            {/* Form */}
            <div>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <div className="min-w-0 flex-1">
                  <label htmlFor="newsletter-email-desktop" className="sr-only">
                    Email address
                  </label>

                  <input
                    id="newsletter-email-desktop"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    maxLength={254}
                    autoComplete="email"
                    disabled={loading}
                    className="h-12 w-full rounded-md border border-white/15 bg-black/40 px-4 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-[#C2184B] focus:ring-1 focus:ring-[#C2184B]/30 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="main-cta shine flex h-12 shrink-0 items-center justify-center gap-3 rounded-md px-7 text-[10px] font-bold tracking-[0.18em] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "SUBMITTING" : "SUBSCRIBE ↗"}
                </button>
              </form>

              <div
                aria-live="polite"
                aria-atomic="true"
                className="mt-3 min-h-5 text-xs"
              >
                {feedback.message && (
                  <p
                    className={
                      feedback.type === "success"
                        ? "text-green-400"
                        : "text-red-400"
                    }
                  >
                    {feedback.message}
                  </p>
                )}
              </div>

              <p className="mt-1 text-[10px] tracking-wide text-white/35">
                No spam. Stay updated with gigs, tours and DXM news.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
