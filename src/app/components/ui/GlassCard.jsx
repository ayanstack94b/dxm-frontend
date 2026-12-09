
export default function GlassCard({
    children,
    variant = "default",
    className = "",
    hover = false,
    as: Component = "div",
}) {
    const variants = {
        default:
            "border border-white/10 bg-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.25)]",

        featured:
            "border border-[#8C2045]/30 bg-[#1A0C13]/65 shadow-[0_12px_40px_rgba(80,10,35,0.2)]",

        subtle:
            "border border-white/[0.06] bg-white/[0.02] shadow-[0_4px_20px_rgba(0,0,0,0.15)]",
    };

    return (
        <Component
            className={`
                relative isolate overflow-hidden
                rounded-2xl
                backdrop-blur-xl
                transition-all duration-300 ease-out
                ${variants[variant] || variants.default}
                ${hover
                    ? "hover:-translate-y-1 hover:border-[#8C2045]/40 hover:shadow-[0_12px_35px_rgba(120,15,55,0.2)]"
                    : ""
                }
                ${className}
            `}
        >
            {children}
        </Component>
    );
}
