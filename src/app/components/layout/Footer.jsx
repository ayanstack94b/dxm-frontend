import FooterBottom from "./Footer/FooterBottom/FooterBottom";
import FooterMain from "./Footer/FooterMain/FooterMain";


export default function Footer() {
    return (
        <footer
            className="relative isolate w-full min-w-0 overflow-hidden bg-[#090909] text-[var(--foreground)]"
            style={{
                backgroundImage:
                    "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(128, 18, 42, 0.22) 0%, rgba(75, 10, 25, 0.10) 45%, transparent 100%)",
            }}
        >
            <FooterMain />

            <FooterBottom />
        </footer>
    );
}