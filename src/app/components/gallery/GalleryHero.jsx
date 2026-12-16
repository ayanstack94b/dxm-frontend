
export default function GalleryHero() {
    return (
        <section className="w-full px-4 pt-24 sm:px-6 sm:pt-28 lg:px-10 lg:pt-32">
            <div className="relative w-full">

                {/* Hero Banner */}
                <div className="relative min-h-[280px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#120D10] sm:min-h-[360px] md:min-h-[420px] lg:min-h-[480px]">

                    {/* Image placeholder */}
                    <div
                        className="absolute inset-0 bg-[#120D10]"
                        aria-hidden="true"
                    />

                    {/* Dark overlay */}
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
                        aria-hidden="true"
                    />

                    {/* Hero Content - Top Left */}
                    <div className="relative z-10 w-full p-5 pt-7 sm:p-8 sm:pt-10 lg:p-12 lg:pt-14">

                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-8 bg-[#C2184B]" />

                            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D65A7C] sm:text-xs">
                                Diabolus Ex Machina / Visual Archive
                            </p>
                        </div>

                        <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                            Gallery<span className="text-[#C2184B]">.</span>
                        </h1>

                        <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base md:text-lg">
                            Capturing the chaos, energy and memories of underground
                            metal. Explore moments from DXM India events and tours.
                        </p>

                    </div>
                </div>
            </div>
        </section>
    );
}
