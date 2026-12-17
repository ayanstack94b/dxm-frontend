
"use client";

import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { motion, useReducedMotion } from "framer-motion";



function BandItem({ band }) {
    const [imageFailed, setImageFailed] = useState(false);

    const showLogo = Boolean(band.logo) && !imageFailed;

    return (
        <div
            className="flex h-24 w-48 shrink-0 items-center justify-center px-6 sm:w-56 lg:h-28 lg:w-64"
            aria-label={band.name}
        >
            {showLogo ? (
                <img
                    src={band.logo}
                    alt={`${band.name} logo`}
                    className="max-h-16 max-w-full object-contain opacity-80 transition-opacity duration-300 hover:opacity-100 lg:max-h-20"
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                />
            ) : (
                <span className="whitespace-nowrap text-center text-base font-black uppercase tracking-wider text-white/75 sm:text-lg">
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

    return (
        <section className="w-full overflow-hidden py-16 sm:py-20 lg:py-24">


            {/* Wave Animated Heading */}
            <div className="mx-auto mb-10 max-w-[1900px] px-4 text-center sm:mb-14 sm:px-8 lg:px-12">

                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.6 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.28,
                            },
                        },
                    }}
                    className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl"
                >
                    {["Bands", "We've", "Worked", "With"].map((word, index) => (
                        <motion.span
                            key={word}
                            variants={{
                                hidden: {
                                    opacity: 0,
                                    y: 35,
                                    rotateX: -35,
                                },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    rotateX: 0,
                                    transition: {
                                        duration: 1.2,
                                        ease: [0.22, 1, 0.36, 1],
                                    },
                                },
                            }}
                            className="mr-[0.22em] inline-block origin-bottom"
                        >
                            {word}
                        </motion.span>
                    ))}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1, delay: 1.3 }}
                    className="mx-auto mt-5 max-w-2xl text-xs leading-6 text-white/50 sm:text-sm"
                >
                    Connected through the underground. United by extreme music.
                </motion.p>

            </div>


            {/* Glass marquee container */}
            <div className="bands-showcase-glass glass-surface relative mx-auto flex w-full max-w-[1900px] flex-col justify-center gap-3 overflow-hidden py-5 sm:gap-5 sm:py-7">
                {/* Ambient edge lighting */}
                <div
                    className="bands-ambient-glow bands-ambient-glow-left"
                    aria-hidden="true"
                />
                <div
                    className="bands-ambient-glow bands-ambient-glow-right"
                    aria-hidden="true"
                />

                {/* Top row: moves right */}
                <div className="bands-marquee-mask relative z-3">
                    <Marquee
                        direction="right"
                        speed={35}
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

                {/* Bottom row: moves left */}
                {secondRow.length > 0 && (
                    <div className="bands-marquee-mask relative z-3">
                        <Marquee
                            direction="left"
                            speed={35}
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
            </div>
        </section>
    );
}
