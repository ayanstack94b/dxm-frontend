"use client";

import { motion } from "framer-motion";

const AboutHero = () => {
  return (
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden bg-[#090909] px-5 py-28 sm:px-8 lg:min-h-[85vh] lg:px-16">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-[350px] w-[350px] rounded-full bg-[#641B32]/15 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#C2184B]/10 blur-[150px]" />
      </div>

      {/* Decorative Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#C2184B]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#C2184B] sm:text-xs">
              Diabolus Ex Machina · Est. 2017
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="text-5xl font-black uppercase leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-[108px]"
          >
            Built Around
            <br />
            <span className="bg-gradient-to-r from-[#8C2045] via-[#C2184B] to-[#8C2045] bg-clip-text text-transparent">
              The Underground.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-8 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8"
          >
            DXM India (Diabolus Ex Machina) is an independent extreme-metal
            organisation based in Kolkata, India. Since 2017, we have been
            connecting bands, artists and audiences through concerts, booking,
            tour management and community building.
          </motion.p>

          {/* Bottom Identity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6"
          >
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
                Based in
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-white/80">
                Kolkata, India
              </p>
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
                Our focus
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-white/80">
                Extreme Metal Culture
              </p>
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
                Operating since
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-white/80">
                2017
              </p>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 right-6 hidden items-center gap-3 sm:flex lg:right-16"
        >
          <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-white/30">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="h-8 w-px bg-gradient-to-b from-[#C2184B] to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
