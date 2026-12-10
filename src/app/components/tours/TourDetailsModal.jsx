
"use client";

import { useEffect, useRef } from "react";
import {
    FiX,
    FiCalendar,
    FiMapPin,
    FiArrowUpRight,
} from "react-icons/fi";

const formatDate = (date) => {
    if (!date) return "Date TBA";

    const parsedDate = new Date(`${date}T12:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

export default function TourDetailsModal({ tour, onClose }) {
    
    
    const targetScrollRef = useRef(0);
    const animationFrameRef = useRef(null);


    useEffect(() => {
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

        const handleEscape = (event) => {
            if (event.key === "Escape") onClose();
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
    }, [onClose]);


    if (!tour) return null;

    const bands = tour.bands || [];
    const stops = tour.stops || [];

    const handleModalWheel = (event) => {
        event.preventDefault();

        const modal = event.currentTarget;

        // Start from the current position when no animation is running.
        if (animationFrameRef.current === null) {
            targetScrollRef.current = modal.scrollTop;
        }

        // Accumulate wheel movement.
        targetScrollRef.current += event.deltaY;

        // Keep the target within scroll boundaries.
        targetScrollRef.current = Math.max(
            0,
            Math.min(
                modal.scrollHeight - modal.clientHeight,
                targetScrollRef.current
            )
        );

        // Avoid starting multiple animation loops.
        if (animationFrameRef.current !== null) return;

        const animateScroll = () => {
            const difference = targetScrollRef.current - modal.scrollTop;

            if (Math.abs(difference) < 0.5) {
                modal.scrollTop = targetScrollRef.current;
                animationFrameRef.current = null;
                return;
            }

            // Smooth interpolation.
            modal.scrollTop += difference * 0.05;

            animationFrameRef.current =
                requestAnimationFrame(animateScroll);
        };

        animationFrameRef.current =
            requestAnimationFrame(animateScroll);
    };
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/45 p-3 backdrop-blur-md sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            role="presentation"
        >
            {/* Modal Surface */}
            <div
                role="dialog"
                aria-modal="true"
                onWheel={handleModalWheel}
                aria-labelledby="tour-modal-title"
                className="
    relative flex max-h-[90dvh] w-full max-w-5xl
    flex-col overflow-x-hidden overflow-y-auto
    overscroll-y-contain scroll-smooth
    rounded-2xl border border-white/15
    bg-[#17171D]/80
    shadow-[0_25px_100px_rgba(0,0,0,0.7)]
    backdrop-blur-2xl
"
                style={{
                    WebkitBackdropFilter: "blur(32px) saturate(160%)",
                    backdropFilter: "blur(32px) saturate(160%)",
                }}
            >
                {/* Ambient Glass Background */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#A8A8B8]/10 blur-[110px]" />

                    <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#8C2045]/20 blur-[120px]" />

                    <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-[#542033]/15 blur-[110px]" />

                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.045] via-transparent to-black/20" />

                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                </div>

                {/* Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close tour details"
                    className="
                        absolute right-4 top-4 z-30
                        flex h-10 w-10 items-center justify-center
                        rounded-full border border-white/15
                        bg-black/40 text-white/80 backdrop-blur-xl
                        transition-all duration-300
                        hover:border-[#C2184B]/50
                        hover:bg-[#641B32]/50 hover:text-white
                    "
                >
                    <FiX size={19} />
                </button>

                {/* Modal Content */}
                <div className="relative z-10">

                    {/* Tour Overview */}
                    <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 md:grid-cols-[0.85fr_1.15fr] md:gap-9 md:p-9">

                        {/* Poster */}
                        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-black/40">
                                {tour.poster?.url ? (
                                    <img
                                        src={tour.poster.url}
                                        alt={`${tour.title} tour poster`}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#28121C] via-[#100D12] to-black p-6 text-center">
                                        <h2 className="text-3xl font-black uppercase tracking-tight text-white">
                                            {tour.title}
                                        </h2>
                                    </div>
                                )}

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                            </div>
                        </div>

                        {/* Tour Information */}
                        <div className="flex flex-col justify-center">

                            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#C16A7C]">
                                DXM Presents / Tour Details
                            </p>

                            <h2
                                id="tour-modal-title"
                                className="max-w-xl text-2xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-3xl lg:text-4xl"
                            >
                                {tour.title}
                            </h2>

                            {tour.description && (
                                <p className="mt-5 text-sm leading-7 text-white/65">
                                    {tour.description}
                                </p>
                            )}

                            {/* Participating Bands */}
                            {bands.length > 0 && (
                                <div className="mt-7">
                                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">
                                        Featuring
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {bands.map((band, index) => {
                                            const bandName =
                                                typeof band === "string"
                                                    ? band
                                                    : band.bandName;

                                            if (!bandName) return null;

                                            return (
                                                <span
                                                    key={`${bandName}-${index}`}
                                                    className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white/85"
                                                >
                                                    {bandName}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5 text-xs text-white/50">
                                <FiMapPin className="shrink-0 text-[#C16A7C]" />
                                <span>
                                    {stops.length} Tour Stops
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Tour Stops */}
                    <div className="border-t border-white/10 bg-black/15 px-5 py-7 sm:px-7 md:px-9 md:py-9">

                        <div className="mb-6">
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C16A7C]">
                                The Journey
                            </p>

                            <h3 className="mt-2 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                                Tour Stops
                            </h3>
                        </div>

                        {stops.length > 0 ? (
                            <div className="space-y-3">
                                {stops.map((stop, index) => (
                                    <div
                                        key={`${stop.city || "stop"}-${stop.date || index}-${index}`}
                                        className="
                                            rounded-xl border border-white/10
                                            bg-white/[0.035] p-4
                                            backdrop-blur-xl
                                            transition-colors duration-300
                                            hover:border-white/20
                                            sm:p-5
                                        "
                                    >
                                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                            {/* City and Date */}
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <FiMapPin className="shrink-0 text-[#C16A7C]" />

                                                    <h4 className="text-base font-bold uppercase tracking-wide text-white">
                                                        {stop.city || "Location TBA"}
                                                    </h4>
                                                </div>

                                                {stop.eventName && (
                                                    <p className="mt-2 text-xs text-white/60">
                                                        {stop.eventName}
                                                    </p>
                                                )}

                                                <div className="mt-2 flex items-center gap-2 text-xs text-white/45">
                                                    <FiCalendar />
                                                    <span>{formatDate(stop.date)}</span>
                                                </div>
                                            </div>

                                            {/* City-specific Ticketing */}
                                            <div className="w-full shrink-0 sm:w-auto sm:min-w-[210px]">

                                                {stop.ticketing?.url ? (
                                                    <a
                                                        href={stop.ticketing.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="
                                                            main-cta shine
                                                            flex min-h-11 w-full
                                                            items-center justify-center gap-2
                                                            !py-3 text-xs
                                                        "
                                                    >
                                                        Book Tickets
                                                        <FiArrowUpRight size={16} />
                                                    </a>
                                                ) : (
                                                    <div className="space-y-3">
                                                        <div className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2.5 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">
                                                            Tickets Coming Soon
                                                        </div>

                                                        <p className="text-center text-[11px] text-white/45">
                                                            Want to know when tickets go live?
                                                        </p>

                                                        <button
                                                            type="button"
                                                            disabled
                                                            aria-disabled="true"
                                                            title="Newsletter subscription coming soon"
                                                            className="
                                                                flex min-h-10 w-full
                                                                cursor-not-allowed items-center
                                                                justify-center rounded-lg
                                                                border border-[#8C2045]/35
                                                                bg-[#641B32]/15 px-3 py-2
                                                                text-[10px] font-bold
                                                                uppercase tracking-[0.12em]
                                                                text-[#C16A7C]/70
                                                            "
                                                        >
                                                            Join DXM Newsletter
                                                        </button>
                                                    </div>
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-xl border border-white/10 bg-white/[0.035] p-6 text-center text-sm text-white/45">
                                Tour stop details will be announced soon.
                            </div>
                        )}
                    </div>

                    {/* Modal Footer */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-5 sm:flex-row sm:px-9">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/30">
                            DXM India / Underground Culture
                        </p>

                        <button
                            type="button"
                            onClick={onClose}
                            className="text-xs font-bold uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-white"
                        >
                            Close Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
