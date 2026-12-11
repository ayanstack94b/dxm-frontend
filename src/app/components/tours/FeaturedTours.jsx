
import EventSectionHeader from "../events/EventSectionHeader";
import EventGrid from "../events/EventGrid";

export default function FeaturedTours({
    tours = [],
    onOpenDetails,
}) {
    return (
        <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">

            <EventSectionHeader
                eyebrow="Handpicked by DXM"
                title="Featured Tours"
                description="Discover the international tours and underground journeys we're putting in the spotlight."
            />

            {tours.length > 0 ? (
                <EventGrid
                    events={tours}
                    onOpenDetails={onOpenDetails}
                />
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
