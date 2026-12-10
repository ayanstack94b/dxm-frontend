
"use client";

import { useState, useCallback } from "react";
import EventCard from "./EventCard";
import TourDetailsModal from "../tours/TourDetailsModal";

export default function EventGrid({ events = [] }) {
    const [selectedTour, setSelectedTour] = useState(null);

    const handleExploreTour = (tour) => {
        setSelectedTour(tour);
    };

    const handleCloseModal = useCallback(() => {
        setSelectedTour(null);
    }, []);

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
        <>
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
                            dateLabel={event.eventDate}
                            timeLabel={event.eventTime}
                            venueLabel={event.venue?.name}
                            locationLabel={event.venue?.city}
                            ticketUrl={event.ticketing?.url}
                            isFree={event.isFree}
                            shareUrl={`${window.location.origin}/events/${event.slug}`}
                            onExploreTour={handleExploreTour}
                        />
                    </div>
                ))}
            </div>

            {selectedTour && (
                <TourDetailsModal
                    tour={selectedTour}
                    onClose={handleCloseModal}
                />
            )}
        </>
    );
}
