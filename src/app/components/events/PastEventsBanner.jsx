
import Link from "next/link";
import { FiArrowUpRight, FiArchive } from "react-icons/fi";

export default function PastEventsBanner() {
    return (
        <section className="w-full pb-24">
            <div className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#100B0E] px-6 py-12 sm:px-10 sm:py-16 lg:px-16">

                {/* Ambient background */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background: `
                            radial-gradient(
                                ellipse at 85% 50%,
                                rgba(112, 25, 44, 0.35),
                                transparent 55%
                            ),
                            radial-gradient(
                                ellipse at 10% 100%,
                                rgba(75, 15, 29, 0.25),
                                transparent 55%
                            )
                        `,
                    }}
                />

                <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">

                    <div className="max-w-2xl space-y-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C16A7C]">
                            DXM India / From The Archives
                        </p>

                        <h2 className="text-3xl font-black uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Every Show
                            <br />
                            Leaves A Mark.
                        </h2>

                        <p className="max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">
                            Revisit the underground. Explore our collection
                            of past gig posters, festivals and tour artwork.
                        </p>
                    </div>

                    <Link
                        href="/event-archive"
                        className="main-cta shine flex w-full shrink-0 items-center justify-center gap-3 !py-4 text-xs sm:w-auto sm:px-8"
                    >
                        <FiArchive size={16} />
                        Explore The Archive
                        <FiArrowUpRight size={17} />
                    </Link>

                </div>

                {/* Decorative border */}
                <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#8C2045]/70 to-transparent" />

            </div>
        </section>
    );
}
