
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    FaBolt,
    FaBus,
    FaHandshake,
    FaBroadcastTower,
} from "react-icons/fa";
import { useGlobalLoader } from "../loaders/LoadingProvider";

const opportunities = [
    {
        title: "Live Shows",
        description: "Play at DXM events",
        icon: FaBolt,
    },
    {
        title: "Tours",
        description: "India & international",
        icon: FaBus,
        featured: true,
    },
    {
        title: "Collaborations",
        description: "With bands & promoters",
        icon: FaHandshake,
    },
    {
        title: "Exposure",
        description: "Grow your reach",
        icon: FaBroadcastTower,
    },
];

export default function AreYouABand() {
    const shouldReduceMotion = useReducedMotion();
    const { startLoading } = useGlobalLoader();

    const containerVariants = {
        hidden: {
            opacity: 0,
            y: 25,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                staggerChildren: 0.12,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 15,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <section
            className="relative isolate w-full overflow-hidden px-4 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-32 lg:px-12 lg:pt-24 lg:pb-40"
            aria-labelledby="are-you-a-band-heading"
        >
            {/* SECTION AMBIENT BACKGROUND */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <motion.div
                    className="absolute -top-20 left-[-20%] h-[500px] w-[140%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(100,27,50,0.19),transparent_70%)] blur-[100px]"
                    animate={
                        shouldReduceMotion
                            ? {}
                            : {
                                x: ["-4%", "5%", "-4%"],
                                scale: [1, 1.1, 1],
                                opacity: [0.6, 0.9, 0.6],
                            }
                    }
                    transition={{
                        duration: 14,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute bottom-[12%] right-[-15%] h-[400px] w-[90%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(194,24,75,0.15),transparent_70%)] blur-[110px]"
                    animate={
                        shouldReduceMotion
                            ? {}
                            : {
                                x: ["5%", "-5%", "5%"],
                                y: [0, -25, 0],
                                opacity: [0.4, 0.8, 0.4],
                            }
                    }
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Smooth transition into the next section */}
                <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent via-[#090909]/65 to-[#090909]" />
            </div>

            <div className="relative mx-auto w-full max-w-[1900px]">
                <motion.div
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.2,
                    }}
                    variants={containerVariants}
                    className="band-cta-border relative mx-auto w-full max-w-7xl"
                >
                    {/* MAIN GLASS CARD */}
                    <div className="band-cta-glass relative isolate overflow-hidden px-5 py-9 sm:px-9 sm:py-12 lg:px-12 lg:py-14">

                        {/* CARD BACKGROUND ARTWORK */}
                        {/* BLURRED STAGE BACKGROUND */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
                        >
                            <div
                                className="absolute inset-[-20px] scale-110 bg-cover bg-center "
                                style={{
                                    backgroundImage: "url('/images/band-stage-bg.webp')",
                                }}
                            />

                            {/* Dark overlay for readability */}
                            <div className="absolute inset-0 bg-[#090909]/55" />

                            {/* Red atmospheric tint */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#641B32]/20 via-transparent to-[#C2184B]/15" />

                            {/* Bottom fade */}
                            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#090909]/70 to-transparent" />
                        </div>

                        {/* MAIN CONTENT */}
                        <div className="grid items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">

                            {/* LEFT CONTENT */}
                            <div className="relative z-10 flex flex-col items-start text-left">

                                <motion.span
                                    variants={shouldReduceMotion ? undefined : itemVariants}
                                    className="mb-5 text-[9px] font-bold uppercase tracking-[0.28em] text-[#D65A7C] sm:text-[10px] sm:tracking-[0.35em]"
                                >
                                    DXM INDIA — ARTIST NETWORK
                                </motion.span>

                                <motion.h2
                                    id="are-you-a-band-heading"
                                    variants={shouldReduceMotion ? undefined : itemVariants}
                                    className="text-[clamp(2.65rem,5.5vw,5.25rem)] font-black uppercase leading-[0.88] tracking-[-0.065em] text-white"
                                >
                                    Are You
                                    <br />
                                    A Band?
                                </motion.h2>

                                <motion.h3
                                    variants={shouldReduceMotion ? undefined : itemVariants}
                                    className="mt-5 text-sm font-black uppercase leading-snug tracking-[-0.025em] text-white sm:text-base lg:text-lg"
                                >
                                    Your Sound. Our Stage.
                                    <br />
                                    No Limits.
                                </motion.h3>

                                <motion.p
                                    variants={shouldReduceMotion ? undefined : itemVariants}
                                    className="mt-5 max-w-md text-xs leading-6 text-white/65 sm:text-sm sm:leading-7"
                                >
                                    Partner with DXM India for live shows,
                                    national and international tours,
                                    collaborations and more.
                                </motion.p>

                                {/* DESKTOP CTA */}
                                <motion.div
                                    variants={shouldReduceMotion ? undefined : itemVariants}
                                    className="mt-7 hidden sm:block"
                                >
                                    <Link
                                        href="/for-bands"
                                        onClick={startLoading}
                                        className="main-cta shine group flex min-h-11 items-center justify-center gap-3 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em]"
                                    >
                                        <span>Submit Your Band</span>

                                        <span
                                            aria-hidden="true"
                                            className="text-base transition-transform duration-300 group-hover:translate-x-1"
                                        >
                                            →
                                        </span>
                                    </Link>
                                </motion.div>
                            </div>

                            {/* RIGHT OPPORTUNITY CARDS */}
                            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                                {opportunities.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <motion.div
                                            key={item.title}
                                            variants={
                                                shouldReduceMotion
                                                    ? undefined
                                                    : itemVariants
                                            }
                                            className={`group relative isolate flex min-h-[125px] flex-col items-center justify-center overflow-hidden rounded-xl border px-3 py-5 text-center backdrop-blur-md transition-all duration-300 sm:min-h-[175px] lg:min-h-[195px] xl:min-h-[210px] sm:px-5 sm:py-6 ${item.featured
                                                ? "border-[#C2184B]/60 bg-[#190c12]/80"
                                                : "border-[#8C2045]/40 bg-[#100b0e]/75 hover:border-[#C2184B]/80 hover:bg-[#641B32]/20"
                                                }`}
                                        >
                                            {/* STATIC CORNER SHINE — TOURS */}
                                            {/* Static corner highlight — Tours */}
                                            {item.featured && (
                                                <div
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute right-0 top-0 h-20 w-20 overflow-hidden rounded-tr-xl"
                                                >
                                                    <div className="absolute -right-5 -top-5 h-16 w-16 rounded-full bg-[#C2184B]/20 blur-2xl" />
                                                    <div className="absolute right-3 top-3 h-8 w-8 rounded-full bg-white/[0.07] blur-xl" />
                                                    <div className="absolute right-0 top-0 h-12 w-12 bg-gradient-to-bl from-white/[0.08] via-white/[0.02] to-transparent" />
                                                </div>
                                            )}

                                            {/* CARD AMBIENT ARTWORK */}
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(194,24,75,0.15),transparent_70%)] opacity-80"
                                            />

                                            <Icon
                                                aria-hidden="true"
                                                className={`relative mb-4 text-xl transition-transform duration-300 group-hover:scale-110 sm:text-2xl ${item.featured
                                                    ? "text-[#F04479]"
                                                    : "text-[#D62B60]"
                                                    }`}
                                            />

                                            <h4 className="relative text-[10px] font-black uppercase tracking-wide text-white sm:text-xs lg:text-sm">
                                                {item.title}
                                            </h4>

                                            <p className="relative mt-2 text-[9px] leading-relaxed text-white/55 sm:text-[10px] lg:text-xs">
                                                {item.description}
                                            </p>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* MOBILE CTA — BELOW ALL FOUR CARDS */}
                            <motion.div
                                variants={shouldReduceMotion ? undefined : itemVariants}
                                className="w-full sm:hidden"
                            >
                                <Link
                                    href="/for-bands"
                                    onClick={startLoading}
                                    className="main-cta shine group flex min-h-12 w-full items-center justify-center gap-3 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em]"
                                >
                                    <span>Submit Your Band</span>

                                    <span
                                        aria-hidden="true"
                                        className="text-base transition-transform duration-300 group-hover:translate-x-1"
                                    >
                                        →
                                    </span>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
