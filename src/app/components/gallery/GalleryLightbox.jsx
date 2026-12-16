
"use client";

import { useEffect } from "react";
import {
    FiX,
    FiChevronLeft,
    FiChevronRight,
    FiCalendar,
    FiMapPin,
} from "react-icons/fi";

export default function GalleryLightbox({
    images = [],
    activeIndex = null,
    onClose,
    onNavigate,
}) {
    const isOpen =
        Number.isInteger(activeIndex) &&
        activeIndex >= 0 &&
        activeIndex < images.length;

    const image = isOpen ? images[activeIndex] : null;

    const hasPrevious = isOpen && activeIndex > 0;
    const hasNext = isOpen && activeIndex < images.length - 1;

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose?.();

            if (event.key === "ArrowLeft" && activeIndex > 0) {
                onNavigate?.(activeIndex - 1);
            }

            if (
                event.key === "ArrowRight" &&
                activeIndex < images.length - 1
            ) {
                onNavigate?.(activeIndex + 1);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, activeIndex, images.length, onClose, onNavigate]);

    if (!isOpen || !image) return null;

    const bands = Array.isArray(image.bands)
        ? image.bands.join(", ")
        : image.bands;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery photograph viewer"
            onClick={onClose}
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery viewer"
                className="absolute right-4 top-4 z-30 flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
            >
                <FiX size={22} />
            </button>

            <div
                className="relative flex h-full max-h-[92vh] w-full max-w-7xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#100C0E] lg:flex-row"
                onClick={(event) => event.stopPropagation()}
            >
                {/* Photograph */}
                <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
                    <img
                        src={image.url}
                        alt={image.alt || image.caption || "DXM India event photograph"}
                        className="max-h-full max-w-full object-contain"
                    />

                    {hasPrevious && (
                        <button
                            type="button"
                            onClick={() => onNavigate?.(activeIndex - 1)}
                            aria-label="Previous photograph"
                            className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-[#641B32] sm:size-12"
                        >
                            <FiChevronLeft size={24} />
                        </button>
                    )}

                    {hasNext && (
                        <button
                            type="button"
                            onClick={() => onNavigate?.(activeIndex + 1)}
                            aria-label="Next photograph"
                            className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-[#641B32] sm:size-12"
                        >
                            <FiChevronRight size={24} />
                        </button>
                    )}

                    <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs tabular-nums text-white/70 backdrop-blur-md">
                        {activeIndex + 1} / {images.length}
                    </span>
                </div>

                {/* Photograph information */}
                <aside className="max-h-[38vh] w-full shrink-0 overflow-y-auto border-t border-white/10 p-5 sm:p-6 lg:max-h-none lg:w-[320px] lg:border-l lg:border-t-0 xl:w-[360px]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C2184B]">
                        DXM Visual Archive
                    </p>

                    <h2 className="mt-4 text-xl font-black uppercase leading-tight text-white">
                        {image.eventName || "Live Performance"}
                    </h2>

                    {image.caption && (
                        <p className="mt-3 text-sm leading-relaxed text-white/60">
                            {image.caption}
                        </p>
                    )}

                    <div className="my-6 h-px bg-white/10" />

                    {image.eventDate && (
                        <div className="mb-4 flex items-start gap-3 text-sm text-white/65">
                            <FiCalendar className="mt-0.5 shrink-0 text-[#C2184B]" />
                            <span>
                                {new Date(`${image.eventDate}T00:00:00`).toLocaleDateString(
                                    "en-IN",
                                    {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    }
                                )}
                            </span>
                        </div>
                    )}

                    {(image.venue || image.city) && (
                        <div className="mb-4 flex items-start gap-3 text-sm text-white/65">
                            <FiMapPin className="mt-0.5 shrink-0 text-[#C2184B]" />
                            <span>
                                {[image.venue, image.city].filter(Boolean).join(", ")}
                            </span>
                        </div>
                    )}

                    {bands && (
                        <div className="mt-6">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                                Featuring
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-white/75">
                                {bands}
                            </p>
                        </div>
                    )}

                    {image.description && (
                        <div className="mt-6">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                                About this photograph
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-white/55">
                                {image.description}
                            </p>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
}
