"use client";

import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Concert Production",
    description:
      "End-to-end management of extreme metal concerts: artist booking, logistics, stage, sound and audience experience.",
    category: "LIVE EVENTS",
  },
  {
    number: "02",
    title: "Booking Agency",
    description:
      "Representing and booking underground metal acts from Eastern India and beyond for gigs, tours and festival slots.",
    category: "ARTIST BOOKINGS",
  },
  {
    number: "03",
    title: "Tour Management",
    description:
      "Coordinating multi-city tours for bands across India: routing, accommodation and day-of logistics.",
    category: "TOUR OPERATIONS",
  },
  {
    number: "04",
    title: "Artist Management",
    description:
      "Strategic guidance, PR and career development for emerging extreme metal artists in the region.",
    category: "ARTIST DEVELOPMENT",
  },
  {
    number: "05",
    title: "Community Building",
    description:
      "Running one of Eastern India's most active metal communities through social media, merchandise and media partnerships.",
    category: "METAL COMMUNITY",
  },
];

const AboutServices = () => {
  return (
    <section className="relative overflow-hidden bg-[#090909] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#641B32]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:mb-20 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C2184B]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                What we do
              </span>
            </div>

            <h2 className="text-4xl font-black uppercase leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl">
              Five services.
              <br />
              <span className="text-white/35">One scene.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/45">
            From the first booking to the final encore, our work spans the
            different elements that keep the underground extreme metal community
            connected.
          </p>
        </motion.div>

        {/* Services List */}
        <div className="space-y-3">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-card group relative overflow-hidden rounded-xl border border-white/[0.07] transition-all duration-500 hover:border-[#8C2045]/40"
            >
              {/* Hover Accent */}
              <div className="absolute bottom-0 left-0 h-0 w-1 bg-[#C2184B] transition-all duration-500 group-hover:h-full" />

              <div className="grid grid-cols-1 gap-5 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8">
                {/* Number */}
                <div className="lg:col-span-1">
                  <span className="text-sm font-bold tracking-[0.15em] text-[#C2184B]">
                    {service.number}
                  </span>
                </div>

                {/* Title */}
                <div className="lg:col-span-4">
                  <h3 className="text-xl font-black uppercase tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-[#C2184B] sm:text-2xl">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="lg:col-span-5">
                  <p className="max-w-xl text-sm leading-7 text-white/45 transition-colors duration-300 group-hover:text-white/65">
                    {service.description}
                  </p>
                </div>

                {/* Category */}
                <div className="lg:col-span-2 lg:text-right">
                  <span className="inline-flex rounded-full border border-white/10 px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 group-hover:border-[#8C2045]/40 group-hover:text-[#C2184B]">
                    {service.category}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-5"
        >
          <span className="text-[9px] uppercase tracking-[0.25em] text-white/25">
            DXM India · Our capabilities
          </span>

          <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C2184B]/70">
            05 / 05
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutServices;
