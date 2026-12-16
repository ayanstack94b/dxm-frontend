
"use client";

import { useCallback, useMemo, useState } from "react";

import GalleryHero from "./GalleryHero";
import GalleryLayout from "./GalleryLayout";
import GalleryFilters from "./GalleryFilters";
import GalleryGrid from "./GalleryGrid";
import GalleryLightbox from "./GalleryLightbox";

const INITIAL_FILTERS = {
    search: "",
    year: "all",
    event: "all",
    sort: "newest",
};

// Gallery API integration will supply this collection later.
// No placeholder photographs are being added.
const galleryImages = [];

export default function GalleryPage() {
    const [search, setSearch] = useState("");
    const [selectedYear, setSelectedYear] = useState("all");
    const [selectedEvent, setSelectedEvent] = useState("all");
    const [sortBy, setSortBy] = useState("newest");
    const [activeIndex, setActiveIndex] = useState(null);

    const years = useMemo(() => {
        return [
            ...new Set(
                galleryImages
                    .map((image) => image.eventDate?.slice(0, 4))
                    .filter(Boolean)
            ),
        ].sort((a, b) => Number(b) - Number(a));
    }, []);

    const events = useMemo(() => {
        const uniqueEvents = new Map();

        galleryImages.forEach((image) => {
            const id = image.eventId || image.eventName;

            if (id && image.eventName) {
                uniqueEvents.set(id, {
                    id,
                    name: image.eventName,
                });
            }
        });

        return [...uniqueEvents.values()];
    }, []);

    const filteredImages = useMemo(() => {
        const query = search.trim().toLowerCase();

        const filtered = galleryImages.filter((image) => {
            const matchesSearch =
                !query ||
                image.eventName?.toLowerCase().includes(query) ||
                image.bands?.some((band) =>
                    band.toLowerCase().includes(query)
                );

            const matchesYear =
                selectedYear === "all" ||
                image.eventDate?.startsWith(selectedYear);

            const eventId = image.eventId || image.eventName;

            const matchesEvent =
                selectedEvent === "all" || eventId === selectedEvent;

            return matchesSearch && matchesYear && matchesEvent;
        });

        return filtered.sort((a, b) => {
            const dateA = new Date(a.eventDate || 0).getTime();
            const dateB = new Date(b.eventDate || 0).getTime();

            return sortBy === "newest"
                ? dateB - dateA
                : dateA - dateB;
        });
    }, [search, selectedYear, selectedEvent, sortBy]);

    const handleMobileApply = useCallback((filters) => {
        setSearch(filters.search);
        setSelectedYear(filters.year);
        setSelectedEvent(filters.event);
    }, []);

    const handleClearFilters = useCallback(() => {
        setSearch(INITIAL_FILTERS.search);
        setSelectedYear(INITIAL_FILTERS.year);
        setSelectedEvent(INITIAL_FILTERS.event);
    }, []);

    const handleImageClick = useCallback((image) => {
        const index = filteredImages.findIndex(
            (item) => item.id === image.id
        );

        if (index !== -1) setActiveIndex(index);
    }, [filteredImages]);

    const handleLightboxClose = useCallback(() => {
        setActiveIndex(null);
    }, []);

    const handleLightboxNavigate = useCallback((nextIndex) => {
        setActiveIndex(nextIndex);
    }, []);

    const filters = (
        <GalleryFilters
            search={search}
            selectedYear={selectedYear}
            selectedEvent={selectedEvent}
            sortBy={sortBy}
            years={years}
            events={events}
            onSearchChange={setSearch}
            onYearChange={setSelectedYear}
            onEventChange={setSelectedEvent}
            onSortChange={setSortBy}
            onApplyFilters={handleMobileApply}
            onClearFilters={handleClearFilters}
        />
    );

    return (
        <main className="w-full min-w-0">
            <GalleryHero />

            <GalleryLayout
                filters={
                    <div className="lg:sticky lg:top-28">
                        {filters}
                    </div>
                }
                content={
                    <>
                        <div className="mb-6 flex items-center justify-between gap-4">
                            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/45">
                                {filteredImages.length}{" "}
                                {filteredImages.length === 1
                                    ? "Photograph"
                                    : "Photographs"}
                            </p>
                        </div>

                        <div className="mb-6 lg:hidden">
                            {filters}
                        </div>

                        <GalleryGrid
                            images={filteredImages}
                            onImageClick={handleImageClick}
                        />
                    </>
                }
            />

            <GalleryLightbox
                images={filteredImages}
                activeIndex={activeIndex}
                onClose={handleLightboxClose}
                onNavigate={handleLightboxNavigate}
            />
        </main>
    );
}
