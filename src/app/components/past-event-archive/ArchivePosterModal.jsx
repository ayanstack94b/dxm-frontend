
"use client";

import { useEffect } from "react";
import {
    FiX,
    FiCalendar,
    FiMapPin,
    FiDownload,
    FiArrowUpRight,
} from "react-icons/fi";

const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(`${date}T12:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
    });
};

export default function ArchivePosterModal({ event, onClose }) {
    useEffect(() => {
        if (!event) return;

        const scrollY = window.scrollY;
        const body = document.body;

        const previousStyles = {
            position: body.style.position,
            top: body.style.top,
            width: body.style.width,
            overflow: body.style.overflow,
        };

        body.style.position = "fixed";
        body.style.top = `-${scrollY}px`;
        body.style.width = "100%";
        body.style.overflow = "hidden";

        const handleEscape = (keyboardEvent) => {
            if (keyboardEvent.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            body.style.position = previousStyles.position;
            body.style.top = previousStyles.top;
            body.style.width = previousStyles.width;
            body.style.overflow = previousStyles.overflow;

            window.removeEventListener("keydown", handleEscape);

            window.scrollTo(0, scrollY);
        };
    }, [event, onClose]);

    if (!event) return null;

    const posterUrl = event.poster?.url;
    const title = event.title || "Untitled Event";

    const isTour = event.archiveType === "tour";


    const program =
        event.program?.length > 0
            ? event.program
            : (event.lineup || []).map((band) => ({
                type: "band",
                name: band.bandName,
                linkUrl: band.linkUrl,
            }));

    const bandLineup = program.filter(
        (item) => item.type === "band" && item.name
    );

    const getSafeUrl = (value) => {
        if (!value || typeof value !== "string") return null;

        try {
            const url = new URL(value);

            if (!["http:", "https:"].includes(url.protocol)) {
                return null;
            }

            return url.href;
        } catch {
            return null;
        }
    };



    const eventDate = isTour ? "" : event.eventDate || "";

    const venue = event.venue?.name;
    const city = event.venue?.city;

    const location = [venue, city]
        .filter(Boolean)
        .join(" · ");

    const tourStops = isTour
        ? [...(event.stops || [])].sort((a, b) =>
            (a.date || "").localeCompare(b.date || "")
        )
        : [];

    const handleDownload = async () => {
        if (!posterUrl) return;

        try {
            const response = await fetch(posterUrl);

            if (!response.ok) {
                throw new Error("Unable to download poster.");
            }

            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = objectUrl;
            link.download = `${title
                .replace(/[^a-z0-9]+/gi, "-")
                .replace(/^-|-$/g, "") || "dxm-poster"}.jpg`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(objectUrl);
        } catch (error) {
            console.error("Poster download failed:", error);

            // Fallback: open the original poster.
            window.open(posterUrl, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/55 p-3 backdrop-blur-md sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            role="presentation"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="archive-modal-title"
                className="
                    relative flex max-h-[92dvh] w-full max-w-5xl
                    flex-col overflow-x-hidden overflow-y-auto
                    overscroll-y-contain
                    rounded-2xl border border-white/15
                    bg-[#17171D]/90
                    shadow-[0_25px_100px_rgba(0,0,0,0.7)]
                    backdrop-blur-2xl
                    md:grid md:grid-cols-[0.9fr_1.1fr]
                "
                style={{
                    WebkitBackdropFilter: "blur(32px) saturate(160%)",
                    backdropFilter: "blur(32px) saturate(160%)",
                }}
            >
                {/* Ambient background */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/[0.06] blur-[110px]" />
                    <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#8C2045]/20 blur-[120px]" />
                    <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-[#542033]/15 blur-[110px]" />
                </div>

                {/* Close button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close poster preview"
                    className="
                        absolute right-4 top-4 z-30
                        flex h-10 w-10 items-center justify-center
                        rounded-full border border-white/15
                        bg-black/60 text-white/80 backdrop-blur-xl
                        transition-all duration-300
                        hover:border-[#C2184B]/50
                        hover:bg-[#641B32]/60 hover:text-white
                    "
                >
                    <FiX size={19} />
                </button>

                {/* Poster */}
                <div className="relative z-10 flex items-center justify-center border-b border-white/10 bg-black/20 p-5 sm:p-8 md:border-b-0 md:border-r">
                    <div className="relative w-full max-w-sm overflow-hidden rounded-xl border border-white/10 bg-black/40">
                        {posterUrl ? (
                            <img
                                src={posterUrl}
                                alt={`${title} full poster`}
                                className="max-h-[65dvh] w-full object-contain md:max-h-[78dvh]"
                            />
                        ) : (
                            <div className="flex aspect-[3/4] items-center justify-center bg-gradient-to-br from-[#28121C] via-[#100D12] to-black p-6 text-center">
                                <div>
                                    <span className="text-6xl">🤘</span>
                                    <h2 className="mt-5 text-2xl font-black uppercase text-white">
                                        {title}
                                    </h2>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Event information */}
                <div className="relative z-10 flex flex-col justify-center p-6 sm:p-9 md:p-10">

                    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#C16A7C]">
                        DXM Presents / {isTour ? "Tour Archive" : "Event Archive"}
                    </p>

                    <h2
                        id="archive-modal-title"
                        className="max-w-xl text-2xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-3xl lg:text-4xl"
                    >
                        {title}
                    </h2>

                    {event.description && (
                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
                            {event.description}
                        </p>
                    )}

                    {/* Band Lineup */}
                    {bandLineup.length > 0 && (
                        <div className="mt-6">
                            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">
                                Band Lineup
                            </p>

                            <ul className="space-y-2">
                                {bandLineup.map((band, index) => {
                                    const bandUrl = getSafeUrl(band.linkUrl);

                                    return (
                                        <li
                                            key={`${band.name}-${index}`}
                                            className="flex items-center gap-3 text-sm"
                                        >
                                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C16A7C]" />

                                            {bandUrl ? (
                                                <a
                                                    href={bandUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 font-semibold text-white/85 transition-colors hover:text-[#D99AA9]"
                                                >
                                                    {band.name}
                                                    <FiArrowUpRight size={14} />
                                                </a>
                                            ) : (
                                                <span className="font-semibold text-white/85">
                                                    {band.name}
                                                </span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    )}

                    <div className="mt-8 space-y-5 border-y border-white/10 py-6">

                        {isTour ? (
                            <div className="flex items-start gap-4">
                                <FiCalendar className="mt-0.5 shrink-0 text-[#C16A7C]" />

                                <div className="min-w-0 flex-1">
                                    <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">
                                        Tour Stops & Dates
                                    </p>

                                    {tourStops.length > 0 ? (
                                        <div className="space-y-3">
                                            {tourStops.map((stop, index) => (
                                                <div
                                                    key={`${stop.city}-${stop.date}-${index}`}
                                                    className="flex flex-col gap-1 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                                                >
                                                    <p className="text-sm font-semibold text-white/90">
                                                        {stop.city || "Location unavailable"}
                                                    </p>

                                                    <p className="text-xs text-white/55">
                                                        {formatDate(stop.date)}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-white/50">
                                            Tour dates unavailable
                                        </p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Gig Date */}
                                <div className="flex items-start gap-4">
                                    <FiCalendar className="mt-0.5 shrink-0 text-[#C16A7C]" />

                                    <div>
                                        <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">
                                            Date
                                        </p>

                                        <p className="text-sm font-medium text-white/85">
                                            {formatDate(eventDate)}
                                        </p>
                                    </div>
                                </div>

                                {/* Gig Venue and Location */}
                                <div className="flex items-start gap-4">
                                    <FiMapPin className="mt-0.5 shrink-0 text-[#C16A7C]" />

                                    <div>
                                        <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">
                                            Venue / Location
                                        </p>

                                        <p className="text-sm font-medium text-white/85">
                                            {location || "Location unavailable"}
                                        </p>
                                    </div>
                                </div>
                            </>
                        )}

                    </div>

                    {/* Download CTA */}
                    {posterUrl && (
                        <button
                            type="button"
                            onClick={handleDownload}
                            className="main-cta shine mt-7 flex min-h-12 w-full items-center justify-center gap-3 !py-4 text-xs"
                        >
                            <FiDownload size={16} />
                            Download Poster
                            <FiArrowUpRight size={16} />
                        </button>
                    )}

                    <p className="mt-6 text-center text-[9px] font-semibold uppercase tracking-[0.2em] text-white/30">
                        DXM India / Underground Culture
                    </p>

                </div>
            </div>
        </div>
    );
}
