"use client";

import { motion } from "framer-motion";

const AboutStory = () => {
  return (
    <section className="relative overflow-hidden bg-[#090909] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -left-48 top-1/3 h-[400px] w-[400px] rounded-full bg-[#641B32]/10 blur-[150px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C2184B]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                Who we are
              </span>
            </div>

            <h2 className="text-4xl font-black uppercase leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl">
              More than
              <br />
              <span className="text-white/35">just concerts.</span>
            </h2>

            <div className="mt-9 max-w-2xl space-y-6 text-sm leading-8 text-white/55 sm:text-base">
              <p>
                DXM India, short for Diabolus Ex Machina, has operated since
                2017 as a concert organiser, booking agency, tour management
                company and artist management platform.
              </p>

              <p>
                Based in Kolkata, we connect underground extreme metal artists,
                audiences and the culture that brings the community together.
                Our work extends across concert production, artist bookings,
                touring and community building.
              </p>

              <p>
                From our home base in West Bengal to connections across Eastern
                India and beyond, DXM continues to create platforms for
                underground extreme metal.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Identity Panel */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-strong relative overflow-hidden rounded-2xl border border-white/10 p-7 sm:p-10">
            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C2184B]/10 blur-[100px]" />

            <div className="relative">
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                Diabolus Ex Machina
              </span>

              <h3 className="mt-8 text-4xl font-black uppercase leading-none tracking-[-0.06em] text-white sm:text-5xl">
                DXM
                <span className="text-[#C2184B]">.</span>
              </h3>

              <p className="mt-5 max-w-xs text-xs leading-7 text-white/45">
                An independent, grassroots organisation driven by a passion for
                extreme metal.
              </p>

              <div className="my-9 h-px bg-gradient-to-r from-[#C2184B]/70 via-white/10 to-transparent" />

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/30">
                    Headquarters
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white/85">
                    Kolkata
                  </p>
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/30">
                    Established
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white/85">
                    2017
                  </p>
                </div>
              </div>

              <div className="mt-9 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C2184B]" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/40">
                  Independent · Grassroots · Community-driven
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutStory;
