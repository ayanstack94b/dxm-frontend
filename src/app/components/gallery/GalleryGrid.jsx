
"use client";

import { FiImage } from "react-icons/fi";

export default function GalleryGrid({
    images = [],
    onImageClick,
}) {
    if (!images.length) {
        return (
            <div className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-6 text-center">
                <FiImage size={38} className="text-white/25" />

                <h3 className="mt-5 text-lg font-bold uppercase tracking-wide text-white">
                    No Photographs Found
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/40">
                    There are currently no photographs matching your selection.
                    Try changing your filters.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 columns-1 gap-4 sm:columns-2 sm:gap-5 xl:columns-3">

            {images.map((image, index) => (
                <button
                    key={image.id}
                    type="button"
                    onClick={() => onImageClick?.(image, index)}
                    aria-label={`View photograph ${index + 1}`}
                    className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg border border-white/10 bg-[#120D10] text-left sm:mb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2184B]"
                >
                    <div className="relative w-full overflow-hidden">

                        <img
                            src={image.url}
                            alt={image.alt || "DXM India event photograph"}
                            loading="lazy"
                            decoding="async"
                            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />

                        {/* Hover overlay */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                        {/* View indicator */}
                        <div className="pointer-events-none absolute bottom-4 right-4 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                            <span aria-hidden="true">↗</span>
                        </div>

                    </div>
                </button>
            ))}

        </div>
    );
}
