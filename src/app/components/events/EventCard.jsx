
const getTitleSize = (title = "") => {
    const length = title.length;

    if (length > 38) return "text-3xl sm:text-4xl";
    if (length > 25) return "text-4xl sm:text-5xl";
    if (length > 15) return "text-5xl sm:text-6xl";

    return "text-6xl sm:text-7xl";
};

export default function EventCard({
    title,
    posterUrl,
    eventType,
    statusLabel,
    dateLabel,
    locationLabel,
    ticketUrl,
}) {
    return (
        <article className="glass-card group relative isolate overflow-hidden">

            {/* Poster Container */}
            <div className="relative w-full overflow-hidden bg-[#090909]">

                {/* Uploaded Event Poster */}
                {posterUrl ? (
                    <>
                        <img
                            src={posterUrl}
                            alt={`${title} event poster`}
                            loading="lazy"
                            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:p-5">

                            {dateLabel && (
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">
                                    {dateLabel}
                                </p>
                            )}

                            <h3 className="text-xl font-bold uppercase leading-tight text-white sm:text-2xl">
                                {title}
                            </h3>

                            {locationLabel && (
                                <p className="text-sm text-white/70">
                                    {locationLabel}
                                </p>
                            )}

                        </div>
                    </>
                ) : (

                    /* Editorial Default Poster */
                    <div className="relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden border border-[#762b3b]/60 bg-[#090909] p-5 sm:p-7">

                        {/* Dark Red Ambient Glow */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                                background: `
                                    radial-gradient(
                                        ellipse at 75% 35%,
                                        rgba(112, 25, 44, 0.38),
                                        transparent 55%
                                    ),
                                    radial-gradient(
                                        ellipse at 15% 85%,
                                        rgba(75, 15, 29, 0.28),
                                        transparent 55%
                                    )
                                `,
                            }}
                        />

                        {/* Subtle Inner Border */}
                        <div className="pointer-events-none absolute inset-[9px] border border-white/[0.07]" />

                        {/* Poster Header */}
                        <div className="relative z-10 flex items-start justify-between gap-2 border-b border-white/15 pb-3">

                            <span className="text-xs font-bold uppercase tracking-[0.25em] text-white">
                                DXM INDIA
                            </span>

                            <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/40">
                                LIVE / UNDERGROUND
                            </span>

                        </div>

                        {/* Editorial Event Information */}
                        <div className="relative z-10 flex flex-1 flex-col justify-center py-8">

                            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c16a7c]">
                                {eventType || "LIVE EVENT"}
                            </p>

                            <h3
                                className={`${getTitleSize(title)} break-words font-black uppercase leading-[0.88] tracking-[-0.055em] text-white`}
                            >
                                {title || "EVENT TBA"}
                            </h3>

                            <div className="mt-6 h-[2px] w-12 bg-[#a83b50]" />

                            <div className="mt-5 flex flex-col gap-2">

                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                                    {dateLabel || "DATE TBA"}
                                </p>

                                <p className="text-xs uppercase tracking-[0.12em] text-white/50">
                                    {locationLabel || "LOCATION TBA"}
                                </p>

                            </div>

                        </div>

                        {/* Poster Footer */}
                        <div className="relative z-10 flex items-end justify-between border-t border-white/15 pt-3">

                            <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                                DXM / UNDERGROUND CULTURE
                            </span>

                            <svg
                                viewBox="0 0 40 40"
                                className="h-8 w-8 text-[#a83b50]"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                aria-hidden="true"
                            >
                                <path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" />
                            </svg>

                        </div>

                    </div>
                )}

                {/* Event Badges */}
                <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between gap-2">

                    {eventType && (
                        <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-md">
                            {eventType}
                        </span>
                    )}

                    {statusLabel && (
                        <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-md">
                            {statusLabel}
                        </span>
                    )}

                </div>

                {/* Ticket CTA */}
                {ticketUrl && (
                    <div className="relative z-20 p-4 sm:p-5">
                        <a
                            href={ticketUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Get tickets for ${title}`}
                            className="main-cta shine inline-flex !px-5 !py-2.5 text-xs"
                        >
                            Get Tickets
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                )}

            </div>
        </article>
    );
}
