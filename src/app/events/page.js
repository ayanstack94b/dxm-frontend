"use client";

import { useEffect, useMemo, useState } from "react";

import EventHero from "../components/events/EventHero";
import EventGrid from "../components/events/EventGrid";
import EventTypeSelector from "../components/events/EventTypeSelector";
import EventSectionHeader from "../components/events/EventSectionHeader";

import FeaturedTours from "../components/tours/FeaturedTours";
import UpcomingTours from "../components/tours/UpcomingTours";
import PastTours from "../components/tours/PastTours";

import { getBanners, getEvents } from "../../lib/events";

export default function EventsPage() {
  const [activeType, setActiveType] = useState("gig");

  const [banners, setBanners] = useState([]);
  const [events, setEvents] = useState([]);

  const [isLoadingBanners, setIsLoadingBanners] = useState(true);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);

  const [bannerError, setBannerError] = useState("");
  const [eventError, setEventError] = useState("");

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
    const featured = events.filter((event) => event.isFeatured);

    const upcoming = events.filter((event) => !event.isPast);

    const past = events.filter((event) => event.isPast);

    return {
      featuredItems: featured,
      upcomingItems: upcoming,
      pastItems: past,
    };
  }, [events]);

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
        <EventTypeSelector activeType={activeType} onChange={setActiveType} />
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

                <EventGrid events={featuredItems} />
              </section>

              {/* Upcoming Events */}
              <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
                <EventSectionHeader
                  eyebrow="What's Coming"
                  title="Upcoming Events"
                  description="Find your next live experience. Discover upcoming gigs, festivals and underground gatherings."
                />

                <EventGrid events={upcomingItems} />
              </section>

              {/* Past Events */}
              <section className="w-full px-4 pb-24 sm:px-6 lg:px-10 xl:px-14">
                <EventSectionHeader
                  eyebrow="From the Archives"
                  title="Past Events"
                  description="Revisit the gigs, festivals and moments that shaped the DXM underground scene."
                />

                <EventGrid events={pastItems} />
              </section>
            </>
          )}

          {/* TOURS COLLECTIONS */}
          {activeType === "tour" && (
            <>
              <FeaturedTours tours={featuredItems} />

              <UpcomingTours tours={upcomingItems} />

              <PastTours tours={pastItems} />
            </>
          )}
        </>
      )}
    </main>
  );
}
