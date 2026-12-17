
"use client";

import Image from "next/image";
import GlassCard from "../ui/GlassCard";

export default function EventCard({
    event,
    title,
    posterUrl,
    eventType,
    statusLabel,
    dateLabel,
    timeLabel,
    venueLabel,
    locationLabel,
    ticketUrl,
    isFree,
    shareUrl,
    onOpenDetails,
}) {
    const isTour = eventType === "tour";

    const handleShare = async (clickEvent) => {
        clickEvent.stopPropagation();

        const url = shareUrl
            ? new URL(shareUrl, window.location.origin).toString()
            : window.location.href;

        try {
            if (navigator.share) {
                await navigator.share({
                    title,
                    text: `Check out ${title} - DXM India`,
                    url,
                });
            } else {
                await navigator.clipboard.writeText(url);
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Unable to share event:", error);
            }
        }
    };

    const handleCardKeyDown = (keyboardEvent) => {
        if (keyboardEvent.target !== keyboardEvent.currentTarget) return;

        if (keyboardEvent.key === "Enter" || keyboardEvent.key === " ") {
            keyboardEvent.preventDefault();
            onOpenDetails?.(event);
        }
    };

    return (
        <div
            role="button"
            tabIndex={0}
            aria-label={`View details for ${title}`}
            onClick={() => onOpenDetails?.(event)}
            onKeyDown={handleCardKeyDown}
            className="h-full cursor-pointer"
        >
        <GlassCard
            variant="default"
            hover
            className="group flex h-full flex-col"
        >
            {/* Poster */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#090909]">

                {posterUrl ? (
                        <Image
                            src={posterUrl}
                            alt={`${title} event poster`}
                            width={600}
                            height={800}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                ) : (
                    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#100A0D] p-5 sm:p-7">

                        <div
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{
                                background: `
                                    radial-gradient(
                                        ellipse at 75% 35%,
                                        rgba(112, 25, 44, 0.45),
                                        transparent 55%
                                    ),
                                    radial-gradient(
                                        ellipse at 15% 85%,
                                        rgba(75, 15, 29, 0.3),
                                        transparent 55%
                                    )
                                `,
                            }}
                        />

                        <div className="absolute inset-[10px] border border-white/[0.08]" />

                        <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-3">
                            <span className="pt-5 text-xs font-bold tracking-[0.25em] text-white">
                                DXM INDIA
                            </span>

                            <span className="text-[9px] tracking-[0.18em] text-white/40">
                                LIVE / UNDERGROUND
                            </span>
                        </div>

                        <div className="relative z-10 py-8">
                            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C16A7C]">
                                {eventType || "LIVE EVENT"}
                            </p>

                            <h3 className="break-words text-4xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-white sm:text-5xl">
                                {title || "EVENT TBA"}
                            </h3>

                            <div className="mt-6 h-[2px] w-12 bg-[#A83B50]" />
                        </div>

                        <div className="relative z-10 border-t border-white/15 pt-3 text-[9px] uppercase tracking-[0.2em] text-white/40">
                            DXM / UNDERGROUND CULTURE
                        </div>
                    </div>
                )}

                {/* Poster Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

                {/* Badges */}
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    {eventType && (
                        <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white backdrop-blur-xl">
                            {eventType}
                        </span>
                    )}

                    {statusLabel && (
                        <span className="rounded-full border border-[#C2184B]/40 bg-[#641B32]/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-widest text-white backdrop-blur-xl">
                            {statusLabel}
                        </span>
                    )}
                </div>
            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">

                {/* Title and Share */}
                <div className="flex items-start justify-between gap-3">
                    <h3 className="flex-1 text-lg font-bold uppercase leading-tight tracking-tight text-white sm:text-xl">
                        {title}
                    </h3>

                    <button
                        type="button"
                        onClick={handleShare}
                        aria-label={`Share ${title}`}
                        title="Share event"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:border-[#8C2045]/50 hover:bg-[#641B32]/40 hover:text-white"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="18" cy="5" r="3" />
                            <circle cx="6" cy="12" r="3" />
                            <circle cx="18" cy="19" r="3" />
                            <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
                        </svg>
                    </button>
                </div>

                {/* Event Information */}
                <div className="my-5 grid grid-cols-2 gap-3 border-y border-white/10 py-4">

                    {/* Date and Time */}
                    <div className="space-y-3">
                        <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/40">
                                Date
                            </p>
                            <p className="text-xs font-medium text-white/90">
                                {dateLabel || "TBA"}
                            </p>
                        </div>

                            {!isTour && (
                                <div>
                                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/40">
                                        Time
                                    </p>
                                    <p className="text-xs font-medium text-white/90">
                                        {timeLabel || "TBA"}
                                    </p>
                                </div>
                            )}
                    </div>

                    {/* Venue and Location */}
                    <div className="space-y-3 border-l border-white/10 pl-3">
                        <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/40">
                                    {isTour ? "Stops" : "Venue"}
                            </p>
                            <p className="text-xs font-medium text-white/90">
                                {venueLabel || "TBA"}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/40">
                                    {isTour ? "Cities" : "Location"}
                            </p>
                            <p className="text-xs font-medium text-white/90">
                                {locationLabel || "TBA"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-auto">

                    {isTour ? (
                            <button
                                type="button"
                                onClick={(clickEvent) => {
                                    clickEvent.stopPropagation();
                                    onOpenDetails?.(event);
                                }}
                                className="main-cta shine flex w-full items-center justify-center gap-2 !py-3 text-xs"
                            >
                                Explore Tour ↗
                            </button>
                    ) : isFree ? (
                        <div className="flex w-full items-center justify-center rounded-full border border-[#8C2045]/50 bg-[#641B32]/25 py-3 text-xs font-bold uppercase tracking-widest text-white">
                            Free Entry
                        </div>
                    ) : ticketUrl ? (
                                    <a
                                        href={ticketUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(clickEvent) => clickEvent.stopPropagation()}
                                        className="main-cta shine flex w-full items-center justify-center gap-2 !py-3 text-xs"
                                    >
                                        Get Tickets ↗
                                    </a>
                    ) : (
                        <div className="flex w-full items-center justify-center rounded-full border border-white/10 bg-white/[0.04] py-3 text-xs font-semibold uppercase tracking-widest text-white/40">
                            Tickets Coming Soon
                        </div>
                    )}

                </div>
            </div>
        </GlassCard>
        </div>
    );
}
