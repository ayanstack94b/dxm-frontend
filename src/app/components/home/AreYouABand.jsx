
"use client";

import Link from "next/link";
import {
    motion,
    useReducedMotion,
} from "framer-motion";
import { useGlobalLoader } from "../loaders/LoadingProvider";


export default function AreYouABand() {
    const shouldReduceMotion = useReducedMotion();
    const { startLoading } = useGlobalLoader();
    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 35,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                staggerChildren: 0.18,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 18,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <section
            className="w-full px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
            aria-labelledby="are-you-a-band-heading"
        >
            <div className="mx-auto w-full max-w-[1900px]">

                {/* Animated Border Container */}
                <motion.div
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.3,
                    }}
                    variants={cardVariants}
                    className="band-cta-border relative mx-auto w-full max-w-6xl"
                >

                    {/* Glass Card */}
                    <div className="band-cta-glass relative z-10 flex flex-col items-center px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-20 lg:py-20">

                        {/* Eyebrow */}
                        <motion.span
                            variants={shouldReduceMotion ? undefined : itemVariants}
                            className="mb-6 text-[10px] font-bold uppercase tracking-[0.35em] text-[#D65A7C] sm:text-xs"
                        >
                            DXM INDIA — ARTIST NETWORK
                        </motion.span>

                        {/* Main Heading */}

                        <motion.h2
                            id="are-you-a-band-heading"
                            variants={shouldReduceMotion ? undefined : itemVariants}
                            className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
                        >
                            Are You a Band
                            <motion.span
                                animate={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: [1, 0.15, 1] }
                                }
                                transition={{
                                    duration: 1.1,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="inline-block ml-4 text-white text-[90px]"
                            >
                                 ?
                            </motion.span>
                        </motion.h2>


                        {/* Supporting Headline */}
                        <motion.h3
                            variants={shouldReduceMotion ? undefined : itemVariants}
                            className="mt-5 max-w-4xl text-xl font-black uppercase leading-tight tracking-[-0.035em] text-white sm:text-2xl md:text-3xl lg:text-4xl"
                        >
                            Your Sound.
                            <span className="text-[#C2184B]">
                                {" "}Our Stage.
                            </span>
                            <br className="hidden sm:block" />
                            {" "}No Limits.
                        </motion.h3>

                        {/* Description */}
                        <motion.p
                            variants={shouldReduceMotion ? undefined : itemVariants}
                            className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
                        >
                            Are you an metal band looking for
                            performance opportunities, tour collaborations
                            or a stronger presence in the underground scene?
                            Let&#39;s connect.
                        </motion.p>

                        {/* Primary CTA */}
                        <motion.div
                            variants={shouldReduceMotion ? undefined : itemVariants}
                            className="mt-10 w-full sm:mt-12 sm:w-auto"
                        >
                            <Link
                                href="/for-bands"
                                onClick={startLoading}
                                className="main-cta shine group flex min-h-14 w-full items-center justify-center gap-4 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] sm:min-w-[280px] sm:text-sm"
                            >
                                <span>Submit Your Band</span>

                                <span
                                    aria-hidden="true"
                                    className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                                >
                                    ↗
                                </span>
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
