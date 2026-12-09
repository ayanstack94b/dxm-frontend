
"use client";

export default function EventTypeSelector({
    activeType = "gig",
    onChange,
}) {
    const options = [
        { label: "Events", value: "gig" },
        { label: "Tours", value: "tour" },
    ];

    return (
        <div
            className="grid grid-cols-2 gap-3 sm:gap-5"
            role="group"
            aria-label="Select event type"
        >
            {options.map((option) => {
                const isActive = activeType === option.value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange?.(option.value)}
                        aria-pressed={isActive}
                        className={`group relative flex min-h-20 items-center justify-center overflow-hidden rounded-xl border px-4 py-5 text-center transition-all duration-300 sm:min-h-28 sm:rounded-2xl ${isActive
                                ? "border-[#8C2045] bg-[#641B32]/30 text-white"
                                : "border-white/10 bg-white/[0.03] text-white/50 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                            }`}
                    >
                        {isActive && (
                            <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#641B32] to-[#C2184B]" />
                        )}

                        <span className="relative text-xl font-black uppercase tracking-[0.12em] sm:text-3xl">
                            {option.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
