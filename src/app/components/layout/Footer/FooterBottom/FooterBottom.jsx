
export default function FooterBottom() {
    return (

        <div className="w-full border-t border-white/10">
            <div className="w-full px-[clamp(1.25rem,4vw,5rem)] py-6">

                <p className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    Designed & Developed by{" "}

                    <a
                        href="https://www.instagram.com/syntax_bree/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Ayon Banerjee on Instagram"

                        className="group inline-flex items-center gap-1.5  text-[var(--foreground)] text-md transition-colors duration-300 hover:text-[#D6B66A] font-extrabold"
                    >
                        Ayon Banerjee

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#D6B66A"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(214,182,106,0.85)]"
                        >
                            <rect x="2" y="2" width="20" height="20" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="18" cy="6" r="0.8" fill="#D6B66A" stroke="none" />
                        </svg>
                    </a>
                </p>

            </div>
        </div>

    );
}
