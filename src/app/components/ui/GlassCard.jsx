
export default function GlassCard({
    children,
    variant = "default",
    className = "",
    hover = false,
    as: Component = "div",
}) {
    const variants = {
        default: "border-white/[0.16] bg-[#171016]/65",
        featured: "border-[#A83B50]/40 bg-[#1C0B13]/65",
        subtle: "border-white/[0.10] bg-[#171016]/55",
    };

    return (
        <Component
            className={`
                group relative isolate overflow-hidden rounded-2xl
                border
                backdrop-blur-2xl
                transition-all duration-300 ease-out
                ${variants[variant] || variants.default}
                ${hover ? "hover:-translate-y-1 hover:border-[#C2184B]/40" : ""}
                ${className}
            `}
            style={{
                WebkitBackdropFilter: "blur(28px) saturate(160%)",
                backdropFilter: "blur(28px) saturate(160%)",
            }}
        >
            {/* Smoky Ambient Background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                {/* Main Burgundy Smoke */}
                <div
                    className="absolute -left-16 -top-20 h-64 w-64 rounded-full opacity-40 blur-[65px]"
                    style={{
                        background: "radial-gradient(circle, #8C2045 0%, transparent 70%)",
                    }}
                />

                {/* Secondary Red Smoke */}
                <div
                    className="absolute -right-16 top-1/3 h-56 w-56 rounded-full opacity-25 blur-[70px]"
                    style={{
                        background: "radial-gradient(circle, #C2184B 0%, transparent 70%)",
                    }}
                />

                {/* Bottom Dark Smoke */}
                <div
                    className="absolute -bottom-20 left-1/4 h-56 w-64 rounded-full opacity-30 blur-[65px]"
                    style={{
                        background: "radial-gradient(circle, #542033 0%, transparent 70%)",
                    }}
                />

                {/* Frosted Surface Reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.09] via-transparent to-white/[0.015]" />

                {/* Top Glass Highlight */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col">
                {children}
            </div>
        </Component>
    );
}
