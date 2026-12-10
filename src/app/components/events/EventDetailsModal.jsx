
"use client";

import { useEffect, useRef } from "react";
import {
    FiX,
    FiCalendar,
    FiClock,
    FiMapPin,
    FiArrowUpRight,
    FiMusic,
    FiExternalLink,
} from "react-icons/fi";

// --------------------------------------------------
// Formatting helpers
// --------------------------------------------------

const formatDate = (date) => {
    if (!date) return null;

    const dateString = String(date);

    const parsedDate = new Date(
        /^\d{4}-\d{2}-\d{2}$/.test(dateString)
            ? `${dateString}T12:00:00`
            : dateString
    );

    if (Number.isNaN(parsedDate.getTime())) return null;

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

const formatDateTime = (date, timezone = "Asia/Kolkata") => {
    if (!date) return null;

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return null;

    try {
        return new Intl.DateTimeFormat("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
            timeZone: timezone,
        }).format(parsedDate);
    } catch {
        return parsedDate.toLocaleTimeString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    }
};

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

const getProgramTime = (startTime, endTime) => {
    if (startTime && endTime) {
        return `${startTime} – ${endTime}`;
    }

    if (startTime) return `From ${startTime}`;

    if (endTime) return `Until ${endTime}`;

    return null;
};

// --------------------------------------------------
// Main component
// --------------------------------------------------

