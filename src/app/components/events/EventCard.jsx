
export default function EventCard({
    title,
    posterUrl,
    posterAlt,
    eventType,
    statusLabel,
    dateLabel,
    locationLabel,
    ticketUrl,
}) {
    return (
        <article className="glass-card group relative isolate overflow-hidden rounded-2xl">

            {/* Event Poster */}
            <div className="relative w-full overflow-hidden bg-[#151515]">

                {posterUrl ? (
                    <img
                        src={posterUrl}
                        alt={posterAlt || `${title} event poster`}
                        loading="lazy"
                        className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                ) : (
                    <div className="flex min-h-[320px] items-center justify-center">
                        <span className="text-sm text-white/40">
                            Poster unavailable
                        </span>
                    </div>
                )}

                {/* Bottom Gradient Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                {/* Event Labels */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">

                    {eventType && (
                        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                            {eventType}
                        </span>
                    )}

                    {statusLabel && (
                        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-md">
                            {statusLabel}
                        </span>
                    )}

                </div>

                {/* Event Information Overlay */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:p-5">

                    <div className="space-y-2">

                        {dateLabel && (
                            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">
                                {dateLabel}
                            </p>
                        )}

                        <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">
                            {title}
                        </h3>

                        {locationLabel && (
                            <p className="text-sm text-white/70">
                                {locationLabel}
                            </p>
                        )}

                    </div>

                    {/* Ticket CTA */}
                    {ticketUrl && (
                        <div>
                            <a
                                href={ticketUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Get tickets for ${title}`}
                                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                                style={{ background: "var(--cta-gradient)" }}
                            >
                                Get Tickets
                                <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    )}

                </div>
            </div>
        </article>
    );
}
