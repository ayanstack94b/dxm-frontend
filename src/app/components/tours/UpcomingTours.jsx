
import EventSectionHeader from "../events/EventSectionHeader";
import EventGrid from "../events/EventGrid";

export default function UpcomingTours({ tours = [] }) {
    // Hide the entire section when no upcoming tours exist.
    if (!tours.length) return null;

    return (
        <section className="w-full px-4 pb-20 sm:px-6 lg:px-10 xl:px-14">

            <EventSectionHeader
                eyebrow="What's Coming"
                title="Upcoming Tours"
                description="Follow the next journeys across the underground metal scene."
            />

            <EventGrid events={tours} />

        </section>
    );
}
