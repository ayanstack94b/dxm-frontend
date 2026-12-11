"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { useReducedMotion } from "framer-motion";

export default function HeroEventCarousel({ events = [] }) {
  const router = useRouter();
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // Format event date from backend.
  const formatEventDate = (date) => {
    if (!date) return "Date to be announced";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };

  // Build event location.
  const getEventLocation = (venue) => {
    return (
      [venue?.name, venue?.city].filter(Boolean).join(", ") ||
      "Location to be announced"
    );
  };

  // Move carousel to the selected card.
  const goToCard = (index) => {
    const carousel = carouselRef.current;

    if (!carousel || !events.length) return;

    const nextIndex = (index + events.length) % events.length;
    const card = carousel.children[nextIndex];

    if (!card) return;

    const carouselRect = carousel.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    const targetPosition =
      carousel.scrollLeft + cardRect.left - carouselRect.left;

    carousel.scrollTo({
      left: targetPosition,
      behavior: "smooth",
    });

    setActiveIndex(nextIndex);
  };

  // Automatically advance the featured event carousel.
  useEffect(() => {
    if (events.length <= 1 || isPaused || shouldReduceMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => {
        const nextIndex = (current + 1) % events.length;

        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [events.length, isPaused, shouldReduceMotion]);

  // Move the carousel whenever the active card changes.
  useEffect(() => {
    const carousel = carouselRef.current;
    const card = carousel?.children[activeIndex];

    if (!carousel || !card) return;

    const carouselRect = carousel.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    const targetPosition =
      carousel.scrollLeft + cardRect.left - carouselRect.left;

    carousel.scrollTo({
      left: targetPosition,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [activeIndex, shouldReduceMotion]);

  const handleOpenEvent = (event) => {
    if (!event?.slug) return;

    const eventType = event.type === "tour" ? "tour" : "gig";

    router.push(
      `/events?type=${eventType}&event=${encodeURIComponent(event.slug)}`,
    );
  };

  // Keep indicators synchronized with manual touch scrolling.
  const handleScroll = () => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const cards = Array.from(carousel.children);

    if (!cards.length) return;

    const closestIndex = cards.reduce((closest, card, index) => {
      const currentDistance = Math.abs(card.offsetLeft - carousel.scrollLeft);

      const previousDistance = Math.abs(
        cards[closest].offsetLeft - carousel.scrollLeft,
      );

      return currentDistance < previousDistance ? index : closest;
    }, 0);

    setActiveIndex((current) =>
      current === closestIndex ? current : closestIndex,
    );
  };

  if (!events.length) return null;

  return (
    <aside
      aria-label="Featured events"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="relative mt-10 w-full lg:absolute lg:right-8 lg:top-1/2 lg:mt-0 lg:w-[23%] lg:-translate-y-1/2 xl:right-12"
    >
      {/* Carousel viewport */}
      <div
        ref={carouselRef}
        // onScroll={handleScroll}
        className="
                    flex snap-x snap-mandatory gap-3
                    overflow-x-auto overscroll-x-contain
                    [&::-webkit-scrollbar]:hidden
                "
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {events.map((event, index) => {
          const posterUrl = event.poster?.url;
          const eventDate = formatEventDate(event.eventDate);
          const eventLocation = getEventLocation(event.venue);

          return (
            <article
              key={event._id || event.slug || index}
              onClick={() => handleOpenEvent(event)}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenEvent(event);
                }
              }}
              className="
  group relative shrink-0 snap-start
  w-[90%] min-w-[90%]
  h-[100px] min-h-[105px]
  lg:w-[71.4%] lg:min-w-[71.4%]
  lg:h-auto lg:min-h-[460px]
  cursor-pointer overflow-hidden rounded-xl
  border border-white/25
  bg-transparent
  backdrop-blur-0
  shadow-[0_8px_40px_rgba(0,0,0,0.12)]
  transition-all duration-500
  hover:border-white/40
"
            >
              {/* Desktop poster */}
              <button
                type="button"
                // onClick={() => handleCardClick(index)}
                aria-label={`Show next featured event after ${event.title}`}
                className="
                                    hidden w-full cursor-pointer text-left
                                    lg:block
                                "
              >
                <div
                  role={posterUrl ? "img" : undefined}
                  aria-label={
                    posterUrl ? `${event.title} event poster` : undefined
                  }
                  className="
                                        aspect-[4/5] w-full
                                        bg-white/5 bg-cover bg-center
                                    "
                  style={
                    posterUrl
                      ? {
                          backgroundImage: `url("${posterUrl}")`,
                        }
                      : undefined
                  }
                />

                {/* Desktop details */}
                <div
                  className="
    relative z-10
    border-t border-white/10
    bg-transparent
    backdrop-blur-md
    px-3.5 py-7
  "
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-white">
                      Featured Event
                    </span>

                    <span className="h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.7)]" />
                  </div>

                  <h2 className="mt-2 line-clamp-2 text-sm font-bold uppercase leading-snug tracking-wide text-white">
                    {event.title}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] text-white/60">
                    <span>{eventDate}</span>
                    <span className="text-white/30">/</span>
                    <span className="line-clamp-1">{eventLocation}</span>
                  </div>
                </div>
              </button>

              {/* Mobile horizontal card */}
              <button
                type="button"
                aria-label={`Show next featured event after ${event.title}`}
                className="
                                    flex w-full cursor-pointer items-center
                                    gap-3 p-2.5 text-left lg:hidden
                                "
              >
                <div
                  role={posterUrl ? "img" : undefined}
                  aria-label={
                    posterUrl ? `${event.title} event poster` : undefined
                  }
                  className="
                                        aspect-square w-[72px] shrink-0
                                        rounded-md border border-white/15
                                        bg-white/10 bg-cover bg-center
                                    "
                  style={
                    posterUrl
                      ? {
                          backgroundImage: `url("${posterUrl}")`,
                        }
                      : undefined
                  }
                />

                <div className="min-w-0 flex-1">
                  <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/55">
                    Featured Event
                  </span>

                  <h2 className="mt-1 line-clamp-2 text-xs font-bold uppercase leading-snug tracking-wide text-white">
                    {event.title}
                  </h2>

                  <div className="mt-2 space-y-0.5 text-[9px] text-white/60">
                    <p>{eventDate}</p>
                    <p className="line-clamp-1">{eventLocation}</p>
                  </div>
                </div>
              </button>

              {/* Event CTA */}
              {/* <a
                href="/events"
                className="
                                    flex min-h-8 items-center justify-between
                                    border-t border-white/15
                                    bg-white/[0.035] px-3.5
                                    text-[8px] font-semibold uppercase
                                    tracking-[0.2em] text-white/85
                                    transition-all duration-300
                                    hover:bg-white/[0.13] hover:text-white
                                "
              >
                View Event
                <FiArrowUpRight
                  size={13}
                  className="
                                        transition-transform duration-300
                                        group-hover:translate-x-0.5
                                        group-hover:-translate-y-0.5
                                    "
                />
              </a> */}
            </article>
          );
        })}
      </div>

      {/* Carousel indicators */}
      {events.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2">
          {events.map((event, index) => (
            <button
              key={event._id || event.slug || index}
              type="button"
              onClick={() => goToCard(index)}
              aria-label={`Go to featured event ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`
                                h-1 rounded-full transition-all duration-300
                                ${
                                  activeIndex === index
                                    ? "w-5 bg-white"
                                    : "w-1 bg-white/35 hover:bg-white/70"
                                }
                            `}
            />
          ))}
        </div>
      )}
    </aside>
  );
}
