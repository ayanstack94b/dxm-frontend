
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGlobalLoader } from "../loaders/LoadingProvider";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
    useSpring,
} from "framer-motion";

export default function HomeEventGallery() {
    const sectionRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    // Track the section while scrolling
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 90%", "center 45%"],
    });

    // Smooth out scroll movement
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 70,
        damping: 25,
        mass: 0.8,
    });

    // Move the overlay from left to right
    const overlayX = useTransform(
        smoothProgress,
        [0, 1],
        ["0%", "100%"]
    );
    const { startLoading } = useGlobalLoader();
    return (
        <section className="w-full px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
            <div
                ref={sectionRef}
                className="relative mx-auto h-[520px] w-full max-w-[1900px] overflow-hidden rounded-2xl border border-white/10 sm:h-[620px] lg:h-[720px] xl:h-[780px]"
            >
                {/* Background image */}
                <Image
                    src="/images/gallary-banner.jpg"
                    alt="DXM India live extreme metal performances"
                    fill
                    priority={false}
                    sizes="(max-width: 768px) 100vw, 1900px"
                    className="object-cover object-center"
                />

                {/* Base dark layer */}
                <div className="absolute inset-0 z-[1] bg-black/15" />

                {/* Moving cinematic overlay */}
                <motion.div
                    className="pointer-events-none absolute inset-0 z-[2] bg-[#090707]/75"
                    style={{
                        x: shouldReduceMotion ? "0%" : overlayX,
                        boxShadow: "18px 0 55px rgba(194, 24, 75, 0.22)",
                    }}
                />

                {/* Content */}
                <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-10 lg:p-12">

                    {/* Heading and text */}
                    <div className="max-w-5xl">
                        <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl md:text-7xl">
                            Beyond The Stage.
                        </h1>

                        <p className="mt-18 max-w-4xl text-base font-semibold leading-relaxed text-white/90 sm:text-xl lg:text-2xl">
                            The moments, the madness, the people behind the chaos.
                        </p>

                        <p className="mt-16 max-w-2xl text-xs leading-6 text-white/60 sm:text-sm">
                            A glimpse into the performances, crowds and experiences
                            that define DXM India.
                        </p>
                    </div>


                    {/* Gallery button */}
                    <div className="flex w-full justify-center">
                        <Link href="/gallery"
                            onClick={(event) => {
                                if (
                                    event.defaultPrevented ||
                                    event.button !== 0 ||
                                    event.metaKey ||
                                    event.ctrlKey ||
                                    event.shiftKey ||
                                    event.altKey
                                ) {
                                    return;
                                }

                                if (window.location.pathname === "/gallery") {
                                    return;
                                }

                                startLoading();
                            }}
                            className="main-cta shine group flex w-full max-w-[380px] items-center justify-center gap-4 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] sm:py-5 sm:text-xs"
                        >
                            Explore Full Gallery

                            <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>


                </div>
            </div>
        </section>
    );
}
