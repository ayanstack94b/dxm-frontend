
"use client";

import EventSectionHeader from "../events/EventSectionHeader";
import FeaturedTours from "./FeaturedTours";
import PastTours from "./PastTours";
import UpcomingTours from "./UpcomingTours";

export default function TourCollection({
    featuredTours = [],
    upcomingTours = [],
    pastTours = [],
    isLoading = false,
    error = "",
}) {
    if (isLoading) {
        return (
            <div className="w-full px-4 py-12 text-center sm:px-6 lg:px-10 xl:px-14">
                <p className="text-sm text-white/50">
                    Loading tours...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full px-4 py-12 text-center sm:px-6 lg:px-10 xl:px-14">
                <p className="text-sm text-red-400">{error}</p>
            </div>
        );
    }

    return (
        <div className="w-full">

            {/* Featured Tours */}
            <section className="w-full px-4 pt-12 pb-20 sm:px-6 lg:px-10 xl:px-14">
                <EventSectionHeader
                    eyebrow="Handpicked by DXM"
                    title="Featured Tours"
                    description="Discover the tours we're putting in the spotlight."
                />

                {/* Featured Tour Components */}
                <div>
                    <FeaturedTours tours={featuredTours} />
                </div>
            </section>

            {/* Upcoming Tours - Hide when empty */}
            {upcomingTours.length > 0 && (
                <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
                    <EventSectionHeader
                        eyebrow="What's Coming"
                        title="Upcoming Tours"
                        description="Follow the next journeys across the underground metal scene."
                    />

                    {/* Upcoming Tour Components */}
                    <div>
                        <UpcomingTours tours={upcomingTours} />
                    </div>
                </section>
            )}

            {/* Past Tours */}
            <section className="w-full px-4 pb-24 sm:px-6 lg:px-10 xl:px-14">
                <EventSectionHeader
                    eyebrow="From the Archives"
                    title="Past Tours"
                    description="Look back at the tours that brought bands and underground communities together."
                />

                {/* Past Tour Components */}
                <div>
                    <PastTours tours={pastTours} />
                </div>
            </section>

        </div>
    );
}
