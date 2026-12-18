"use client";

import { useEffect, useState } from "react";

import Hero from "./Hero";
import HomeEventsSection from "./HomeEventsSection";
import HomeAboutBanner from "./HomeAboutBanner";
import HomeEventGallery from "./HomeEventGallery";
import BandsShowcase from "./BandsShowcase";
import AreYouABand from "./AreYouABand";

import { getEvents } from "../../../lib/events";

export default function HomePageContent() {
  const [featuredEvents, setFeaturedEvents] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchHomepageEvents = async () => {
      try {
        const response = await getEvents({
          limit: 100,
        });

        const events = response.data || [];

        console.log(
          "Homepage events:",
          events.map((event) => ({
            title: event.title,
            type: event.type,
            status: event.status,
            isFeatured: event.isFeatured,
            eventDate: event.eventDate,
          })),
        );

        // Use Kolkata's current calendar date.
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

        const upcomingFeatured = events
          .filter((event) => {
            if (event.status !== "published" || event.isFeatured !== true) {
              return false;
            }

            // Include featured tours.
            if (event.type === "tour") {
              return true;
            }

            // Gigs are classified using eventDate.
            return event.eventDate && event.eventDate >= today;
          })
          .sort((a, b) => {
            // Show date-based gigs first, followed by tours.
            if (a.type === "tour") return 1;
            if (b.type === "tour") return -1;

            return a.eventDate.localeCompare(b.eventDate);
          });

        if (isMounted) {
          setFeaturedEvents(upcomingFeatured);
        }
      } catch (error) {
        console.error("Homepage events fetch error:", error);
      }
    };

    fetchHomepageEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredEvent = featuredEvents[0];

  return (
    <main className="min-h-screen w-full">
      <Hero featuredEvents={featuredEvents} />

      <HomeEventsSection
        featuredEvent={
          featuredEvent
            ? {
                title: featuredEvent.title,
                posterUrl: featuredEvent.poster?.url,
                dateLabel: featuredEvent.eventDate,
                venueLabel: [
                  featuredEvent.venue?.name,
                  featuredEvent.venue?.city,
                ]
                  .filter(Boolean)
                  .join(", "),
                description:
                  "Experience the underground metal scene with DXM India. Discover upcoming gigs, extreme music and independent metal communities.",
                href: `/events?type=${featuredEvent.type === "tour" ? "tour" : "gig"}&event=${encodeURIComponent(featuredEvent.slug)}`,
              }
            : null
        }
      />

      <HomeAboutBanner />

      <HomeEventGallery />

      <BandsShowcase />

      {/* Are You a Band CTA */}
      <AreYouABand />
    </main>
  );
}
