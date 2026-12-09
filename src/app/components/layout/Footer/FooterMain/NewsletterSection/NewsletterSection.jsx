
import LegalSection from "../../FooterBottom/LegalSection/LegalSection";

export default function NewsletterSection() {
    return (
        <div className="flex w-full flex-col items-start gap-4">

            <h3 className="text-sm font-semibold tracking-wider text-[var(--foreground)] uppercase">
                Stay Connected
            </h3>

            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                Get updates about upcoming gigs, tours and announcements from DXM India.
            </p>

            {/* Newsletter Input */}

            <div className="flex w-full max-w-sm items-center gap-2">

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    aria-label="Newsletter email address"
                    className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--text-secondary)] outline-none transition-all duration-300 focus:border-[var(--wine-light)] focus:bg-white/[0.06]"
                />

                <button
                    type="button"
                    className="shrink-0 rounded-md border border-[var(--wine)]/40 bg-[var(--wine)]/20 px-4 py-2 text-xs font-medium text-[var(--foreground)] transition-all duration-300 hover:border-[var(--wine-light)] hover:bg-[var(--wine)]/35 active:scale-95"
                >
                    Subscribe
                </button>

            </div>


            <p className="text-xs text-[var(--text-secondary)]">
                Newsletter subscriptions coming soon.
            </p>

            {/* Legal Navigation */}
            <div className="w-full pt-2">
                <LegalSection />
            </div>

        </div>
    );
}
