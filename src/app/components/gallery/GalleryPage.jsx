
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { FiAlertCircle, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import { getGalleryImages } from "@/lib/gallery";

import GalleryHero from "./GalleryHero";
import GalleryLayout from "./GalleryLayout";
import GalleryFilters from "./GalleryFilters";
import GalleryGrid from "./GalleryGrid";
import GalleryLightbox from "./GalleryLightbox";
import GallerySkeleton from "./GallerySkeleton";

function getBandNames(bands) {
    if (!bands) return [];

    const bandList = Array.isArray(bands) ? bands : [bands];

    return bandList
        .map((band) => {
            if (typeof band === "string") return band;
            if (typeof band?.name === "string") return band.name;
            return "";
        })
        .filter(Boolean);
}

export default function GalleryPage() {
    const [images, setImages] = useState([]);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedYear, setSelectedYear] = useState("all");
    const [selectedEvent, setSelectedEvent] = useState("all");
    const [sortBy, setSortBy] = useState("newest");
    const [activeIndex, setActiveIndex] = useState(null);

    const currentPage = pagination.page;

    // Fetch photographs whenever the page or sorting changes.
    useEffect(() => {
        let cancelled = false;

        async function fetchGallery() {
            setLoading(true);
            setError("");

            try {
                const result = await getGalleryImages({
                    page: currentPage,
                    limit: 20,
                    sort: sortBy === "newest" ? "latest" : "oldest",
                });

                if (cancelled) return;

                setImages(result.images);
                setPagination(result.pagination);
            } catch (err) {
                if (cancelled) return;

                setError(
                    err.message || "Unable to load Gallery photographs."
                );
                setImages([]);
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchGallery();

        return () => {
            cancelled = true;
        };
    }, [currentPage, sortBy]);

    // Build filter options from the currently loaded records.
    const years = useMemo(() => {
        return [
            ...new Set(
                images
                    .map((image) => image.eventDate?.slice(0, 4))
                    .filter(Boolean)
            ),
        ].sort((a, b) => Number(b) - Number(a));
    }, [images]);

    const events = useMemo(() => {
        const uniqueEvents = new Map();

        images.forEach((image) => {
            const id = image.eventId || image.eventName;

            if (id && image.eventName) {
                uniqueEvents.set(id, {
                    id,
                    name: image.eventName,
                });
            }
        });

        return [...uniqueEvents.values()];
    }, [images]);

    // These filters currently apply to the loaded page only.
    const filteredImages = useMemo(() => {
        const query = search.trim().toLowerCase();

        return images.filter((image) => {
            const bandNames = getBandNames(image.bands);

            const searchableText = [
                image.eventName,
                ...bandNames,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch =
                !query || searchableText.includes(query);

            const matchesYear =
                selectedYear === "all" ||
                image.eventDate?.startsWith(selectedYear);

            const eventId = image.eventId || image.eventName;

            const matchesEvent =
                selectedEvent === "all" || eventId === selectedEvent;

            return matchesSearch && matchesYear && matchesEvent;
        });
    }, [images, search, selectedYear, selectedEvent]);

    const handleMobileApply = useCallback((filters) => {
        setSearch(filters.search);
        setSelectedYear(filters.year);
        setSelectedEvent(filters.event);
    }, []);

    const handleClearFilters = useCallback(() => {
        setSearch("");
        setSelectedYear("all");
        setSelectedEvent("all");
    }, []);

    const handleSortChange = useCallback((value) => {
        setSortBy(value);
        setPagination((previous) => ({
            ...previous,
            page: 1,
        }));
        setActiveIndex(null);
    }, []);

    const handlePageChange = useCallback((nextPage) => {
        setPagination((previous) => ({
            ...previous,
            page: nextPage,
        }));
        setActiveIndex(null);
    }, []);

    const handleImageClick = useCallback((image) => {
        const index = filteredImages.findIndex(
            (item) => item.id === image.id
        );

        if (index !== -1) {
            setActiveIndex(index);
        }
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
            onSortChange={handleSortChange}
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
                                {loading
                                    ? "Loading photographs..."
                                    : `${pagination.total} Photographs`}
                            </p>
                        </div>

                        <div className="mb-6 lg:hidden">
                            {filters}
                        </div>

                        {loading ? (
                            <GallerySkeleton count={6} />
                        ) : error ? (
                            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-red-500/20 bg-red-500/[0.03] px-6 text-center">
                                <FiAlertCircle size={30} className="text-red-400" />
                                <h3 className="mt-4 font-bold uppercase text-white">
                                    Gallery Unavailable
                                </h3>
                                <p className="mt-2 max-w-md text-sm text-white/50">
                                    {error}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => handlePageChange(currentPage)}
                                    className="mt-5 rounded-lg border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#8C2045]"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : (
                            <>
                                <GalleryGrid
                                    images={filteredImages}
                                    onImageClick={handleImageClick}
                                />

                                {pagination.totalPages > 1 && (
                                    <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                                        <button
                                            type="button"
                                            disabled={currentPage <= 1}
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#8C2045] disabled:cursor-not-allowed disabled:opacity-30"
                                        >
                                            <FiChevronLeft size={16} />
                                            Previous
                                        </button>

                                        <span className="text-xs tabular-nums text-white/45">
                                            Page {currentPage} of {pagination.totalPages}
                                        </span>

                                        <button
                                            type="button"
                                            disabled={currentPage >= pagination.totalPages}
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#8C2045] disabled:cursor-not-allowed disabled:opacity-30"
                                        >
                                            Next
                                            <FiChevronRight size={16} />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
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
