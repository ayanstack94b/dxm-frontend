"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "2017",
    label: "Established",
    description: "Rooted in Kolkata's underground metal scene.",
    suffix: "",
  },
  {
    value: "12",
    label: "Flagship Events",
    description: "A decade of bringing extreme metal to the stage.",
    suffix: "",
  },
  {
    value: "50+",
    label: "Unique Bands",
    description: "Artists and bands connected through DXM.",
    suffix: "",
  },
  {
    value: "75+",
    label: "Performance Slots",
    description: "Opportunities created for underground artists.",
    suffix: "",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const AboutStats = () => {
  return (
    <section className="relative overflow-hidden bg-[#090909] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full bg-[#641B32]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C2184B]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                The numbers
              </span>
            </div>

            <h2 className="text-3xl font-black uppercase tracking-[-0.04em] text-white sm:text-5xl">
              A decade of
              <br />
              <span className="text-white/40">underground impact.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/45">
            Built through concerts, artists and a community that continues to
            bring extreme metal together across India.
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="glass-card group relative overflow-hidden rounded-xl border border-white/[0.07] p-6 transition-colors duration-500 hover:border-[#8C2045]/40 sm:p-7 lg:p-6 xl:p-7"
            >
              {/* Hover Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#C2184B]/0 blur-[70px] transition-all duration-700 group-hover:bg-[#C2184B]/15" />

              <div className="relative">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/30">
                  0{index + 1}
                </span>

                <div className="my-9">
                  <p className="text-5xl font-black tracking-[-0.06em] text-white sm:text-6xl">
                    {stat.value}
                  </p>

                  <h3 className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C2184B]">
                    {stat.label}
                  </h3>
                </div>

                <div className="h-px w-full bg-white/10 transition-colors duration-500 group-hover:bg-[#8C2045]/50" />

                <p className="mt-5 text-xs leading-6 text-white/40">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-[9px] uppercase tracking-[0.2em] text-white/25"
        >
          DXM India · Company portfolio · December 2026
        </motion.p>
      </div>
    </section>
  );
};

export default AboutStats;