export default function EventDetailsModal({ event, onClose }) {
    const targetScrollRef = useRef(0);
    const animationFrameRef = useRef(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    // --------------------------------------------------
    // Background scroll lock and Escape key
    // --------------------------------------------------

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

        const handleEscape = (keyboardEvent) => {
            if (keyboardEvent.key === "Escape") {
                onCloseRef.current?.();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            body.style.position = previousStyles.position;
            body.style.top = previousStyles.top;
            body.style.width = previousStyles.width;
            body.style.overflow = previousStyles.overflow;

            window.removeEventListener("keydown", handleEscape);

            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current);
                animationFrameRef.current = null;
            }

            window.scrollTo(0, scrollY);
        };
    }, []);

    if (!event) return null;

    const isTour = event.type === "tour";

    const bands = Array.isArray(event.bands) ? event.bands : [];
    const stops = Array.isArray(event.stops) ? event.stops : [];

    // Prefer the new program structure.
    // Temporary fallback for older gig records using lineup.
    const program =
        event.program?.length > 0
            ? event.program
            : (event.lineup || []).map((band) => ({
                type: "band",
                name: band.bandName,
                linkUrl: band.linkUrl,
            }));

    const timezone = event.timezone || "Asia/Kolkata";

    const eventDate = formatDate(
        event.eventDate || event.startDateTime
    );

    const startTime = formatDateTime(
        event.startDateTime,
        timezone
    );

    const endTime = formatDateTime(
        event.endDateTime,
        timezone
    );

    const eventTime =
        startTime && endTime
            ? `${startTime} – ${endTime}`
            : startTime
                ? startTime
                : endTime
                    ? `Until ${endTime}`
                    : null;

    const venue = [
        event.venue?.name,
        event.venue?.city,
    ]
        .filter(Boolean)
        .join(", ");

    // --------------------------------------------------
    // Custom wheel scrolling
    // --------------------------------------------------

    const handleModalWheel = (wheelEvent) => {
        wheelEvent.preventDefault();

        const modal = wheelEvent.currentTarget;

        if (animationFrameRef.current === null) {
            targetScrollRef.current = modal.scrollTop;
        }

        targetScrollRef.current += wheelEvent.deltaY;

        targetScrollRef.current = Math.max(
            0,
            Math.min(
                modal.scrollHeight - modal.clientHeight,
                targetScrollRef.current
            )
        );

        if (animationFrameRef.current !== null) return;

        const animateScroll = () => {
            const difference =
                targetScrollRef.current - modal.scrollTop;

            if (Math.abs(difference) < 0.5) {
                modal.scrollTop = targetScrollRef.current;
                animationFrameRef.current = null;
                return;
            }

            // Smooth interpolation.
            // Retained from the agreed modal scrolling behaviour.
            modal.scrollTop += difference * 0.25;

            animationFrameRef.current =
                requestAnimationFrame(animateScroll);
        };

        animationFrameRef.current =
            requestAnimationFrame(animateScroll);
    };

    // --------------------------------------------------
    // Render
    // --------------------------------------------------

    return (
        <div
            className="
                fixed inset-0 z-[100]
                flex items-center justify-center
                overflow-hidden
                bg-black/45 p-3
                backdrop-blur-md
                sm:p-6
            "
            onMouseDown={(mouseEvent) => {
                if (mouseEvent.target === mouseEvent.currentTarget) {
                    onClose();
                }
            }}
            role="presentation"
        >
            {/* Modal Surface */}

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="event-modal-title"
                onWheel={handleModalWheel}
                className="
                    relative flex max-h-[90dvh] w-full max-w-5xl
                    flex-col overflow-x-hidden overflow-y-auto
                    overscroll-y-contain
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
                    className="
                        pointer-events-none absolute inset-0
                        overflow-hidden
                    "
                >
                    <div className="
                        absolute -left-32 -top-32
                        h-96 w-96 rounded-full
                        bg-[#A8A8B8]/10 blur-[110px]
                    " />

                    <div className="
                        absolute -right-32 top-1/4
                        h-96 w-96 rounded-full
                        bg-[#8C2045]/20 blur-[120px]
                    " />

                    <div className="
                        absolute -bottom-40 left-1/3
                        h-96 w-96 rounded-full
                        bg-[#542033]/15 blur-[110px]
                    " />

                    <div className="
                        absolute inset-0
                        bg-gradient-to-br
                        from-white/[0.045]
                        via-transparent to-black/20
                    " />

                    <div className="
                        absolute inset-x-0 top-0 h-px
                        bg-gradient-to-r
                        from-transparent via-white/30 to-transparent
                    " />
                </div>

                {/* Close Button */}

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close event details"
                    className="
                        absolute right-4 top-4 z-30
                        flex h-10 w-10 items-center justify-center
                        rounded-full border border-white/15
                        bg-black/40 text-white/80
                        backdrop-blur-xl
                        transition-all duration-300
                        hover:border-[#C2184B]/50
                        hover:bg-[#641B32]/50
                        hover:text-white
                    "
                >
                    <FiX size={19} />
                </button>

                {/* Modal Content */}

                <div className="relative z-10">

                    {/* Event Overview */}

                    <div className="
                        grid grid-cols-1 gap-6
                        p-5 sm:p-7
                        md:grid-cols-[0.85fr_1.15fr]
                        md:gap-9 md:p-9
                    ">

                        {/* Poster */}

                        <div className="
                            relative mx-auto w-full max-w-sm
                            md:max-w-none
                        ">
                            <div className="
                                relative aspect-[4/5]
                                overflow-hidden rounded-xl
                                border border-white/10
                                bg-black/40
                            ">
                                {event.poster?.url ? (
                                    <img
                                        src={event.poster.url}
                                        alt={`${event.title} event poster`}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="
                                        flex h-full items-center justify-center
                                        bg-gradient-to-br
                                        from-[#28121C] via-[#100D12] to-black
                                        p-6 text-center
                                    ">
                                        <h2 className="
                                            text-3xl font-black
                                            uppercase tracking-tight text-white
                                        ">
                                            {event.title}
                                        </h2>
                                    </div>
                                )}

                                <div className="
                                    pointer-events-none absolute inset-0
                                    bg-gradient-to-t
                                    from-black/40 via-transparent to-black/10
                                " />
                            </div>
                        </div>

                        {/* Event Information */}

                        <div className="flex flex-col justify-center">

                            <p className="
                                mb-3 text-[10px] font-bold
                                uppercase tracking-[0.3em]
                                text-[#C16A7C]
                            ">
                                DXM Presents / {isTour ? "Tour Details" : "Event Details"}
                            </p>

                            <h2
                                id="event-modal-title"
                                className="
                                    max-w-xl text-2xl font-black
                                    uppercase leading-[1.05]
                                    tracking-tight text-white
                                    sm:text-3xl lg:text-4xl
                                "
                            >
                                {event.title}
                            </h2>

                            {/* Event Description */}

                            {event.description && (
                                <p className="
                                    mt-5 text-sm leading-7
                                    text-white/65
                                ">
                                    {event.description}
                                </p>
                            )}

                            {/* Gig Information */}

                            {!isTour && (
                                <div className="
                                    mt-7 space-y-4
                                    border-t border-white/10 pt-5
                                ">

                                    {eventDate && (
                                        <div className="
                                            flex items-center gap-3
                                            text-sm text-white/65
                                        ">
                                            <FiCalendar className="
                                                shrink-0 text-[#C16A7C]
                                            " />

                                            <span>{eventDate}</span>
                                        </div>
                                    )}

                                    {eventTime && (
                                        <div className="
                                            flex items-center gap-3
                                            text-sm text-white/65
                                        ">
                                            <FiClock className="
                                                shrink-0 text-[#C16A7C]
                                            " />

                                            <span>{eventTime}</span>
                                        </div>
                                    )}

                                    {venue && (
                                        <div className="
                                            flex items-center gap-3
                                            text-sm text-white/65
                                        ">
                                            <FiMapPin className="
                                                shrink-0 text-[#C16A7C]
                                            " />

                                            <span>{venue}</span>
                                        </div>
                                    )}

                                    {event.venue?.address && (
                                        <p className="
                                            pl-7 text-xs leading-6
                                            text-white/40
                                        ">
                                            {event.venue.address}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Tour Information */}

                            {isTour && (
                                <>
                                    {bands.length > 0 && (
                                        <div className="mt-7">
                                            <p className="
                                                mb-3 text-[10px] font-bold
                                                uppercase tracking-[0.22em]
                                                text-white/40
                                            ">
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
                                                            className="
                                                                rounded-full
                                                                border border-white/10
                                                                bg-white/[0.05]
                                                                px-3 py-2
                                                                text-xs font-semibold
                                                                uppercase tracking-wide
                                                                text-white/85
                                                            "
                                                        >
                                                            {bandName}
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    <div className="
                                        mt-7 flex items-center gap-3
                                        border-t border-white/10
                                        pt-5 text-xs text-white/50
                                    ">
                                        <FiMapPin className="
                                            shrink-0 text-[#C16A7C]
                                        " />

                                        <span>{stops.length} Tour Stops</span>
                                    </div>
                                </>
                            )}

                            {/* Gig Ticketing */}

                            {!isTour && (
                                <div className="mt-7">
                                    {event.isFree ? (
                                        <span className="
                                            inline-flex items-center
                                            rounded-full border
                                            border-[#C16A7C]/30
                                            bg-[#641B32]/20
                                            px-4 py-2
                                            text-[10px] font-bold
                                            uppercase tracking-[0.16em]
                                            text-[#D99AA9]
                                        ">
                                            Free Entry
                                        </span>
                                    ) : event.ticketing?.url &&
                                        getSafeUrl(event.ticketing.url) ? (
                                        <a
                                            href={getSafeUrl(event.ticketing.url)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                                                main-cta shine
                                                flex min-h-11 w-full
                                                items-center justify-center gap-2
                                                !py-3 text-xs
                                            "
                                        >
                                            Get Tickets
                                            <FiArrowUpRight size={16} />
                                        </a>
                                    ) : null}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Gig Program */}

                    {!isTour && program.length > 0 && (
                        <div className="
                            border-t border-white/10
                            bg-black/15
                            px-5 py-7
                            sm:px-7 md:px-9 md:py-9
                        ">

                            <div className="mb-6">
                                <p className="
                                    text-[10px] font-bold
                                    uppercase tracking-[0.25em]
                                    text-[#C16A7C]
                                ">
                                    Event Schedule
                                </p>

                                <h3 className="
                                    mt-2 text-xl font-black
                                    uppercase tracking-tight
                                    text-white sm:text-2xl
                                ">
                                    Program
                                </h3>
                            </div>

                            <div className="space-y-3">
                                {program.map((item, index) => {
                                    if (!item.name) return null;

                                    const itemUrl = getSafeUrl(item.linkUrl);
                                    const itemTime = getProgramTime(
                                        item.startTime,
                                        item.endTime
                                    );

                                    return (
                                        <div
                                            key={`${item.type}-${item.name}-${index}`}
                                            className="
                                                rounded-xl
                                                border border-white/10
                                                bg-white/[0.035]
                                                p-4 backdrop-blur-xl
                                                transition-colors duration-300
                                                hover:border-white/20
                                                sm:p-5
                                            "
                                        >
                                            <div className="
                                                flex flex-col gap-3
                                                sm:flex-row
                                                sm:items-start
                                                sm:justify-between
                                            ">
                                                <div className="min-w-0">

                                                    <div className="
                                                        mb-2 flex items-center gap-2
                                                    ">
                                                        <FiMusic className="
                                                            shrink-0 text-[#C16A7C]
                                                        " />

                                                        <span className="
                                                            text-[9px] font-bold
                                                            uppercase tracking-[0.2em]
                                                            text-white/40
                                                        ">
                                                            {item.type === "activity"
                                                                ? "Activity"
                                                                : "Band"}
                                                        </span>
                                                    </div>

                                                    {itemUrl ? (
                                                        <a
                                                            href={itemUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="
                                                                inline-flex items-center
                                                                gap-2 text-base
                                                                font-bold uppercase
                                                                tracking-wide text-white
                                                                transition-colors
                                                                hover:text-[#D99AA9]
                                                            "
                                                        >
                                                            {item.name}
                                                            <FiExternalLink
                                                                size={14}
                                                                className="shrink-0"
                                                            />
                                                        </a>
                                                    ) : (
                                                        <h4 className="
                                                            text-base font-bold
                                                            uppercase tracking-wide
                                                            text-white
                                                        ">
                                                            {item.name}
                                                        </h4>
                                                    )}

                                                    {item.description && (
                                                        <p className="
                                                            mt-2 text-xs
                                                            leading-6 text-white/50
                                                        ">
                                                            {item.description}
                                                        </p>
                                                    )}
                                                </div>

                                                {itemTime && (
                                                    <div className="
                                                        shrink-0
                                                        rounded-lg
                                                        border border-white/10
                                                        bg-black/20
                                                        px-3 py-2
                                                        text-xs font-semibold
                                                        text-white/65
                                                    ">
                                                        {itemTime}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Tour Stops */}

                    {isTour && (
                        <div className="
                            border-t border-white/10
                            bg-black/15
                            px-5 py-7
                            sm:px-7 md:px-9 md:py-9
                        ">

                            <div className="mb-6">
                                <p className="
                                    text-[10px] font-bold
                                    uppercase tracking-[0.25em]
                                    text-[#C16A7C]
                                ">
                                    The Journey
                                </p>

                                <h3 className="
                                    mt-2 text-xl font-black
                                    uppercase tracking-tight
                                    text-white sm:text-2xl
                                ">
                                    Tour Stops
                                </h3>
                            </div>

                            {stops.length > 0 ? (
                                <div className="space-y-3">
                                    {stops.map((stop, index) => {
                                        const ticketUrl = getSafeUrl(
                                            stop.ticketing?.url
                                        );

                                        return (
                                            <div
                                                key={`${stop.city || "stop"}-${stop.date || index}-${index}`}
                                                className="
                                                    rounded-xl
                                                    border border-white/10
                                                    bg-white/[0.035]
                                                    p-4 backdrop-blur-xl
                                                    transition-colors duration-300
                                                    hover:border-white/20
                                                    sm:p-5
                                                "
                                            >
                                                <div className="
                                                    flex flex-col gap-4
                                                    sm:flex-row
                                                    sm:items-center
                                                    sm:justify-between
                                                ">

                                                    <div className="min-w-0">
                                                        <div className="
                                                            flex items-center gap-2
                                                        ">
                                                            <FiMapPin className="
                                                                shrink-0 text-[#C16A7C]
                                                            " />

                                                            <h4 className="
                                                                text-base font-bold
                                                                uppercase tracking-wide
                                                                text-white
                                                            ">
                                                                {stop.city || "Location TBA"}
                                                            </h4>
                                                        </div>

                                                        {stop.eventName && (
                                                            <p className="
                                                                mt-2 text-xs
                                                                text-white/60
                                                            ">
                                                                {stop.eventName}
                                                            </p>
                                                        )}

                                                        {stop.date && (
                                                            <div className="
                                                                mt-2 flex items-center
                                                                gap-2 text-xs
                                                                text-white/45
                                                            ">
                                                                <FiCalendar />
                                                                <span>
                                                                    {formatDate(stop.date)}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="
                                                        w-full shrink-0
                                                        sm:w-auto sm:min-w-[210px]
                                                    ">
                                                        {ticketUrl && (
                                                            <a
                                                                href={ticketUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="
                                                                    main-cta shine
                                                                    flex min-h-11 w-full
                                                                    items-center
                                                                    justify-center gap-2
                                                                    !py-3 text-xs
                                                                "
                                                            >
                                                                Book Tickets
                                                                <FiArrowUpRight size={16} />
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="
                                    rounded-xl border border-white/10
                                    bg-white/[0.035] p-6
                                    text-center text-sm text-white/45
                                ">
                                    Tour stop details will be announced soon.
                                </div>
                            )}
                        </div>
                    )}

                    {/* Modal Footer */}

                    <div className="
                        flex flex-col items-center justify-between
                        gap-3 border-t border-white/10
                        px-5 py-5
                        sm:flex-row sm:px-9
                    ">
                        <p className="
                            text-[9px] font-semibold
                            uppercase tracking-[0.2em]
                            text-white/30
                        ">
                            DXM India / Underground Culture
                        </p>

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                text-xs font-bold uppercase
                                tracking-[0.16em]
                                text-white/60
                                transition-colors hover:text-white
                            "
                        >
                            Close Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
