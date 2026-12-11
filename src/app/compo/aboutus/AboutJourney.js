"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    year: "2017–2025",
    label: "Building the foundation",
    title: "Growing the underground",
    description:
      "DXM India developed its presence in the underground extreme metal scene through a series of flagship events, artist bookings and community initiatives.",
    events: [
      "Insidious Prophecy Vol. I",
      "Insidious Prophecy Vol. II",
      "Insidious Prophecy Vol. III",
      "Calcutta Carnage!",
      "Maximum Carnage",
      "Kolkata Summer Slaughter",
      "Kolkata Summer Slaughter V2",
      "Kounter Kulture",
      "Sound of Steel",
    ],
  },
  {
    year: "2026",
    label: "A year of expansion",
    title: "Beyond Kolkata",
    description:
      "An ambitious year marked by international bookings, corporate sponsorship and DXM's first major event outside Kolkata.",
    events: [
      "Brahmaputra Brutality",
      "Calcutta Carnage Vol. II",
      "Kolkata Deathfest",
    ],
  },
];

const achievements = [
  {
    number: "01",
    title: "First corporate sponsor",
    description:
      "Bacardi Experiences backed Kolkata Deathfest, marking DXM's entry into brand partnerships.",
  },
  {
    number: "02",
    title: "International acts",
    description:
      "Subconscious Terror from Japan and Bloody Rage from Nepal performed at Kolkata Deathfest.",
  },
  {
    number: "03",
    title: "First event outside Kolkata",
    description:
      "Brahmaputra Brutality took DXM to Cafe Hendrix, Guwahati, on 11 September 2026.",
  },
  {
    number: "04",
    title: "Cross-city touring",
    description:
      "Vidyut, Vomit Suit, Disquietude Vengeance and Anatomical Deformity played across Kolkata and Guwahati.",
  },
];

const AboutJourney = () => {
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
          className="mb-16 max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C2184B]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
              Our journey · 2017–2026
            </span>
          </div>

          <h2 className="text-4xl font-black uppercase leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl">
            Built through
            <br />
            <span className="text-white/35">the years.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/45">
            From our beginnings in Kolkata to expanding across cities and
            connecting with international acts, every milestone has contributed
            to DXM&apos;s journey.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-[#C2184B] via-[#641B32]/70 to-transparent sm:left-[11px]" />

          <div className="space-y-14">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.15,
                }}
                className="relative pl-9 sm:pl-16"
              >
                {/* Timeline Marker */}
                <div className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center rounded-full border border-[#C2184B] bg-[#090909] sm:left-[4px] sm:h-6 sm:w-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C2184B]" />
                </div>

                {/* Milestone Content */}
                <div className="mb-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C2184B]">
                    {milestone.label}
                  </span>

                  <h3 className="mt-3 text-4xl font-black tracking-[-0.06em] text-white sm:text-6xl">
                    {milestone.year}
                  </h3>

                  <h4 className="mt-3 text-lg font-bold uppercase tracking-[-0.02em] text-white/80 sm:text-xl">
                    {milestone.title}
                  </h4>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45">
                    {milestone.description}
                  </p>
                </div>

                {/* Event Panel */}
                <div className="glass-card rounded-xl border border-white/[0.07] p-5 sm:p-7">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
                    Featured flagship events
                  </span>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {milestone.events.map((event) => (
                      <span
                        key={event}
                        className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-medium tracking-wide text-white/65 transition-colors duration-300 hover:border-[#8C2045]/50 hover:text-white"
                      >
                        {event}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2026 Highlights */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C2184B]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C2184B]">
                2026 highlights
              </span>
            </div>

            <h3 className="text-3xl font-black uppercase tracking-[-0.04em] text-white sm:text-4xl">
              Our most ambitious year.
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {achievements.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                }}
                className="glass-card group rounded-xl border border-white/[0.07] p-6 transition-colors duration-500 hover:border-[#8C2045]/40 sm:p-8"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#C2184B]">
                  {item.number} / 04
                </span>

                <h4 className="mt-6 text-lg font-bold uppercase tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-[#C2184B]">
                  {item.title}
                </h4>

                <p className="mt-4 text-sm leading-7 text-white/45">
                  {item.description}
                </p>

                <div className="mt-7 h-px w-12 bg-[#C2184B]/50 transition-all duration-500 group-hover:w-full" />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutJourney;
