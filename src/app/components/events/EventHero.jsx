
"use client";

import { useEffect, useState } from "react";
import {
    FiArrowLeft,
    FiArrowRight,
    FiArrowUpRight,
} from "react-icons/fi";
import Image from "next/image";


export default function EventHero({ slides = [] }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [loadedImages, setLoadedImages] = useState({});

    const totalSlides = slides.length;

    const safeActiveIndex = totalSlides ? activeIndex % totalSlides : 0;
    const activeSlide = slides[safeActiveIndex];

    const nextSlide = () => {
        setActiveIndex((current) => (current + 1) % totalSlides);
    };

    const previousSlide = () => {
        setActiveIndex(
            (current) => (current - 1 + totalSlides) % totalSlides
        );
    };

    useEffect(() => {
        if (totalSlides <= 1 || isPaused) return;

        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % totalSlides);
        }, 5000);

        return () => clearInterval(interval);
    }, [totalSlides, isPaused]);

    if (!totalSlides) return null;

    const activeImageLoaded = Boolean(
        loadedImages[activeSlide._id || activeSlide.image?.url]
    );

    return (
        <section
            aria-label="Featured events"
            className="relative mb-8 isolate w-full overflow-hidden rounded-2xl border border-white/10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="relative min-h-[450px] sm:min-h-[560px] lg:min-h-[680px] xl:min-h-[760px]">

                {/* Loading fallback */}
                {!activeImageLoaded && (
                    <div className="absolute inset-0 z-[1] flex items-center justify-center bg-[#090909]">
                        <Image
                            src="/images/dxm-logo.png"
                            alt="DXM India"
                            width={240}
                            height={240}
                            priority
                            className="dxm-logo-float h-40 w-40 object-contain sm:h-52 sm:w-52 lg:h-60 lg:w-60"
                        />
                    </div>
                )}

                {/* Banner images */}
                {slides.map((slide, index) => {
                    const imageKey = slide._id || slide.image?.url;

                    return (
                        <Image
                            key={imageKey || index}
                            src={slide.image?.url}
                            alt={slide.title || "DXM featured event banner"}
                            fill
                            sizes="100vw"
                            onLoad={() => {
                                setLoadedImages((current) => ({
                                    ...current,
                                    [imageKey]: true,
                                }));
                            }}
                            className={`object-cover transition-opacity duration-1000 ${index === safeActiveIndex
                                    ? "opacity-100"
                                    : "opacity-0"
                                }`}
                            loading={index === safeActiveIndex ? "eager" : "lazy"}
                            fetchPriority={index === safeActiveIndex ? "high" : "auto"}
                            aria-hidden={index !== safeActiveIndex}
                        />
                    );
                })}
                {/* Image overlays */}
                <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/90 via-black/55 to-black/10" />
                <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                {/* Banner content */}
                <div
                    className="absolute inset-0 z-[3] flex flex-col justify-end p-6 sm:p-10 lg:p-14"
                    aria-live="polite"
                >
                    {activeSlide.eyebrow && (
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#C2184B] sm:text-sm">
                            {activeSlide.eyebrow}
                        </p>
                    )}

                    <h1 className="max-w-3xl text-3xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {activeSlide.title}
                    </h1>

                    {activeSlide.subtitle && (
                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                            {activeSlide.subtitle}
                        </p>
                    )}

                    {activeSlide.ctaUrl && activeSlide.ctaLabel && (
                        <a
                            href={activeSlide.ctaUrl}
                            className="main-cta shine mt-6 inline-flex w-fit items-center gap-2"
                        >
                            {activeSlide.ctaLabel}
                            <FiArrowUpRight />
                        </a>
                    )}
                </div>

                {/* Navigation controls */}
                {totalSlides > 1 && (
                    <>
                        <div className="absolute right-5 top-5 z-10 flex gap-2">
                            <button
                                type="button"
                                onClick={previousSlide}
                                aria-label="Previous banner"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-white/15"
                            >
                                <FiArrowLeft />
                            </button>

                            <button
                                type="button"
                                onClick={nextSlide}
                                aria-label="Next banner"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-white/15"
                            >
                                <FiArrowRight />
                            </button>
                        </div>

                        {/* Pagination indicators */}
                        <div className="absolute bottom-6 right-6 z-10 flex items-center gap-2 sm:bottom-10 sm:right-10">
                            {slides.map((slide, index) => (
                                <button
                                    key={slide._id || index}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    aria-label={`Go to banner ${index + 1}`}
                                    aria-current={
                                        index === safeActiveIndex
                                            ? "true"
                                            : undefined
                                    }
                                    className={`h-1.5 rounded-full transition-all duration-300 ${index === safeActiveIndex
                                            ? "w-8 bg-[#C2184B]"
                                            : "w-3 bg-white/50 hover:bg-white"
                                        }`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
