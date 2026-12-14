"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const heading = "EVENTS";

export default function HomeEventsSection({
  featuredEvent = null,
  eventsHref = "/events",
}) {
  const shouldReduceMotion = useReducedMotion();

  const letters = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
      },
    },
  };

  const letter = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, y: 35, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  if (!featuredEvent) return null;

  return (
    <section className="relative w-full overflow-hidden px-4 py-20 sm:px-6 lg:px-10 xl:px-14">
      {/* Section Header */}
      <div className="mb-9 flex flex-col gap-3">
        <motion.h2
          aria-label={heading}
          variants={letters}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.7 }}
          className="flex overflow-hidden text-4xl font-black uppercase tracking-[0.12em] text-white sm:text-5xl lg:text-6xl"
        >
          {heading.split("").map((char, index) => (
            <motion.span key={index} variants={letter}>
              {char}
            </motion.span>
          ))}
        </motion.h2>

        <motion.div
          initial={{ width: shouldReduceMotion ? "64px" : 0 }}
          whileInView={{ width: "64px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="h-[3px] bg-gradient-to-r from-red-900 to-red-500"
        />

        <p className="max-w-xl text-sm leading-relaxed text-white/50 sm:text-base">
          Discover the upcoming gigs, underground gatherings and extreme music
          experiences presented by DXM India.
        </p>
      </div>

      {/* Featured Event Card */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="glass-card relative grid grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-white/10 md:grid-cols-[minmax(280px,0.42fr)_minmax(0,1fr)]"
      >
        {/* Featured Event Poster */}
        <div className="relative isolate flex min-h-[460px] items-center justify-center overflow-hidden bg-black px-5 py-8 sm:py-10 md:min-h-[500px] md:py-12">
          {featuredEvent.posterUrl ? (
            <>
              {/* Blurred Background Poster */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={featuredEvent.posterUrl}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="scale-110 object-cover opacity-50 blur-2xl"
                  aria-hidden="true"
                />
              </div>

              {/* Dark Background Overlay */}
              <div className="pointer-events-none absolute inset-0 z-[1] bg-black/55" />

              {/* Ambient Gradient */}
              <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/40 via-transparent to-black/50" />

              {/* Original Vertical Poster */}
              <div className="relative z-10 aspect-[3/4] w-full max-w-[300px] shrink-0 shadow-[0_15px_50px_rgba(0,0,0,0.65)]">
                <Image
                  src={featuredEvent.posterUrl}
                  alt={`${featuredEvent.title} event poster`}
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 300px"
                  className="object-contain"
                />
              </div>
            </>
          ) : (
            <div className="relative z-10 flex min-h-[320px] items-center justify-center">
              <span className="text-xs uppercase tracking-[0.3em] text-white/30">
                Event Poster
              </span>
            </div>
          )}
        </div>

        {/* Event Information */}
        <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
          <span className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-red-400">
            Featured Event / DXM Presents
          </span>

          <h3 className="max-w-xl text-3xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {featuredEvent.title}
          </h3>

          <div className="my-7 h-px w-full bg-white/10" />

          <div className="space-y-3 text-sm text-white/60">
            {featuredEvent.dateLabel && (
              <p>
                <span className="mr-3 text-white/30">DATE</span>
                {featuredEvent.dateLabel}
              </p>
            )}

            {featuredEvent.venueLabel && (
              <p>
                <span className="mr-3 text-white/30">VENUE</span>
                {featuredEvent.venueLabel}
              </p>
            )}
          </div>

          {featuredEvent.description && (
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/50">
              {featuredEvent.description}
            </p>
          )}

          {/* Event CTA */}
          <div className="mt-9">
            <Link
              href={featuredEvent.href || eventsHref}
              className="main-cta shine inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
            >
              Explore Event
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
