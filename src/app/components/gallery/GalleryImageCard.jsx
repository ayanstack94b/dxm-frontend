
"use client";

export default function GalleryImageCard({
    image,
    index = 0,
    onClick,
}) {
    if (!image?.url) return null;

    return (
        <button
            type="button"
            onClick={() => onClick?.(image, index)}
            aria-label={`Open photograph ${index + 1}`}
            className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg border border-white/10 bg-[#120D10] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2184B] sm:mb-5"
        >
            <div className="relative w-full overflow-hidden">
                <img
                    src={image.url}
                    alt={image.alt || image.caption || "DXM India event photograph"}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    {image.eventName && (
                        <p className="text-xs font-bold uppercase tracking-wider text-white">
                            {image.eventName}
                        </p>
                    )}

                    {image.caption && (
                        <p className="mt-1 line-clamp-2 text-xs text-white/65">
                            {image.caption}
                        </p>
                    )}
                </div>
            </div>
        </button>
    );
}
