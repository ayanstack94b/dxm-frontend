"use client";

import { motion } from "framer-motion";

const regions = [
  {
    number: "01",
    title: "Home Base",
    subtitle: "Our roots",
    locations: ["Kolkata", "West Bengal"],
    featured: true,
  },
  {
    number: "02",
    title: "Northeast India",
    subtitle: "Regional connections",
    locations: [
      "Guwahati",
      "Meghalaya",
      "Shillong",
      "Imphal",
      "Manipur",
      "Arunachal Pradesh",
      "Diphu, Karbi Anglong",
    ],
  },
  {
    number: "03",
    title: "South & West India",
    subtitle: "Across the country",
    locations: ["Hyderabad", "Bangalore", "Chennai", "Pune", "Kerala"],
  },
];

const international = [
  {
    country: "Japan",
    artist: "Subconscious Terror",
  },
  {
    country: "Nepal",
    artist: "Bloody Rage",
  },
];

const AboutReach = () => {
  return (
    <section className="relative overflow-hidden bg-[#090909] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[400px] w-[400px] rounded-full bg-[#641B32]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C2184B]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
              Geographic reach
            </span>
          </div>

          <h2 className="text-4xl font-black uppercase leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl">
            Rooted in the
            <br />
            <span className="text-white/35">East. Connected beyond.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/45">
            Based in Kolkata, DXM India has built connections across Northeast,
            South and West India, with international acts reaching our stages.
          </p>
        </motion.div>

        {/* Regional Reach */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="grid grid-cols-1 gap-4 lg:grid-cols-3"
        >
          {regions.map((region) => (
            <motion.article
              key={region.number}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65 },
                },
              }}
              className={`glass-card group relative overflow-hidden rounded-2xl border p-7 transition-colors duration-500 sm:p-8 ${
                region.featured
                  ? "border-[#8C2045]/40"
                  : "border-white/[0.07] hover:border-[#8C2045]/40"
              }`}
            >
              {region.featured && (
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#C2184B]/10 blur-[80px]" />
              )}

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#C2184B]">
                    {region.number}
                  </span>

                  {region.featured && (
                    <span className="rounded-full border border-[#8C2045]/40 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#C2184B]">
                      Home Base
                    </span>
                  )}
                </div>

                <h3 className="mt-10 text-xl font-black uppercase tracking-[-0.03em] text-white sm:text-2xl">
                  {region.title}
                </h3>

                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
                  {region.subtitle}
                </p>

                <div className="my-7 h-px bg-white/10" />

                <div className="flex flex-wrap gap-2">
                  {region.locations.map((location) => (
                    <span
                      key={location}
                      className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-medium tracking-wide text-white/60 transition-colors duration-300 group-hover:border-white/15 group-hover:text-white/80"
                    >
                      {location}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* International Connections */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="glass-strong relative mt-5 overflow-hidden rounded-2xl border border-[#8C2045]/30 p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#C2184B]/10 blur-[100px]" />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                Beyond borders
              </span>

              <h3 className="mt-5 text-3xl font-black uppercase leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                International
                <br />
                <span className="text-white/35">connections.</span>
              </h3>

              <p className="mt-4 max-w-sm text-xs leading-7 text-white/45">
                International acts featured at Kolkata Deathfest 2026,
                connecting DXM&apos;s stages with the global extreme metal scene.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {international.map((item, index) => (
                <div
                  key={item.country}
                  className="rounded-xl border border-white/[0.08] bg-black/20 p-6 transition-colors duration-300 hover:border-[#8C2045]/50"
                >
                  <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C2184B]">
                    0{index + 1} / {item.country}
                  </span>

                  <h4 className="mt-5 text-lg font-bold text-white">
                    {item.artist}
                  </h4>

                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/35">
                    {item.country}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer Label */}
        <p className="mt-7 text-[9px] uppercase tracking-[0.2em] text-white/25">
          DXM India · Regional presence & international connections
        </p>
      </div>
    </section>
  );
};

export default AboutReach;
