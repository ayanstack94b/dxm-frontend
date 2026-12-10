
"use client";

export default function ArchivePosterCard({ event, onClick }) {
    const posterUrl = event.poster?.url;
    const title = event.title || "Untitled Event";

    return (
        <button
            type="button"
            onClick={() => onClick?.(event)}
            aria-label={`View poster for ${title}`}
            className="group w-full cursor-pointer text-left"
        >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10 bg-[#100B0E]">

                {posterUrl ? (
                    <img
                        src={posterUrl}
                        alt={`${title} poster`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-5 bg-gradient-to-br from-[#241019] via-[#100B0E] to-[#090909]">
                        <span className="text-6xl" aria-hidden="true">
                            🤘
                        </span>

                        <div className="px-5 text-center">
                            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#C16A7C]">
                                DXM India
                            </p>

                            <h3 className="mt-3 break-words text-xl font-black uppercase leading-tight text-white">
                                {title}
                            </h3>
                        </div>
                    </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute left-3 top-3">
                    <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white backdrop-blur-lg">
                        {event.archiveType === "tour" ? "Tour" : "Event"}
                    </span>
                </div>

                <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-lg transition-all duration-300 group-hover:opacity-100">
                    <span aria-hidden="true">↗</span>
                </div>
            </div>

            <div className="mt-3 px-1">
                <h3 className="line-clamp-2 text-sm font-bold uppercase leading-snug tracking-wide text-white transition-colors group-hover:text-[#C16A7C] sm:text-base">
                    {title}
                </h3>

                <p className="mt-1 text-[10px] uppercase tracking-wider text-white/40">
                    {event.venue?.city || "Location unavailable"}
                </p>
            </div>
        </button>
    );
}
