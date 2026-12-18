"use client";

import { motion } from "framer-motion";
import { Guitar, Disc3, ArrowUpRight } from "lucide-react";

const applicationTypes = [
  {
    id: "touring",
    title: "Touring & Booking",
    description:
      "For bands looking for live booking opportunities, gigs, tours and collaborations.",
    icon: Guitar,
    tag: "Live Opportunities",
  },
  {
    id: "label",
    title: "Record Label",
    description:
      "For bands interested in submitting demos, discussing releases and exploring label partnerships.",
    icon: Disc3,
    tag: "Music Submissions",
  },
];

export default function ApplicationTypeSelector({
  applicationType,
  setApplicationType,
}) {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
          Select Application Type
        </p>
        <p className="mt-2 text-sm text-white/40">
          Choose the opportunity that best describes your intention.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {applicationTypes.map((item) => {
          const isActive = applicationType === item.id;
          const Icon = item.icon;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setApplicationType(item.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={isActive}
              className={`group relative flex min-h-[190px] flex-col overflow-hidden rounded-2xl border p-5 text-left backdrop-blur-xl transition-all duration-300 sm:p-6 ${
                isActive
                  ? "border-[#C2184B]/70 bg-gradient-to-br from-[#641B32]/40 to-[#090909]/70 shadow-[0_0_35px_rgba(194,24,75,0.12)]"
                  : "border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]"
              }`}
            >
              {/* Active ambient glow */}
              {isActive && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#C2184B]/15 blur-3xl"
                />
              )}

              <div className="relative flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? "border-[#C2184B]/40 bg-[#641B32]/40 text-[#F0A0BA]"
                      : "border-white/10 bg-white/5 text-white/60 group-hover:text-white"
                  }`}
                >
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                    isActive
                      ? "border-[#C2184B] bg-[#C2184B]"
                      : "border-white/20 bg-transparent"
                  }`}
                >
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  )}
                </div>
              </div>

              <div className="relative mt-6">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-black uppercase tracking-wide text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <ArrowUpRight
                    size={16}
                    className={`transition-all ${
                      isActive
                        ? "translate-x-0 text-[#E58AA8] opacity-100"
                        : "-translate-x-1 text-white/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </div>

                <p className="mt-2 text-sm leading-6 text-white/55">
                  {item.description}
                </p>

                <span
                  className={`mt-4 inline-flex rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] ${
                    isActive
                      ? "border-[#C2184B]/30 bg-[#641B32]/30 text-[#E58AA8]"
                      : "border-white/10 bg-white/[0.03] text-white/40"
                  }`}
                >
                  {item.tag}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
