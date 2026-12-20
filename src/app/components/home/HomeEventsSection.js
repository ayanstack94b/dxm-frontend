"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useGlobalLoader } from "../loaders/LoadingProvider";
const heading = "EVENTS";

function formatDate(date) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(`${date}T00:00:00`));
}

function getEventLocation(event) {
  if (event.type === "gig") {
    return [event.venue?.name, event.venue?.city].filter(Boolean).join(", ");
  }

  const stop = event.stops?.find((item) => {
    const date = item.date || item.eventDate || item.startDate || item.showDate;

    return date && String(date).slice(0, 10) === event.homepageDate;
  });

  return (
    [stop?.venue?.name || stop?.venue, stop?.city].filter(Boolean).join(", ") ||
    "Tour"
  );
}

function EventPosterCard({ event, index, shouldReduceMotion }) {
  const posterUrl = event.poster?.url;

  const href = `/events?type=${event.type}&event=${encodeURIComponent(
    event.slug,
  )}`;

  const floatingAnimation = shouldReduceMotion
    ? {}
    : {
        y: [0, -10, 0, 10, 0],
      };

  return (
    <Link
      href={href}
      aria-label={`View ${event.title} ${event.type} details`}
      className="group block min-w-[90%] snap-center md:min-w-0"
    >
      <article className="flex h-full flex-col">
        {/* Floating Poster */}
        <motion.div
          animate={floatingAnimation}
          transition={{
            duration: 4.5 + index * 0.5,
            delay: index * 0.65,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <div className="relative isolate aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10 bg-black/70 shadow-[0_15px_45px_rgba(0,0,0,0.45)] transition-all duration-500 group-hover:border-[#8C2045]/60 group-hover:shadow-[0_15px_50px_rgba(100,27,50,0.22)]">
            {posterUrl ? (
              <>
                {/* Soft ambient poster background */}
                <Image
                  src={posterUrl}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 30vw"
                  className="scale-110 object-cover opacity-30 blur-2xl"
                  aria-hidden="true"
                />

                <div className="absolute inset-0 bg-black/30" />

                {/* Original poster artwork */}
                <Image
                  src={posterUrl}
                  alt={`${event.title} event poster`}
                  fill
                  sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 30vw"
                  className="z-10 object-contain p-2 transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col overflow-hidden bg-[#100B0E] px-5 py-6 sm:px-6 sm:py-7 lg:px-7">
                {/* 1. Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-white/15 pb-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#C2184B]">
                    DXM INDIA
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                    {event.type === "tour" ? "TOUR" : "LIVE EVENT"}
                  </span>
                </div>

                {/* 2. Upper breathing space */}
                <div className="h-[25%] shrink-0" />

                {/* 3. Editorial typography */}
                <div className="shrink-0 text-left uppercase text-white">
                  {/* First word — largest */}
                  <h2 className="mb-8 break-words text-[clamp(2.8rem,6vw,5rem)] font-black leading-[0.82] tracking-[-0.07em]">
                    {event.title.split(" ")[0]}
                  </h2>

                  {/* Middle words — medium */}
                  {event.title.split(" ").length > 1 && (
                    <h2 className="mb-6 break-words text-[clamp(2.2rem,4.8vw,3.8rem)] font-black leading-[0.85] tracking-[-0.06em]">
                      {event.title.split(" ").slice(1, -1).join(" ")}
                    </h2>
                  )}
                  {/* Last word — smallest */}
                  {event.title.split(" ").length > 1 && (
                    <h2 className="break-words text-[clamp(1.8rem,3.8vw,3rem)] font-black leading-[0.85] tracking-[-0.05em]">
                      {event.title.split(" ").slice(-1)}
                    </h2>
                  )}
                </div>

                {/* 4. Lower breathing space */}
                <div className="min-h-[20%] flex-1" />

                {/* 5. Footer */}
                <div className="shrink-0 border-t border-white/15 pt-4">
                  <div className="mb-3 h-[3px] w-14 bg-gradient-to-r from-[#641B32] to-[#C2184B]" />
                  <div className="flex items-end justify-between gap-3">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
                      EXTREME MUSIC EXPERIENCES
                    </span>
                    <span className="text-2xl font-black tracking-tighter text-white/15">
                      DXM
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Hover overlay */}
            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <span className="absolute bottom-3 left-3 z-30 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
              {event.type === "tour" ? "TOUR" : "GIG"}
            </span>
          </div>
        </motion.div>

        {/* Event Information */}
        <div className="mt-3 flex flex-1 flex-col">
          <h3 className="line-clamp-2 text-base font-black uppercase leading-tight tracking-wide text-white transition-colors duration-300 group-hover:text-[#C2184B] sm:text-lg">
            {event.title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white/50">
            <span>{formatDate(event.homepageDate)}</span>

            <span className="h-1 w-1 rounded-full bg-[#C2184B]" />

            <span className="line-clamp-1">{getEventLocation(event)}</span>
          </div>

          <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65 transition-colors duration-300 group-hover:text-white">
            Explore Event
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}

function EventSkeleton() {
  return (
    <div className="min-w-[90%] animate-pulse md:min-w-0">
      <div className="aspect-[3/4] rounded-xl border border-white/10 bg-white/5" />
      <div className="mt-5 h-5 w-3/4 rounded bg-white/10" />
      <div className="mt-3 h-3 w-1/2 rounded bg-white/5" />
    </div>
  );
}

export default function HomeEventsSection({
  events = [],
  loading = false,
  error = false,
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
const { startLoading } = useGlobalLoader();
  return (
    <section className="relative w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-10 xl:px-14">
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#641B32]/10 blur-[130px]" />

      {/* Glass Section Body */}
      <div className="glass-card relative overflow-hidden rounded-2xl border border-white/10 px-4 py-10 shadow-[0_20px_80px_rgba(0,0,0,0.25)] sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        {/* Heading */}
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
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
            initial={{
              width: shouldReduceMotion ? "64px" : 0,
            }}
            whileInView={{ width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-4 h-[3px] bg-gradient-to-r from-[#641B32] to-[#C2184B]"
          />

          <p className="mt-5 max-w-xl text-xs leading-relaxed text-white/50 sm:text-sm">
            Discover upcoming gigs, underground gatherings and extreme music
            experiences presented by DXM India.
          </p>
        </div>

        {/* Posters: Desktop grid / Mobile swipe carousel */}

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="
                  -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto
                  px-1 pb-5
                  [scrollbar-width:none]
                  [&::-webkit-scrollbar]:hidden
                  md:mx-auto md:grid md:w-full 
                    md:max-w-[1440px]
                    md:grid-cols-3 md:gap-10
                    md:overflow-visible md:px-0 md:pb-0
                    lg:gap-12
                    xl:gap-14"
        >
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <EventSkeleton key={index} />
            ))
          ) : error ? (
            <div className="w-full py-12 text-center md:col-span-3">
              <p className="text-sm text-white/50">
                Unable to load upcoming events right now.
              </p>
            </div>
          ) : events.length > 0 ? (
            events.map((event, index) => (
              <EventPosterCard
                key={event._id || event.slug}
                event={event}
                index={index}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))
          ) : (
            <div className="w-full py-12 text-center md:col-span-3">
              <p className="text-sm uppercase tracking-widest text-white/40">
                No upcoming events announced yet.
              </p>
            </div>
          )}
        </motion.div>

        {/* Mobile swipe hint */}
        {!loading && !error && events.length > 1 && (
          <p className="mt-2 text-center text-[9px] uppercase tracking-[0.2em] text-white/30 md:hidden">
            Swipe to discover more events
          </p>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <Link
            href={eventsHref}
            onClick={startLoading}
            className="main-cta shine inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white sm:px-10 sm:text-xs"
          >
            Explore All Events
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
