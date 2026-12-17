
"use client";

import { useEffect, useState } from "react";
import { getBanners } from "@/lib/events";

export default function GalleryHero() {
    const [banners, setBanners] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);

    // Fetch all published banners.
    useEffect(() => {
        let cancelled = false;

        const fetchBanners = async () => {
            try {
                const result = await getBanners("gallery");

                if (!cancelled) {
                    setBanners(result.filter((item) => item.image?.url));
                }
            } catch (error) {
                console.error("Failed to load Gallery banners:", error);
            }
        };

        fetchBanners();

        return () => {
            cancelled = true;
        };
    }, []);

    // Automatically rotate banners every 6 seconds.
    useEffect(() => {
        if (banners.length <= 1) return;

        const interval = setInterval(() => {
            setActiveIndex((previous) => (previous + 1) % banners.length);
        }, 6000);

        return () => clearInterval(interval);
    }, [banners.length]);

    return (
        <section className="w-full px-4 pt-3 sm:px-6 sm:pt-4 lg:px-10 lg:pt-5">
            <div className="relative w-full">
                <div className="relative min-h-[400px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#120D10] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[700px]">

                    {/* Banner slideshow */}
                    {banners.map((banner, index) => (
                        <img
                            key={banner._id}
                            src={banner.image.url}
                            alt=""
                            aria-hidden="true"
                            fetchPriority={index === 0 ? "high" : "auto"}
                            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${index === activeIndex
                                    ? "opacity-100"
                                    : "opacity-0"
                                }`}
                        />
                    ))}

                    {/* Dark overlay */}
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
                        aria-hidden="true"
                    />

                    {/* Hero Content */}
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

                    {/* Slide indicators */}
                    {banners.length > 1 && (
                        <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2">
                            {banners.map((banner, index) => (
                                <span
                                    key={banner._id}
                                    className={`h-1 rounded-full transition-all duration-500 ${index === activeIndex
                                            ? "w-8 bg-[#C2184B]"
                                            : "w-3 bg-white/40"
                                        }`}
                                />
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </section>
    );
}
