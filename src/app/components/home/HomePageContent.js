"use client";

import { useEffect, useState } from "react";

import Hero from "./Hero";
import HomeEventsSection from "./HomeEventsSection";
import HomeAboutBanner from "./HomeAboutBanner";
import HomeEventGallery from "./HomeEventGallery";
import BandsShowcase from "./BandsShowcase";
import AreYouABand from "./AreYouABand";
import NewsletterSection from "./NewsletterSection";
import FAQSection from "./FAQSection";
import ContactUsBanner from "./ContactUsBanner";

import { getEvents } from "../../../lib/events";

// Get today's date using Kolkata's calendar.
const getToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );

  return `${values.year}-${values.month}-${values.day}`;
};

// Find the first upcoming tour stop.
const getTourStartDate = (stops = [], today) => {
  const dates = stops
    .map((stop) => {
      const value =
        stop.date || stop.eventDate || stop.startDate || stop.showDate;

      if (!value) return null;

      const date = String(value).slice(0, 10);

      return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
    })
    .filter((date) => date && date >= today)
    .sort();

  return dates[0] || null;
};

const getEventStartDate = (event, today) => {
  if (event.type === "gig") {
    const date = event.eventDate ? String(event.eventDate).slice(0, 10) : null;

    return date && date >= today ? date : null;
  }

  if (event.type === "tour") {
    return getTourStartDate(event.stops, today);
  }

  return null;
};

export default function HomePageContent() {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchHomepageEvents = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await getEvents({ limit: 100 });
        const events = response.data || [];
        const today = getToday();

        const eligibleEvents = events
          .filter((event) => event.status === "published")
          .map((event) => ({
            ...event,
            homepageDate: getEventStartDate(event, today),
          }))
          .filter((event) => event.homepageDate)
          .sort((a, b) => a.homepageDate.localeCompare(b.homepageDate));

        if (isMounted) {
          setUpcomingEvents(eligibleEvents.slice(0, 3));

          // Preserve the existing Hero's featured-event behaviour.
          setFeaturedEvents(
            eligibleEvents.filter((event) => event.isFeatured === true),
          );
        }
      } catch (err) {
        console.error("Homepage events fetch error:", err);

        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchHomepageEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="flex min-h-screen w-full flex-col gap-12 sm:gap-16 lg:gap-24">
      <Hero featuredEvents={featuredEvents} />

      <HomeEventsSection
        events={upcomingEvents}
        loading={loading}
        error={error}
      />

      <HomeAboutBanner />

      <HomeEventGallery />

      <BandsShowcase />

      <AreYouABand />

      {/* <TestimonialsSection /> */}

      <FAQSection />
      <ContactUsBanner />

      {/* <HomeJournalSection /> */}

      <NewsletterSection />

    </main>
  );
}
