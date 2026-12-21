
"use client";

import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { motion, useReducedMotion } from "framer-motion";

function BandItem({ band }) {
    const [imageFailed, setImageFailed] = useState(false);

    const showLogo = Boolean(band.logo) && !imageFailed;

    return (
        <div
            className="
                flex h-24 w-44 shrink-0 items-center justify-center px-5
                sm:h-28 sm:w-52 sm:px-6
                lg:h-32 lg:w-64 lg:px-8
            "
        >
            {showLogo ? (
                <img
                    src={band.logo}
                    alt={`${band.name} logo`}
                    className="
                        max-h-14 max-w-full object-contain
                        opacity-80 transition-opacity duration-300
                        hover:opacity-100
                        sm:max-h-16
                        lg:max-h-20
                    "
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                />
            ) : (
                <span className="text-center text-sm font-black uppercase tracking-wider text-white/75 sm:text-base lg:text-lg">
                    {band.name}
                </span>
            )}
        </div>
    );
}

export default function BandsShowcase() {
    const [bands, setBands] = useState([]);
    const [loading, setLoading] = useState(true);

    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        async function loadBands() {
            try {
                const response = await fetch("/data/bands.json");

                if (!response.ok) {
                    throw new Error("Failed to load bands data");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Bands data must be an array");
                }

                setBands(
                    [...data].sort((a, b) => a.order - b.order)
                );
            } catch (error) {
                console.error("Bands loading error:", error);
            } finally {
                setLoading(false);
            }
        }

        loadBands();
    }, []);

    if (loading || bands.length === 0) return null;

    const midpoint = Math.ceil(bands.length / 2);

    const firstRow = bands.slice(0, midpoint);
    const secondRow = bands.slice(midpoint);

    const headingWords = ["Bands", "We've", "Worked", "With"];

    return (
        <section className="bands-showcase-section md:mt20 relative w-full overflow-hidden py-14 sm:py-18 lg:py-24">

            {/* =========================================
                SECTION HEADING
            ========================================= */}

            <div className="relative z-10 mx-auto mb-10 w-full px-5 text-center sm:mb-14 sm:px-8 lg:mb-16 lg:px-12">

                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="mb-5"
                >
                    <span className="text-[9px] font-bold uppercase tracking-[0.35em] text-[#D65A7C] sm:text-[10px] sm:tracking-[0.45em]">
                        DXM INDIA / ARTIST NETWORK
                    </span>
                </motion.div>

                <motion.h2
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.35,
                            },
                        },
                    }}
                    className="
                        mx-auto flex flex-wrap justify-center
                        text-[2rem] font-black uppercase
                        leading-[0.95] tracking-[-0.055em] text-white
                        sm:text-5xl
                        lg:text-6xl xl:text-7xl
                    "
                >
                    {headingWords.map((word) => (
                        <motion.span
                            key={word}
                            variants={{
                                hidden: {
                                    opacity: 0,
                                    y: 18,
                                },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        duration: 1.2,
                                        ease: "easeOut",
                                    },
                                },
                            }}
                            className="mr-[0.2em] inline-block"
                        >
                            {word}
                        </motion.span>
                    ))}
                </motion.h2>

                <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                        duration: 0.9,
                        delay: 1.3,
                        ease: "easeOut",
                    }}
                    className="mx-auto mt-5 max-w-xl text-xs leading-6 text-white/50 sm:text-sm lg:mt-6"
                >
                    Connected through the underground. United by extreme music.
                </motion.p>

                <motion.div
                    initial={shouldReduceMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 1.1,
                        delay: 0.5,
                        ease: "easeOut",
                    }}
                    className="mx-auto mt-7 h-[2px] w-12 origin-center bg-gradient-to-r from-[#641B32] to-[#C2184B] sm:w-16"
                />

            </div>


            {/* =========================================
                FULL-WIDTH MARQUEE SHOWCASE
            ========================================= */}

            <div className="bands-showcase-panel relative isolate flex w-full flex-col justify-center overflow-hidden py-7 sm:py-9 lg:py-12">

                {/* Ambient lighting */}
                <div
                    className="bands-showcase-glow bands-showcase-glow-left"
                    aria-hidden="true"
                />

                <div
                    className="bands-showcase-glow bands-showcase-glow-right"
                    aria-hidden="true"
                />

                {/* Top ambient highlight */}
                <div
                    className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-[#8C2045]/50 to-transparent"
                    aria-hidden="true"
                />

                {/* Panel header */}
                <div className="relative z-10 mb-3 flex items-center justify-between px-5 sm:mb-5 sm:px-8 lg:px-12">

                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#D65A7C] sm:text-[10px] sm:tracking-[0.35em]">
                        01 / ARTIST COLLECTION
                    </span>

                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40 sm:text-[10px]">
                        {String(bands.length).padStart(2, "0")} BANDS
                    </span>

                </div>

                {/* Divider */}
                <div className="relative z-10 mb-2 h-px w-full bg-white/[0.07] sm:mb-3" />

                {/* First marquee: right */}
                <div className="bands-showcase-mask relative z-10">

                    <Marquee
                        direction="right"
                        speed={30}
                        autoFill
                        pauseOnHover
                        gradient={false}
                        play={!shouldReduceMotion}
                    >
                        {firstRow.map((band) => (
                            <BandItem key={band.id} band={band} />
                        ))}
                    </Marquee>

                </div>

                {/* Second marquee: left */}
                {secondRow.length > 0 && (
                    <div className="bands-showcase-mask relative z-10">

                        <Marquee
                            direction="left"
                            speed={30}
                            autoFill
                            pauseOnHover
                            gradient={false}
                            play={!shouldReduceMotion}
                        >
                            {secondRow.map((band) => (
                                <BandItem key={band.id} band={band} />
                            ))}
                        </Marquee>

                    </div>
                )}

                {/* Bottom divider */}
                <div className="relative z-10 mt-2 h-px w-full bg-white/[0.07] sm:mt-3" />

                {/* Panel footer */}
                <div className="relative z-10 mt-4 flex items-center justify-center px-5 sm:mt-5">

                    <span className="text-center text-[8px] font-semibold uppercase tracking-[0.25em] text-white/35 sm:text-[9px] sm:tracking-[0.35em]">
                        Connected by music / United by the underground
                    </span>

                </div>

            </div>


            {/* =========================================
                CLOSING STATEMENT
            ========================================= */}

            <div className="relative z-10 mx-auto mt-12 hidden w-full px-5 sm:mt-16 sm:block sm:px-8 lg:mt-20 lg:px-12">

                <div className="relative overflow-hidden border-y border-white/[0.08] py-10 sm:py-12 lg:py-16">

                    {/* Subtle background light */}
                    <div
                        className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#641B32]/10 blur-[80px]"
                        aria-hidden="true"
                    />

                    <div className="relative z-10 mx-auto max-w-3xl text-center">

                        <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.35em] text-[#D65A7C] sm:text-[10px]">
                            DXM INDIA / ARTIST NETWORK
                        </p>

                        <h3 className="text-2xl font-black uppercase leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                            More Than Just Shows.
                        </h3>

                        <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-white/45 sm:text-sm">
                            Building connections across India&apos;s underground extreme music scene.
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}
