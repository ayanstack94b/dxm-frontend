
"use client";

import EventCard from "./EventCard";



function formatTourDate(date) {
    if (!date) return "";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
    });
}

function getTourDateRange(stops = []) {
    const dates = stops
        .map((stop) => stop.date)
        .filter(Boolean);

    if (!dates.length) return "";

    const firstDate = formatTourDate(dates[0]);
    const lastDate = formatTourDate(dates[dates.length - 1]);

    return dates.length > 1
        ? `${firstDate} – ${lastDate}`
        : firstDate;
}

function formatGigTime(dateTime) {
    if (!dateTime) return "";

    return new Date(dateTime).toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
    });
}

export default function EventGrid({
    events = [],
    onOpenDetails,
}) {
    if (!events.length) {
        return (
            <div className="glass-surface flex min-h-40 items-center justify-center rounded-2xl px-5 text-center">
                <p className="text-sm text-white/50">
                    No events to display at the moment.
                </p>
            </div>
        );
    }

    return (
        <div
            className="
                grid grid-cols-1 gap-5
                lg:grid-cols-3 lg:gap-6
                max-lg:flex max-lg:overflow-x-auto
                max-lg:snap-x max-lg:snap-mandatory
                max-lg:pb-4
            "
        >
            {events.map((event) => (
                <div
                    key={event._id || event.slug}
                    className="w-full max-lg:min-w-[85%] max-lg:snap-start"
                >
                    <EventCard
                        event={event}
                        title={event.title}
                        posterUrl={event.poster?.url}
                        eventType={event.type}
                        statusLabel={event.status}
                        dateLabel={
                            event.type === "tour"
                                ? getTourDateRange(event.stops)
                                : event.eventDate
                        }
                        timeLabel={
                            event.type === "tour"
                                ? ""
                                : formatGigTime(event.startDateTime)
                        }
                        venueLabel={
                            event.type === "tour"
                                ? `${event.stops?.length || 0} tour stops`
                                : event.venue?.name
                        }
                        locationLabel={
                            event.type === "tour"
                                ? [...new Set(event.stops?.map((stop) => stop.city).filter(Boolean))].join(", ")
                                : event.venue?.city
                        }
                        ticketUrl={event.ticketing?.url}
                        isFree={event.isFree}
                        shareUrl={`/events/${event.slug}`}
                        onOpenDetails={onOpenDetails}
                    />
                </div>
            ))}
        </div>
    );
}
