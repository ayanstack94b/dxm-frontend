"use client";

import { useEffect, useState } from "react";
import EventCard from "../components/events/EventCard";
import EventHero from "../components/events/EventHero";
import { getBanners } from "../../lib/events";


const filters = [
  { label: "All Events", value: "all" },
  { label: "Gigs", value: "gig" },
  { label: "Tours", value: "tour" },
];

// Temporary data containers.
// API integration will populate these later.
const upcomingEvents = [];
const pastEvents = [];

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const [banners, setBanners] = useState([]);
  const [bannerError, setBannerError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchBanners = async () => {
      try {
        const data = await getBanners();

        if (isMounted) {
          setBanners(data);
        }
      } catch (error) {
        if (isMounted) {
          setBannerError(error.message || "Failed to load banners.");
        }
      }
    };

    fetchBanners();

    return () => {
      isMounted = false;
    };
  }, []);


  const filteredEvents =
    activeFilter === "all"
      ? upcomingEvents
      : upcomingEvents.filter((event) => event.type === activeFilter);

  return (
    <>
      <main className="min-h-screen">
        {/* Banner with Floating Page Introduction */}
        <section className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="relative isolate">
            {/* Banner Carousel */}
            {bannerError ? (
              <p className="text-sm text-red-400">{bannerError}</p>
            ) : banners.length > 0 ? (
              <EventHero slides={banners} />
            ) : (
              <div className="glass-surface flex min-h-[450px] items-center justify-center rounded-2xl sm:min-h-[560px] lg:min-h-[680px] xl:min-h-[760px]">
                <p className="text-sm text-white/50">Loading banners...</p>
              </div>
            )}

            {/* Floating Page Introduction */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-start justify-start p-5 pt-10 sm:p-10 sm:pt-14 lg:p-14 lg:pt-16">
              <div className="max-w-3xl space-y-4 sm:space-y-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C2184B] sm:text-xs sm:tracking-[0.25em]">
                  Diabolus Ex Machina / Events
                </p>

                <h1 className="text-3xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl">
                  Live Beyond
                  <br />
                  The Ordinary.
                </h1>

                <p className="max-w-md text-xs leading-relaxed text-white/75 sm:text-sm lg:text-base">
                  Discover upcoming extreme metal gigs, underground festivals
                  and tours. Experience the underground metal scene with DXM
                  India.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="w-full px-4 pb-20 sm:px-6 lg:px-10 xl:px-14">
          {/* Section Heading */}
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wine-light)]">
                What&apos;s Coming
              </p>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Upcoming Events
              </h2>
            </div>

            {/* Event Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    activeFilter === filter.value
                      ? "border-[var(--wine)] bg-[var(--wine)] text-white"
                      : "border-white/15 bg-white/5 text-white/60 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.slug}
                  title={event.title}
                  posterUrl={event.posterUrl}
                  eventType={event.type}
                  statusLabel={event.statusLabel}
                  dateLabel={event.dateLabel}
                  locationLabel={event.locationLabel}
                  ticketUrl={event.ticketUrl}
                />
              ))}
            </div>
          ) : (
            <div className="glass-surface flex min-h-52 flex-col items-center justify-center rounded-2xl px-5 py-12 text-center">
              <h3 className="text-lg font-semibold text-white">
                No events to display
              </h3>

              <p className="mt-2 max-w-sm text-sm text-white/50">
                There are currently no events in this category. Check back soon
                for upcoming shows and tours.
              </p>
            </div>
          )}
        </section>

        {/* Past Events */}
        <section className="w-full px-4 pb-20 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-8 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wine-light)]">
              From The Archives
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Past Events
            </h2>

            <p className="max-w-xl text-sm text-white/50">
              Relive the shows, festivals and tours that brought the underground
              metal community together.
            </p>
          </div>

          {pastEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastEvents.map((event) => (
                <EventCard
                  key={event.slug}
                  title={event.title}
                  posterUrl={event.posterUrl}
                  eventType={event.type}
                  statusLabel={event.statusLabel}
                  dateLabel={event.dateLabel}
                  locationLabel={event.locationLabel}
                  ticketUrl={null}
                />
              ))}
            </div>
          ) : (
            <div className="glass-surface flex min-h-40 items-center justify-center rounded-2xl px-5 text-center">
              <p className="text-sm text-white/50">
                Past event archives will appear here.
              </p>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
