"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { getEvents } from "../../lib/events";

import ArchiveHeader from "../components/past-event-archive/ArchiveHeader";
import ArchiveFilters from "../components/past-event-archive/ArchiveFilters";
import ArchiveGrid from "../components/past-event-archive/ArchiveGrid";
import ArchivePosterModal from "../components/past-event-archive/ArchivePosterModal";

const getArchiveDate = (event) => {
  if (event.eventDate) return event.eventDate;
  if (event.startDate) return event.startDate;
  if (event.date) return event.date;

  // For tours, use the earliest available stop date.
  if (event.archiveType === "tour" && event.stops?.length) {
    const dates = event.stops
      .map((stop) => stop.date)
      .filter(Boolean)
      .sort();

    return dates[0] || "";
  }

  return "";
};

const getArchiveYear = (event) => {
  const date = getArchiveDate(event);
  const match = date.match(/^(\d{4})/);

  return match ? Number(match[1]) : null;
};

export default function EventArchivePage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const handleCloseModal = useCallback(() => {
    setSelectedEvent(null);
  }, []);
  const handleOpenModal = useCallback((event) => {
    setSelectedEvent(event);
  }, []);

  // Fetch gigs and tours.
  useEffect(() => {
    let isMounted = true;

    const fetchArchiveEvents = async () => {
      setIsLoading(true);
      setError("");

      try {
        const [gigResponse, tourResponse] = await Promise.all([
          getEvents({ type: "gig", limit: 100 }),
          getEvents({ type: "tour", limit: 100 }),
        ]);

        if (!isMounted) return;

        const gigs = (gigResponse.data || []).map((event) => ({
          ...event,
          archiveType: "gig",
        }));

        const tours = (tourResponse.data || []).map((tour) => ({
          ...tour,
          archiveType: "tour",
        }));

        setEvents([...gigs, ...tours]);
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load the event archive.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchArchiveEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  // Identify past events.
  const pastEvents = useMemo(() => {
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

    return events.filter((event) => {
      if (event.archiveType === "gig") {
        return event.eventDate && event.eventDate < today;
      }

      if (event.archiveType === "tour") {
        const stopDates = (event.stops || [])
          .map((stop) => stop.date)
          .filter(Boolean)
          .sort();

        if (!stopDates.length) return false;

        return stopDates.every((date) => date < today);
      }

      return false;
    });
  }, [events]);

  // Available archive years.
  const years = useMemo(() => {
    return [...new Set(pastEvents.map(getArchiveYear).filter(Boolean))].sort(
      (a, b) => b - a,
    );
  }, [pastEvents]);

  // Search, filter and sort.
  const filteredEvents = useMemo(() => {
    let result = [...pastEvents];

    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((event) =>
        event.title?.toLowerCase().includes(query),
      );
    }

    if (selectedYear !== "all") {
      result = result.filter(
        (event) => String(getArchiveYear(event)) === selectedYear,
      );
    }

    result.sort((a, b) => {
      if (sortBy === "az") {
        return (a.title || "").localeCompare(b.title || "");
      }

      if (sortBy === "za") {
        return (b.title || "").localeCompare(a.title || "");
      }

      const dateA = getArchiveDate(a);
      const dateB = getArchiveDate(b);

      if (sortBy === "oldest") {
        return dateA.localeCompare(dateB);
      }

      return dateB.localeCompare(dateA);
    });

    return result;
  }, [pastEvents, search, selectedYear, sortBy]);

  return (
    <main className="min-h-screen">
      <ArchiveHeader totalEvents={pastEvents.length} />

      <section className="mx-auto min-h-[50vh] w-full max-w-[1440px] px-4 pb-24 sm:px-6 lg:px-10">
        {!isLoading && !error && (
          <>
            <ArchiveFilters
              search={search}
              onSearchChange={setSearch}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
              sortBy={sortBy}
              onSortChange={setSortBy}
              years={years}
            />

            <div className="mb-6 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Archive Collection
              </p>

              <p className="text-xs tabular-nums text-white/45">
                {filteredEvents.length} Entries
              </p>
            </div>
          </>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="aspect-[3/4] animate-pulse rounded-xl bg-white/5"
              />
            ))}
          </div>
        ) : error ? (
          <div className="flex min-h-40 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-5 text-center">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        ) : (
          <ArchiveGrid
            events={filteredEvents}
            onPosterClick={handleOpenModal}
          />
        )}
      </section>
      <ArchivePosterModal event={selectedEvent} onClose={handleCloseModal} />
    </main>
  );
}
