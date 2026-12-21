"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

export default function ContactUsBanner() {
  const shouldReduceMotion = useReducedMotion();

  const breathingAnimation = shouldReduceMotion
    ? {}
    : {
        animate: {
          y: [0, -12, 0, 12, 0],
          scale: [1, 1.035, 1, 1.025, 1],
        },
        transition: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  const contentAnimation = {
    hidden: {
      opacity: 0,
      y: 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="home-contact-heading"
      className="relative isolate w-full overflow-hidden bg-[#0d0e10] text-white"
    >
      {/* Background Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full bg-[#641B32]/15 blur-[140px]" />

        <div className="absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#8C2045]/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:grid-cols-2 lg:gap-8 lg:px-16 lg:py-28 xl:px-24">
        {/* =========================================
            MOBILE BACKGROUND ARTWORK
        ========================================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
        >
          <motion.div
            {...breathingAnimation}
            className="absolute left-1/2 top-[48%] flex aspect-square w-[115%] max-w-[540px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          >
            {/* Ambient Glow */}
            <div className="absolute inset-[15%] rounded-full bg-[#8C2045]/25 blur-[90px]" />

            {/* Orbit Rings */}
            <div className="absolute inset-[8%] rounded-full border border-white/[0.05]" />
            <div className="absolute inset-[17%] rounded-full border border-[#8C2045]/20" />
            <div className="absolute inset-[26%] rounded-full border border-white/[0.06]" />
            <div className="absolute inset-[35%] rounded-full border border-[#C2184B]/15" />

            {/* DXM Logo */}
            <div className="relative flex h-[55%] w-[55%] items-center justify-center">
              <Image
                src="/images/dxm-logo.png"
                alt=""
                fill
                sizes="(max-width: 1023px) 65vw, 0px"
                className="object-contain opacity-40 blur-[1px]"
              />
            </div>

            {/* Floating Accent Points */}
            <div className="absolute left-[20%] top-[28%] h-2 w-2 rounded-full bg-[#C2184B] shadow-[0_0_20px_6px_rgba(194,24,75,0.5)]" />

            <div className="absolute right-[19%] top-[38%] h-1.5 w-1.5 rounded-full bg-white/70" />

            <div className="absolute bottom-[25%] right-[25%] h-2 w-2 rounded-full bg-[#8C2045] shadow-[0_0_18px_5px_rgba(140,32,69,0.5)]" />
          </motion.div>

          {/* Readability Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(13,14,16,0.65) 0%, rgba(13,14,16,0.45) 50%, rgba(13,14,16,0.85) 100%)",
            }}
          />

          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
        </div>

        {/* =========================================
            LEFT: CONTENT
        ========================================= */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.3 }}
          variants={contentAnimation}
          className="relative z-20 max-w-2xl"
        >
          {/* Overline */}
          <div className="mb-7 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#C2184B]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C2184B] sm:text-xs">
              DXM India / Get in Touch
            </span>
          </div>

          {/* Heading */}
          <h2
            id="home-contact-heading"
            className="text-4xl font-black uppercase leading-[0.98] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-5xl xl:text-[68px]"
          >
            LET&apos;S TALK.
            <span className="mt-3 block text-[#C2184B]">
              LET&apos;S MAKE
              <br />
              NOISE.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            Have an event idea, booking enquiry or collaboration in mind? Get in
            touch with DXM India and let&apos;s make something happen together.
          </p>

          {/* CTA */}
          <div className="mt-9">
            <Link
              href="/contact"
              className="group main-cta shine inline-flex min-h-12 items-center justify-center gap-4 border border-white/20 bg-[#0d0e10]/70 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-[#C2184B] hover:bg-[#C2184B]"
            >
              Get in Touch
              <FiArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </motion.div>

        {/* =========================================
            DESKTOP: ANIMATED ARTWORK
        ========================================= */}
        <div className="relative z-10 hidden aspect-square w-full max-w-[560px] items-center justify-center justify-self-center lg:flex">
          <motion.div
            {...breathingAnimation}
            className="relative flex h-full w-full items-center justify-center"
          >
            {/* Ambient Glow */}
            <div className="absolute inset-[12%] rounded-full bg-[#641B32]/20 blur-[100px]" />

            {/* Orbit Rings */}
            <div className="absolute inset-[8%] rounded-full border border-white/[0.045]" />
            <div className="absolute inset-[16%] rounded-full border border-[#8C2045]/20" />
            <div className="absolute inset-[24%] rounded-full border border-white/[0.06]" />
            <div className="absolute inset-[32%] rounded-full border border-[#C2184B]/20" />

            {/* Central DXM Logo */}
            <div className="relative z-10 aspect-square w-[48%]">
              <Image
                src="/images/dxm-logo.png"
                alt="DXM India - Diabolus Ex Machina"
                fill
                sizes="(min-width: 1024px) 270px, 0px"
                className="object-contain drop-shadow-[0_0_45px_rgba(194,24,75,0.2)]"
              />
            </div>

            {/* Accent Points */}
            <div className="absolute left-[20%] top-[26%] h-2 w-2 rounded-full bg-[#C2184B] shadow-[0_0_20px_6px_rgba(194,24,75,0.5)]" />

            <div className="absolute right-[19%] top-[35%] h-1.5 w-1.5 rounded-full bg-white/80 shadow-[0_0_15px_4px_rgba(255,255,255,0.3)]" />

            <div className="absolute bottom-[24%] left-[30%] h-2 w-2 rounded-full bg-[#8C2045] shadow-[0_0_18px_5px_rgba(140,32,69,0.5)]" />

            <div className="absolute bottom-[30%] right-[22%] h-1.5 w-1.5 rounded-full bg-white/60" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
