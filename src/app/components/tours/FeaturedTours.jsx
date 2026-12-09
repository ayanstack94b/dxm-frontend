
import EventSectionHeader from "../events/EventSectionHeader";
import EventGrid from "../events/EventGrid";

export default function FeaturedTours({ tours = [] }) {
    return (
        <section className="w-full px-4 pt-12 pb-20 sm:px-6 lg:px-10 xl:px-14">

            <EventSectionHeader
                eyebrow="Handpicked by DXM"
                title="Featured Tours"
                description="Discover the international tours and underground journeys we're putting in the spotlight."
            />

            {tours.length > 0 ? (
                <EventGrid events={tours} />
            ) : (
                <div className="glass-surface flex min-h-40 items-center justify-center rounded-2xl px-5 text-center">
                    <p className="text-sm text-white/50">
                        No featured tours available at the moment.
                    </p>
                </div>
            )}

        </section>
    );
}
