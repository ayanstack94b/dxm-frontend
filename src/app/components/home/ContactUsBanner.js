"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import { useGlobalLoader } from "../loaders/LoadingProvider";


export default function ContactUsBanner() {
  const shouldReduceMotion = useReducedMotion();
const { startLoading } = useGlobalLoader();
  return (
    <section
      aria-labelledby="home-contact-heading"
      className="relative isolate w-full overflow-hidden px-5 py-20 text-white sm:px-8 sm:py-24 md:px-12 lg:px-16 lg:py-28 xl:px-20"
    >
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(128,18,42,0.20)_0%,rgba(75,10,25,0.08)_45%,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-14 text-center shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-md sm:px-12 sm:py-20 lg:px-20"
        >
          {/* Decorative Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-[#C2184B]/10 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[#641B32]/20 blur-[100px]"
          />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-4xl">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/60 sm:text-sm">
              <span className="h-px w-8 bg-[#C2184B]" />
              DXM India / Get in Touch
              <span className="h-px w-8 bg-[#C2184B]" />
            </span>

            <h2
              id="home-contact-heading"
              className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              LET&apos;S TALK.
              <span className="mt-3 block text-[#C2184B]">
                LET&apos;S MAKE NOISE.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8 md:text-lg">
              Have an event idea, booking enquiry or collaboration in mind? Get
              in touch with DXM India. Let&apos;s build something together.
            </p>

            {/* CTA */}
            <div className="mt-9">
              <Link
                href="/contact"
                onClick={startLoading}
                className="group main-cta inline-flex min-h-12 items-center justify-center gap-3 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white"
              >
                Get in Touch
                <FiArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
