"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const AboutCTA = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#090909] px-5 py-28 sm:px-8 lg:px-16 lg:py-36">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#641B32]/15 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#8C2045]/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-5xl text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-[#C2184B]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#C2184B]">
            Be part of the underground
          </span>
          <span className="h-px w-8 bg-[#C2184B]" />
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl font-black uppercase leading-[0.95] tracking-[-0.06em] text-white sm:text-7xl lg:text-[100px]"
        >
          Let&apos;s Make
          <br />
          <span className="bg-gradient-to-r from-[#8C2045] via-[#C2184B] to-[#8C2045] bg-clip-text text-transparent">
            Some Noise.
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-8 max-w-xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8"
        >
          Whether you&apos;re a band looking to tour, an artist seeking a platform or
          a promoter interested in working together, connect with DXM India and
          be part of the underground.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/events"
            className="main-cta shine group inline-flex min-w-[190px] items-center justify-center gap-3 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            Explore Events
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="/contact"
            className="secondary-btn inline-flex min-w-[190px] items-center justify-center gap-3 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            Contact DXM
            <span>↗</span>
          </Link>
        </motion.div>

        {/* Bottom Identity */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 border-t border-white/[0.08] pt-7"
        >
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/25">
            Diabolus Ex Machina · Kolkata, India · Est. 2017
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutCTA;
