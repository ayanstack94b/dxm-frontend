"use client";

import { motion } from "framer-motion";

const statements = [
  {
    number: "01",
    label: "Our Mission",
    heading: "Creating experiences.",
    description:
      "To create world-class extreme metal experiences in Eastern India: professionally organized, community-driven events that give bands a platform and fans an unforgettable night.",
    accent: "MISSION",
  },
  {
    number: "02",
    label: "Our Vision",
    heading: "Building a movement.",
    description:
      "To make Kolkata a recognized hub for extreme metal in South Asia, fostering homegrown talent and bringing acts from across India and beyond to the city's stages.",
    accent: "VISION",
  },
];

const AboutMissionVision = () => {
  return (
    <section className="relative overflow-hidden bg-[#090909] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-[350px] w-[350px] rounded-full bg-[#641B32]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#C2184B]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C2184B]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
              What drives us
            </span>
          </div>

          <h2 className="text-4xl font-black uppercase leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl">
            Our purpose.
            <br />
            <span className="text-white/35">Our direction.</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-white/45">
            Everything we do is shaped by our commitment to extreme metal, the
            artists who create it and the community that keeps it alive.
          </p>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {statements.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-card group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] p-7 transition-colors duration-500 hover:border-[#8C2045]/40 sm:p-10 lg:min-h-[390px]"
            >
              {/* Decorative Accent */}
              <div className="pointer-events-none absolute -right-10 -top-10 text-[150px] font-black leading-none tracking-tighter text-white/[0.025] transition-colors duration-500 group-hover:text-[#C2184B]/[0.06] sm:text-[190px]">
                {item.accent}
              </div>

              <div className="relative flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.3em] text-[#C2184B]">
                  {item.number} / {item.label}
                </span>

                <span className="h-px w-12 bg-[#C2184B]/50 transition-all duration-500 group-hover:w-20 group-hover:bg-[#C2184B]" />
              </div>

              <div className="relative mt-auto pt-16">
                <h3 className="text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-3xl">
                  {item.heading}
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-8 text-white/55">
                  {item.description}
                </p>
              </div>

              <div className="relative mt-9 h-px w-full bg-gradient-to-r from-[#C2184B]/60 via-white/10 to-transparent" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMissionVision;
