"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";

export default function ContactHero() {
  const shouldReduceMotion = useReducedMotion();

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 24,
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

  const animationProps = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        animate: "visible",
        variants: contentVariants,
      };

  return (
    <section
      aria-label="Contact DXM India"
      className="relative isolate flex min-h-[480px] w-full items-center overflow-hidden text-white sm:min-h-[540px] lg:min-h-[580px]"
    >
      {/* Subtle ambient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#641B32]/5 to-transparent"
      />

      <div className="w-full px-5 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-24 xl:px-20">
        <motion.div className="w-full max-w-4xl" {...animationProps}>
          <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-sm">
            <span className="h-px w-8 bg-[#C2184B]" />
            DXM India / Contact
          </span>

          <h1 className="w-full text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            LET&apos;S TALK.
            <span className="mt-2 block text-[#C2184B]">
              LET&apos;S MAKE NOISE.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8 md:text-lg">
            Have an event idea, booking enquiry or collaboration in mind? Get in
            touch with DXM India.
          </p>

          <div className="mt-9">
            <a
              href="#contact-form"
              className="group main-cta inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white"
            >
              Get in Touch
              <FiArrowDown
                size={18}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
