
"use client";

import { useState } from "react";
import {
    FiFilter,
    FiX,
    FiSearch,
    FiChevronDown,
} from "react-icons/fi";

const DEFAULT_FILTERS = {
    search: "",
    year: "all",
    event: "all",
};

// Reusable search field
function SearchField({ value, onChange }) {
    return (
        <div className="space-y-2">
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                Search
            </label>

            <div className="relative">
                <FiSearch
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
                    size={16}
                />

                <input
                    type="search"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder="Search bands or events..."
                    className="h-12 w-full rounded-lg border border-white/10 bg-[#151015] pl-11 pr-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 hover:border-white/20 focus:border-[#8C2045]"
                />
            </div>
        </div>
    );
}

// Reusable select field
function SelectField({ label, value, options, onChange }) {
    return (
        <div className="space-y-2">
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                {label}
            </label>

            <div className="relative">
                <select
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className="h-12 w-full appearance-none rounded-lg border border-white/10 bg-[#151015] px-4 pr-10 text-sm text-white/85 outline-none transition-colors hover:border-white/20 focus:border-[#8C2045]"
                >
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <FiChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40"
                    size={15}
                />
            </div>
        </div>
    );
}

export default function GalleryFilters({
    search = "",
    selectedYear = "all",
    selectedEvent = "all",
    sortBy = "newest",
    years = [],
    events = [],
    onSearchChange,
    onYearChange,
    onEventChange,
    onSortChange,
    onApplyFilters,
    onClearFilters,
}) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [draftFilters, setDraftFilters] = useState(DEFAULT_FILTERS);

    // Prepare draft values when opening mobile filters.
    const handleToggleMobile = () => {
        if (!mobileOpen) {
            setDraftFilters({
                search,
                year: selectedYear,
                event: selectedEvent,
            });
        }

        setMobileOpen((previous) => !previous);
    };

    const updateDraft = (key, value) => {
        setDraftFilters((previous) => ({
            ...previous,
            [key]: value,
        }));
    };

    // Apply mobile draft filters.
    const handleMobileApply = () => {
        onApplyFilters?.(draftFilters);
        setMobileOpen(false);
    };

    // Clear all filters.
    const handleClear = () => {
        setDraftFilters(DEFAULT_FILTERS);
        onClearFilters?.();
        setMobileOpen(false);
    };

    const yearOptions = [
        { value: "all", label: "All Years" },
        ...years.map((year) => ({
            value: String(year),
            label: String(year),
        })),
    ];

    const eventOptions = [
        { value: "all", label: "All Gigs & Events" },
        ...events.map((event) => ({
            value: String(event.id),
            label: event.name,
        })),
    ];

    const sortOptions = [
        { value: "newest", label: "Latest First" },
        { value: "oldest", label: "Oldest First" },
    ];

    return (
        <div className="w-full min-w-0">

            {/* Desktop Sidebar */}
            <aside className="hidden space-y-7 lg:block">

                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-wider text-white">
                            Filters
                        </p>

                        <p className="mt-1 text-[10px] text-white/35">
                            Refine the collection
                        </p>
                    </div>

                    <FiFilter className="text-[#C2184B]" size={19} />
                </div>

                <SearchField
                    value={search}
                    onChange={onSearchChange}
                />

                <SelectField
                    label="Year"
                    value={selectedYear}
                    options={yearOptions}
                    onChange={onYearChange}
                />

                <SelectField
                    label="Gig / Event"
                    value={selectedEvent}
                    options={eventOptions}
                    onChange={onEventChange}
                />

                <button
                    type="button"
                    onClick={handleClear}
                    className="w-full rounded-lg border border-white/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white/55 transition-colors hover:border-[#8C2045] hover:text-white"
                >
                    Clear Filters
                </button>
            </aside>

            {/* Mobile Controls */}
            <div className="lg:hidden">

                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={handleToggleMobile}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-gallery-filters"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#8C2045]"
                    >
                        {mobileOpen ? <FiX size={16} /> : <FiFilter size={16} />}

                        {mobileOpen ? "Close Filters" : "Filters"}
                    </button>

                    <div className="relative min-w-0 flex-1">
                        <select
                            value={sortBy}
                            onChange={(event) => onSortChange?.(event.target.value)}
                            aria-label="Sort photographs"
                            className="h-11 w-full appearance-none rounded-lg border border-white/15 bg-[#151015] px-3 pr-9 text-xs font-semibold text-white/85 outline-none focus:border-[#8C2045]"
                        >
                            {sortOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>

                        <FiChevronDown
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40"
                            size={14}
                        />
                    </div>
                </div>

                {/* Mobile Filter Panel */}
                {mobileOpen && (
                    <div
                        id="mobile-gallery-filters"
                        className="mt-4 space-y-5 rounded-xl border border-white/10 bg-[#110D10] p-5"
                    >
                        <SearchField
                            value={draftFilters.search}
                            onChange={(value) => updateDraft("search", value)}
                        />

                        <SelectField
                            label="Year"
                            value={draftFilters.year}
                            options={yearOptions}
                            onChange={(value) => updateDraft("year", value)}
                        />

                        <SelectField
                            label="Gig / Event"
                            value={draftFilters.event}
                            options={eventOptions}
                            onChange={(value) => updateDraft("event", value)}
                        />

                        <div className="flex gap-3 border-t border-white/10 pt-5">

                            <button
                                type="button"
                                onClick={handleClear}
                                className="flex-1 rounded-lg border border-white/15 px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-white/65 transition-colors hover:border-white/30 hover:text-white"
                            >
                                Clear
                            </button>

                            <button
                                type="button"
                                onClick={handleMobileApply}
                                className="main-cta flex-1 !px-3 !py-3 text-[10px]"
                            >
                                Apply Filters
                            </button>

                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
