"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useGlobalLoader } from "../loaders/LoadingProvider";

const heading = "ABOUT DXM";

const HomeAboutBanner = () => {
   const { startLoading } = useGlobalLoader();
  return (
    <section className="relative isolate overflow-hidden bg-[#090909] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full bg-[#641B32]/15 blur-[140px]" />
        <div className="absolute -right-40 bottom-0 h-[300px] w-[300px] rounded-full bg-[#C2184B]/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Animated Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10"
        >
          <div className="mb-4 flex items-center gap-3">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: 36 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-[#C2184B]"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#C2184B]">
              Get to know us
            </span>
          </div>

          <motion.h2 className="flex flex-wrap gap-x-3 text-4xl font-black uppercase leading-none tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            {heading.split("").map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 35,
                    filter: "blur(8px)",
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  },
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  letter === "D" || letter === "X" || letter === "M"
                    ? "bg-gradient-to-r from-[#8C2045] to-[#C2184B] bg-clip-text text-transparent"
                    : "text-white"
                }
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </motion.h2>
        </motion.div>

        {/* Existing About Banner */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="glass-strong relative overflow-hidden rounded-2xl border border-white/[0.08] p-7 sm:p-10 lg:p-14"
        >
          {/* Decorative Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C2184B]/10 blur-[100px]" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content */}
            <div className="lg:col-span-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#C2184B]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                  Diabolus Ex Machina
                </span>
              </div>

              <h3 className="text-4xl font-black uppercase leading-[1.05] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
                We Are More Than
                <br />
                <span className="text-white/35">Just The Stage.</span>
              </h3>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
                Established in 2017, DXM India is an independent extreme-metal
                organisation connecting bands, artists and audiences through
                concerts, touring and community building.
              </p>
            </div>

            {/* Right CTA */}
            <div className="relative flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
                Discover DXM India
              </span>

              <Link
                href="/aboutus"
                onClick={startLoading}
                className="main-cta shine group inline-flex w-full items-center justify-center gap-4 px-7 py-5 text-[10px] font-bold uppercase tracking-[0.2em] sm:w-auto"
              >
                Explore Our Story
                <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <span className="text-[9px] uppercase tracking-[0.2em] text-white/25">
                Kolkata, India · Est. 2017
              </span>
            </div>
          </div>

          {/* Bottom Accent */}
          <div className="relative mt-12 h-px w-full bg-gradient-to-r from-[#C2184B]/60 via-white/10 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default HomeAboutBanner;
