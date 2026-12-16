
export default function GallerySkeleton({ count = 6 }) {
    return (
        <div
            className="w-full min-w-0 columns-2 gap-4 sm:gap-5 xl:columns-3"
            aria-label="Loading gallery photographs"
            aria-busy="true"
        >
            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className={`mb-4 break-inside-avoid overflow-hidden rounded-lg border border-white/10 bg-white/[0.02] sm:mb-5 ${index % 3 === 0 ? "h-64" : index % 3 === 1 ? "h-80" : "h-56"
                        }`}
                >
                    <div className="h-full w-full animate-pulse bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-[#641B32]/10" />
                </div>
            ))}
        </div>
    );
}
