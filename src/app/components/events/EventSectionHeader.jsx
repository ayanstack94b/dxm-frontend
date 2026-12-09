
export default function EventSectionHeader({
    eyebrow,
    title,
    description,
}) {
    return (
        <div className="mb-8 space-y-2 sm:mb-10">
            {eyebrow && (
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--wine-light)] sm:text-xs">
                    {eyebrow}
                </p>
            )}

            <h2 className="text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl lg:text-4xl">
                {title}
            </h2>

            {description && (
                <p className="max-w-2xl text-xs leading-relaxed text-white/50 sm:text-sm">
                    {description}
                </p>
            )}
        </div>
    );
}
