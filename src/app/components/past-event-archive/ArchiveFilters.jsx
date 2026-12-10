
"use client";

export default function ArchiveFilters({
    search,
    onSearchChange,
    selectedYear,
    onYearChange,
    sortBy,
    onSortChange,
    years = [],
}) {
    return (
        <div className="mb-8 space-y-4">

            {/* Search */}
            <div className="relative">
                <svg
                    className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m16 16 4 4" />
                </svg>

                <input
                    type="search"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search events and tours..."
                    aria-label="Search event archive"
                    className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#8C2045]/70 focus:bg-white/[0.05]"
                />
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                    Browse Archive
                </p>

                <div className="grid grid-cols-2 gap-3 sm:flex">

                    <select
                        value={selectedYear}
                        onChange={(event) => onYearChange(event.target.value)}
                        aria-label="Filter by year"
                        className="h-11 min-w-0 rounded-lg border border-white/10 bg-[#151015] px-3 text-xs font-semibold text-white/80 outline-none focus:border-[#8C2045]/70"
                    >
                        <option value="all">All Years</option>

                        {years.map((year) => (
                            <option key={year} value={String(year)}>
                                {year}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sortBy}
                        onChange={(event) => onSortChange(event.target.value)}
                        aria-label="Sort archive"
                        className="h-11 min-w-0 rounded-lg border border-white/10 bg-[#151015] px-3 text-xs font-semibold text-white/80 outline-none focus:border-[#8C2045]/70"
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="az">Name: A–Z</option>
                        <option value="za">Name: Z–A</option>
                    </select>

                </div>
            </div>
        </div>
    );
}
