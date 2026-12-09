"use client";

import { useState } from "react";
import EventCard from "../components/events/EventCard";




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

  const filteredEvents =
    activeFilter === "all"
      ? upcomingEvents
      : upcomingEvents.filter((event) => event.type === activeFilter);

  return (
    <>

      <main className="min-h-screen">
        {/* Page Introduction */}
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-32 sm:px-8 lg:px-12 lg:pt-40">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--wine-light)]">
              Diabolus Ex Machina / Events
            </p>

            <h1 className="text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Live Beyond
              <br />
              The Ordinary.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
              Discover upcoming extreme metal gigs, underground festivals and
              tours. Experience the underground metal scene with DXM India.
            </p>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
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
        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">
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
