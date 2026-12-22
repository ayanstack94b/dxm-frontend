"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useGlobalLoader } from "../loaders/LoadingProvider";

const HomeAboutBanner = () => {
  const { startLoading } = useGlobalLoader();

  return (
    <section className="relative isolate overflow-hidden bg-[#090909] px-4 py-20 sm:px-6 lg:px-10 xl:px-14 lg:py-28">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full bg-[#641B32]/15 blur-[140px]" />
        <div className="absolute -right-40 bottom-0 h-[300px] w-[300px] rounded-full bg-[#C2184B]/10 blur-[130px]" />
      </div>

      <div className="mx-auto w-full max-w-[1600px]">
        {/* Animated Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-8 flex items-center gap-4"
        >
          <motion.span
            variants={{
              hidden: { width: 0, opacity: 0 },
              visible: { width: 42, opacity: 1 },
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2px] shrink-0 bg-gradient-to-r from-[#8C2045] to-[#C2184B]"
          />

          <motion.h2 className="text-3xl font-black uppercase leading-none tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
            {["Get", "to", "Know"].map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-[0.25em] inline-block"
              >
                {word}
              </motion.span>
            ))}

            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.56 }}
              className="inline-block bg-gradient-to-r from-[#8C2045] to-[#C2184B] bg-clip-text text-transparent"
            >
              Us.
            </motion.span>
          </motion.h2>
        </motion.div>

        {/* Split Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong relative overflow-hidden rounded-2xl border border-white/[0.08]"
        >
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C2184B]/10 blur-[120px]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Left Identity Panel */}
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-white/[0.025] p-7 sm:p-10 lg:col-span-5 lg:min-h-[400px] lg:border-b-0 lg:border-r lg:p-12">
              {/* Background Typography */}
              <div className="pointer-events-none absolute -right-5 top-1/2 -translate-y-1/2 select-none">
                <span className="text-[180px] font-black leading-none tracking-[-0.12em] text-white/[0.025] sm:text-[230px]">
                  DXM
                </span>
              </div>

              <div className="relative">
                <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                  Our Identity
                </span>

                <h3 className="mt-5 text-2xl font-black uppercase leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                  Diabolus
                  <br />
                  Ex Machina
                </h3>
              </div>

              <div className="relative mt-12">
                <div className="mb-5 h-px w-full bg-gradient-to-r from-[#C2184B]/70 to-transparent" />

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <span className="block text-3xl font-black text-white sm:text-4xl">
                      2017
                    </span>
                    <span className="mt-2 block text-[9px] uppercase tracking-[0.2em] text-white/35">
                      Established
                    </span>
                  </div>

                  <div>
                    <span className="block text-3xl font-black text-white sm:text-4xl">
                      50+
                    </span>
                    <span className="mt-2 block text-[9px] uppercase tracking-[0.2em] text-white/35">
                      Unique Bands
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content + CTA */}
            <div className="flex flex-col justify-center px-7 py-10 sm:px-10 sm:py-14 lg:col-span-7 lg:px-14 lg:py-16">
              <span className="mb-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/35">
                Diabolus Ex Machina · Kolkata, India
              </span>

              <h2 className="max-w-2xl text-4xl font-black uppercase leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
                Beyond
                <br />
                <span className="text-white/35">The Ordinary.</span>
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
                An independent extreme-metal organisation connecting bands,
                artists and audiences through concerts, touring and underground
                community building.
              </p>

              <div className="mt-9">
                <Link
                  href="/aboutus"
                  onClick={startLoading}
                  className="main-cta shine group inline-flex items-center gap-5 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em]"
                >
                  Discover DXM
                  <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Accent */}
          <div className="h-px w-full bg-gradient-to-r from-[#C2184B]/70 via-[#641B32]/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default HomeAboutBanner;
