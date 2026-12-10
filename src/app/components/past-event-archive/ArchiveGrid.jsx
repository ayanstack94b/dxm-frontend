
"use client";

import ArchivePosterCard from "./ArchivePosterCard";
import ArchiveEmptyState from "./ArchiveEmptyState";

export default function ArchiveGrid({ events = [], onPosterClick }) {
    if (!events.length) {
        return <ArchiveEmptyState />;
    }

    return (
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
            {events.map((event) => (
                <ArchivePosterCard
                    key={event._id || event.slug}
                    event={event}
                    onClick={onPosterClick}
                />
            ))}
        </div>
    );
}
