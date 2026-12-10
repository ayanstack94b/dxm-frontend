
export default function ArchiveHeader({ totalEvents = 0 }) {
    return (
        <section className="relative overflow-hidden px-4 pb-10 pt-28 sm:px-6 sm:pb-14 sm:pt-36 lg:px-10 lg:pt-40">

            {/* Ambient background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background: `
                        radial-gradient(
                            ellipse at 80% 35%,
                            rgba(112, 25, 44, 0.22),
                            transparent 55%
                        ),
                        radial-gradient(
                            ellipse at 15% 90%,
                            rgba(75, 15, 29, 0.16),
                            transparent 55%
                        )
                    `,
                }}
            />

            <div className="relative z-10 mx-auto max-w-[1440px]">

                <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#C2184B]" />

                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C16A7C] sm:text-xs">
                        Diabolus Ex Machina / Archive
                    </p>
                </div>

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

                    <div>
                        <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.045em] text-white sm:text-6xl lg:text-8xl">
                            Event
                            <br />
                            Archive<span className="text-[#A52A4B]">.</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
                            A collection of underground gigs, festivals and
                            tours. Revisit the artwork and memories behind
                            every show.
                        </p>
                    </div>

                    <div className="border-l border-white/10 pl-5 md:mb-2">
                        <p className="text-3xl font-black tabular-nums text-white sm:text-4xl">
                            {String(totalEvents).padStart(2, "0")}
                        </p>

                        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/40">
                            Archived Entries
                        </p>
                    </div>

                </div>

                <div className="mt-10 h-px w-full bg-gradient-to-r from-[#8C2045]/60 via-white/10 to-transparent" />

            </div>
        </section>
    );
}
