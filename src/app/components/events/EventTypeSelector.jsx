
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
        <div className="flex justify-center">
            <div
                role="group"
                aria-label="Select event type"
                className="relative flex w-full max-w-[420px] items-center rounded-full border border-white/10 bg-black/50 p-1 backdrop-blur-md"
            >
                <span
                    className="absolute left-1 top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#641B32] to-[#8C2045] shadow-[0_0_15px_rgba(194,24,75,0.2)] transition-transform duration-300 ease-out"
                    style={{
                        transform:
                            activeType === "tour"
                                ? "translateX(100%)"
                                : "translateX(0)",
                    }}
                />

                {options.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange?.(option.value)}
                        aria-pressed={activeType === option.value}
                        className={`relative z-10 flex-1 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${activeType === option.value
                                ? "text-white"
                                : "text-white/45 hover:text-white/80"
                            }`}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
