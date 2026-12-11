"use client";

import { motion } from "framer-motion";

const artists = [
  { name: "Infernal Diatribe", shows: 8 },
  { name: "Disquietude Vengeance", shows: 5 },
  { name: "Dreadhammer", shows: 4 },
  { name: "Fleshcrave", shows: 3 },
  { name: "Dead Soviet", shows: 3 },
  { name: "Vidyut", shows: 3 },
  { name: "Anatomical Deformity", shows: 3 },
  { name: "Homicide Intent", shows: 2 },
  { name: "Vulgustrike", shows: 2 },
  { name: "Vomit Suit", shows: 2 },
  { name: "Mustang", shows: 2 },
  { name: "AnphinishD", shows: 2 },
];

const collaborators = [
  {
    category: "Ticketing & Media",
    items: ["BOSHOW", "Indian Metal News", "PrintGraphy"],
  },
  {
    category: "Label & Merchandise",
    items: ["Raw and Extreme Records", "Garage Merch Studio"],
  },
  {
    category: "Community Affiliates",
    items: [
      "Metal Maniax India",
      "Scorn Fest",
      "Spectral Decay",
      "Masters of Rock",
      "PDCL",
    ],
  },
  {
    category: "Venues",
    items: [
      "Sujata Sadan, Hazra",
      "Muzik Factory, Salt Lake",
      "5 Mad Men, Kolkata",
      "Cafe Hendrix, Guwahati",
    ],
  },
];

const AboutNetwork = () => {
  return (
    <section className="relative overflow-hidden bg-[#090909] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#641B32]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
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
              The network
            </span>
          </div>

          <h2 className="text-4xl font-black uppercase leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl">
            Connected by
            <br />
            <span className="text-white/35">the underground.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/45">
            Behind every event is a network of artists, collaborators, venues
            and organisations contributing to the extreme metal community.
          </p>
        </motion.div>

        {/* Artist Roster */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C2184B]">
                Artist network
              </span>

              <h3 className="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-3xl">
                Recurring artists
              </h3>
            </div>

            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
              Selected artists · Performance history
            </p>
          </motion.div>

          <div className="glass-card overflow-hidden rounded-2xl border border-white/[0.07]">
            {artists.map((artist, index) => (
              <motion.div
                key={artist.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 4) * 0.06,
                }}
                className="group flex items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-5 last:border-b-0 transition-colors duration-300 hover:bg-white/[0.025] sm:px-7"
              >
                <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                  <span className="text-[9px] font-semibold tracking-[0.15em] text-white/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h4 className="truncate text-sm font-bold uppercase tracking-[-0.02em] text-white/75 transition-colors duration-300 group-hover:text-white sm:text-base">
                    {artist.name}
                  </h4>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-lg font-black tracking-tight text-[#C2184B]">
                    {artist.shows}
                  </span>

                  <span className="text-[8px] font-semibold uppercase tracking-[0.15em] text-white/30 sm:text-[9px]">
                    Shows
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Collaborators */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C2184B]">
              Media & partnerships
            </span>

            <h3 className="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-3xl">
              The ecosystem.
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {collaborators.map((group, index) => (
              <motion.article
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="glass-card group rounded-xl border border-white/[0.07] p-6 transition-colors duration-500 hover:border-[#8C2045]/40 sm:p-8"
              >
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C2184B]">
                  0{index + 1} / 04
                </span>

                <h4 className="mt-5 text-lg font-bold uppercase tracking-[-0.02em] text-white">
                  {group.category}
                </h4>

                <div className="my-6 h-px bg-white/10" />

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-medium text-white/55 transition-colors duration-300 group-hover:border-white/15 group-hover:text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Corporate Sponsor */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="glass-strong mt-5 flex flex-col gap-5 rounded-xl border border-[#8C2045]/30 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C2184B]">
              Corporate sponsorship · 2026
            </span>

            <h4 className="mt-3 text-xl font-black uppercase tracking-[-0.03em] text-white">
              Bacardi Experiences
            </h4>

            <p className="mt-2 text-xs leading-6 text-white/45">
              Sponsor of Kolkata Deathfest 2026.
            </p>
          </div>

          <span className="w-fit rounded-full border border-[#8C2045]/40 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C2184B]">
            Brand Partnership
          </span>
        </motion.div>

        {/* Footer */}
        <p className="mt-7 text-[9px] uppercase tracking-[0.2em] text-white/25">
          DXM India · Artists, media & collaborators
        </p>
      </div>
    </section>
  );
};

export default AboutNetwork;
