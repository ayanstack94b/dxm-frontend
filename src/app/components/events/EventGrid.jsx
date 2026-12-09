
import EventCard from "./EventCard";

export default function EventGrid({ events = [] }) {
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
        <div className="
            grid grid-cols-1 gap-5
            lg:grid-cols-3 lg:gap-6
            max-lg:flex max-lg:overflow-x-auto
            max-lg:snap-x max-lg:snap-mandatory
            max-lg:pb-4
        ">
            {events.map((event) => (
                <div
                    key={event._id || event.slug}
                    className="
                        w-[90%] shrink-0 snap-start
                        lg:w-full
                    "
                >
                    <EventCard
                        title={event.title}
                        posterUrl={event.poster?.url || event.posterUrl}
                        eventType={event.type}
                        statusLabel={event.statusLabel}
                        dateLabel={event.dateLabel}
                        locationLabel={event.locationLabel}
                        ticketUrl={event.ticketing?.url || event.ticketUrl}
                    />
                </div>
            ))}
        </div>
    );
}
