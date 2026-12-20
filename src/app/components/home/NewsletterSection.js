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

    // Basic frontend validation.
    if (!normalizedEmail) {
      setFeedback({
        type: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    setLoading(true);

    setFeedback({
      type: "",
      message: "",
    });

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

  const sectionVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative w-full overflow-hidden px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#641B32]/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1900px]">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          variants={sectionVariants}
          className="glass-card relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#110D10]/75 px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Decorative accent */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#641B32] via-[#C2184B] to-transparent"
          />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
            {/* Eyebrow */}
            <motion.span
              variants={shouldReduceMotion ? undefined : itemVariants}
              className="mb-5 text-[10px] font-bold uppercase tracking-[0.35em] text-[#D65A7C] sm:text-xs"
            >
              DXM INDIA — UNDERGROUND NETWORK
            </motion.span>

            {/* Heading */}
            <motion.h2
              id="newsletter-heading"
              variants={shouldReduceMotion ? undefined : itemVariants}
              className="max-w-3xl text-3xl font-black uppercase leading-[1.05] tracking-[-0.045em] text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Stay Connected to the{" "}
              <span className="text-[#C2184B]">Underground</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={shouldReduceMotion ? undefined : itemVariants}
              className="mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8"
            >
              Get the latest gig announcements, tour updates, band news and
              exclusive DXM India updates delivered straight to your inbox.
            </motion.p>

            {/* Subscription form */}
            <motion.div
              variants={shouldReduceMotion ? undefined : itemVariants}
              className="mt-9 w-full max-w-2xl"
            >
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row"
              >
                {/* Email input */}
                <div className="min-w-0 flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>

                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    maxLength={254}
                    autoComplete="email"
                    disabled={loading}
                    className="h-14 w-full rounded-lg border border-white/15 bg-black/40 px-5 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/35 focus:border-[#C2184B] focus:ring-1 focus:ring-[#C2184B]/40 disabled:cursor-not-allowed disabled:opacity-50"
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

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="main-cta shine flex h-14 min-w-[170px] items-center justify-center gap-3 rounded-lg px-7 text-xs font-bold tracking-[0.18em] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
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
                className="mt-4 min-h-6 text-sm"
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

              {/* Supporting note */}
              <p className="mt-2 text-[11px] tracking-wide text-white/40 sm:text-xs">
                No spam. Just underground music and important updates.
              </p>
            </motion.div>

            {/* Bottom decorative line */}
            <motion.div
              variants={shouldReduceMotion ? undefined : itemVariants}
              aria-hidden="true"
              className="mt-10 h-px w-24 bg-gradient-to-r from-transparent via-[#C2184B]/70 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
