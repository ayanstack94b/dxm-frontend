
import EventSectionHeader from "../events/EventSectionHeader";
import EventGrid from "../events/EventGrid";

export default function PastTours({ tours = [] }) {
    return (
        <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">

            <EventSectionHeader
                eyebrow="From the Archives"
                title="Past Tours"
                description="Look back at the tours that brought bands and underground communities together."
            />

            {tours.length > 0 ? (
                <EventGrid events={tours} />
            ) : (
                <div className="glass-surface flex min-h-40 items-center justify-center rounded-2xl px-5 text-center">
                    <p className="text-sm text-white/50">
                        Past tour archives will appear here.
                    </p>
                </div>
            )}

        </section>
    );
}
