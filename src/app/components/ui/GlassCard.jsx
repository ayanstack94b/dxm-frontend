
export default function GlassCard({
    children,
    variant = "default",
    className = "",
    hover = false,
    as: Component = "div",
}) {
    const variants = {
        default: "border-white/[0.18]",
        featured: "border-[#A83B50]/40",
        subtle: "border-white/[0.10]",
    };

    return (
        <Component
            className={`
                        relative isolate overflow-hidden rounded-2xl
                        border
                        bg-transparent
                        shadow-[0_16px_45px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)]
                        backdrop-blur-2xl
                        transition-all duration-300 ease-out
                        ${variants[variant] || variants.default}
                        ${hover ? "hover:-translate-y-1 hover:border-white/30 hover:shadow-[0_20px_55px_rgba(0,0,0,0.55)]" : ""}
                        ${className}
                        `}
            style={{
                WebkitBackdropFilter: "blur(30px) saturate(170%)",
                backdropFilter: "blur(30px) saturate(170%)",
            }}
        >
            {/* Smoky graphite atmosphere */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#A8A8B8]/20 blur-[85px]" />

                <div className="absolute -right-20 top-1/4 h-64 w-64 rounded-full bg-[#70445B]/25 blur-[90px]" />

                <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#8C2045]/15 blur-[90px]" />

                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-black/[0.18]" />

                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            </div>

            <div className="relative z-10 flex h-full flex-col">
                {children}
            </div>
        </Component>
    );
}
