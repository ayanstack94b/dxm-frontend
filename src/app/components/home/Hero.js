"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import HeroEventCarousel from "./HeroEventCarousel";

export default function Hero({
  videoSrc = "/videos/dxm-hero.mp4",
  // posterSrc = "/images/dxm-hero-poster.jpg",
  headline = "THE UNDERGROUND HAS A HOME.",
  description = "Bringing together underground metal culture, independent artists and live music experiences across India.",
}) {
  const [featuredEvents, setFeaturedEvents] = useState([]);

  const shouldReduceMotion = useReducedMotion();

  // Fetch published events and keep only admin-selected featured events.
  useEffect(() => {
    const fetchFeaturedEvents = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
          throw new Error("NEXT_PUBLIC_API_URL is not configured.");
        }

        const response = await fetch(`${apiUrl}/events?limit=100`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch events.");
        }

        const result = await response.json();

        const events = result.data || [];

        const featured = events.filter(
          (event) => event.status === "published" && event.isFeatured === true,
        );

        setFeaturedEvents(featured);
      } catch (error) {
        console.error("Featured events fetch error:", error);
      }
    };

    fetchFeaturedEvents();
  }, []);

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const animationProps = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        animate: "visible",
        variants: contentVariants,
      };

  return (
    <section
      aria-label="DXM India introduction"
      className="relative isolate flex min-h-[720px] w-full max-w-none flex-col items-center justify-center overflow-hidden bg-black text-white sm:min-h-[760px] lg:min-h-[820px] lg:h-[calc(100svh-80px)] lg:max-h-[1000px]"
    >
      {/* Background video */}
      <div className="absolute inset-0 -z-30">
        <video
          className="h-full w-full object-cover object-center"
          src={videoSrc}
          // poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>

      {/* Dark overlays */}
      {/* <div className="absolute inset-0 -z-20 bg-black/55" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/65 to-black/15" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-transparent to-black/30" /> */}
      {/* Main hero content */}
      <div className="w-full px-5 pb-8 pt-16 sm:px-8 md:px-12 lg:px-16 lg:py-24 xl:px-20">
        <motion.div
          className="w-full max-w-3xl lg:max-w-[62%]"
          {...animationProps}
        >
          <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-sm">
            <span className="h-px w-8 bg-red-500" />
            DXM India
          </span>

          <h1 className="w-full max-w-[750px] text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl md:text-6xl lg:text-7xl xl:text-8xl">
            {headline}
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8 md:text-lg">
            {description}
          </p>

          {/* Navigation buttons */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/events"
              className="group main-cta inline-flex min-h-12 items-center justify-center gap-3 bg-white px-7 py-3 text-sm font-bold uppercase tracking-wider text-black transition-colors duration-300 hover:bg-red-600 hover:text-white"
            >
              Explore Events
              <FiArrowUpRight
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                size={18}
              />
            </a>

            <a
              href="/about"
              className="group secondary-btn inline-flex min-h-12 items-center justify-center gap-3 border border-white/40 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              About DXM
              <FiArrowUpRight
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                size={18}
              />
            </a>
          </div>
        </motion.div>
      </div>
      {/* Backend-powered featured events */}
      <HeroEventCarousel events={featuredEvents} />
    </section>
  );
}
