
import EventSectionHeader from "../events/EventSectionHeader";
import EventGrid from "../events/EventGrid";

export default function UpcomingTours({
    tours = [],
    onOpenDetails,
}) {
    // Hide the entire section when no upcoming tours exist.
    if (!tours.length) return null;

    return (
        <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">

            <EventSectionHeader
                eyebrow="What's Coming"
                title="Upcoming Tours"
                description="Follow the next journeys across the underground metal scene."
            />

            <EventGrid
                events={tours}
                onOpenDetails={onOpenDetails}
            />

        </section>
    );
}
