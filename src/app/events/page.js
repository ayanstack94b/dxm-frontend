"use client";
import { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import EventDetailsModal from "../components/events/EventDetailsModal";

import EventHero from "../components/events/EventHero";
import EventGrid from "../components/events/EventGrid";
import EventTypeSelector from "../components/events/EventTypeSelector";
import EventSectionHeader from "../components/events/EventSectionHeader";
import PastEventsBanner from "../components/events/PastEventsBanner";
import FeaturedTours from "../components/tours/FeaturedTours";
import UpcomingTours from "../components/tours/UpcomingTours";


import { getBanners, getEvents } from "../../lib/events";

export default function EventsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const requestedEventSlug = searchParams.get("event") || "";
  const requestedType = searchParams.get("type");

  const activeType = requestedType === "tour" ? "tour" : "gig";

  const [banners, setBanners] = useState([]);
  const [events, setEvents] = useState([]);

  const [isLoadingBanners, setIsLoadingBanners] = useState(true);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);

  const [bannerError, setBannerError] = useState("");
  const [eventError, setEventError] = useState("");

const handleOpenEvent = useCallback(
  (event) => {
    if (!event?.slug) return;

    router.push(
      `/events?type=${activeType}&event=${encodeURIComponent(event.slug)}`,
    );
  },
  [router, activeType],
);

  const handleCloseEvent = useCallback(() => {
    router.replace(`/events?type=${activeType}`);
  }, [router, activeType]);

  // ADD IT HERE
  const handleTypeChange = useCallback(
    (type) => {
      const url = new URL(window.location.href);

      url.searchParams.set("type", type);
      url.searchParams.delete("event");

      router.push(`${url.pathname}${url.search}`);
    },
    [router],
  );

  // Fetch banners once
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
      } finally {
        if (isMounted) {
          setIsLoadingBanners(false);
        }
      }
    };

    fetchBanners();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch events or tours whenever the selector changes
  useEffect(() => {
    let isMounted = true;

    const fetchEvents = async () => {
      setIsLoadingEvents(true);
      setEventError("");
      setEvents([]);

      try {
        const response = await getEvents({
          type: activeType,
          limit: 100,
        });

        if (isMounted) {
          setEvents(response.data || []);
        }
      } catch (error) {
        if (isMounted) {
          setEventError(error.message || "Failed to load events.");
          setEvents([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingEvents(false);
        }
      }
    };

    fetchEvents();

    return () => {
      isMounted = false;
    };
  }, [activeType]);

  // Separate featured, upcoming and past collections
  const { featuredItems, upcomingItems, pastItems } = useMemo(() => {
    // Get today's date in the event timezone.
    const dateParts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());

    const dateValues = Object.fromEntries(
      dateParts.map(({ type, value }) => [type, value]),
    );

    const today = `${dateValues.year}-${dateValues.month}-${dateValues.day}`;

    // Determine whether an event has already happened.
    const isPastEvent = (event) => {
      if (event.type === "gig" && event.eventDate) {
        return event.eventDate < today;
      }

      if (event.type === "tour") {
        const stopDates = (event.stops || [])
          .map((stop) => stop.date)
          .filter(Boolean)
          .sort();

        if (!stopDates.length) return false;

        return stopDates.every((date) => date < today);
      }

      return Boolean(event.isPast);
    };

    const featured = events.filter((event) => event.isFeatured);
    const upcoming = events.filter((event) => !isPastEvent(event));
    const past = events.filter(isPastEvent);

    return {
      featuredItems: featured,
      upcomingItems: upcoming,
      pastItems: past,
    };
  }, [events]);

  const selectedEvent = events.find(
    (event) => event.slug === requestedEventSlug,
  );

  return (
    <main className="min-h-screen">
      {/* Banner and Page Introduction */}
      <section className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="relative isolate">
          {bannerError ? (
            <div className="flex min-h-[450px] items-center justify-center text-sm text-white/50">
              {bannerError}
            </div>
          ) : isLoadingBanners ? (
            <div className="min-h-[450px] animate-pulse rounded-2xl bg-white/5 sm:min-h-[560px] lg:min-h-[680px] xl:min-h-[760px]" />
          ) : banners.length > 0 ? (
            <EventHero slides={banners} />
          ) : (
            <div className="flex min-h-[450px] items-center justify-center rounded-2xl bg-white/5 text-sm text-white/50">
              No banners available.
            </div>
          )}

          {/* Floating Introduction */}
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
                Discover upcoming extreme metal gigs, underground festivals and
                tours. Experience the underground metal scene with DXM India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events / Tours Selector */}
      <section className="w-full px-4 pt-12 pb-16 sm:px-6 lg:px-10 xl:px-14">
        <EventTypeSelector
          activeType={activeType}
          onChange={handleTypeChange}
        />
      </section>

      {/* Loading and Error State */}
      {eventError ? (
        <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
          <div className="glass-surface flex min-h-40 items-center justify-center rounded-2xl px-5 text-center">
            <p className="text-sm text-red-400">{eventError}</p>
          </div>
        </section>
      ) : isLoadingEvents ? (
        <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="min-h-[350px] animate-pulse rounded-2xl bg-white/5"
              />
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* EVENTS COLLECTIONS */}
          {activeType === "gig" && (
            <>
              {/* Featured Events */}
              <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
                <EventSectionHeader
                  eyebrow="Handpicked by DXM"
                  title="Featured Events"
                  description="Explore the gigs and underground events we're putting in the spotlight."
                />

                <EventGrid
                  events={featuredItems}
                  onOpenDetails={handleOpenEvent}
                />
              </section>

              {/* Upcoming Events */}
              <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
                <EventSectionHeader
                  eyebrow="What's Coming"
                  title="Upcoming Events"
                  description="Find your next live experience. Discover upcoming gigs, festivals and underground gatherings."
                />

                <EventGrid
                  events={upcomingItems}
                  onOpenDetails={handleOpenEvent}
                />
              </section>
            </>
          )}

          {/* TOURS COLLECTIONS */}
          {activeType === "tour" && (
            <>
              <FeaturedTours
                tours={featuredItems}
                onOpenDetails={handleOpenEvent}
              />

              <UpcomingTours
                tours={upcomingItems}
                onOpenDetails={handleOpenEvent}
              />
            </>
          )}

          {/* Past Events Archive */}
          <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-14">
            <PastEventsBanner />
          </section>
        </>
      )}
      {selectedEvent && (
        <EventDetailsModal event={selectedEvent} onClose={handleCloseEvent} />
      )}
    </main>
  );
}
