
import Link from "next/link";

const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cookie Policy", href: "/cookie-policy" },
];

export default function LegalSection() {
    return (
        <nav aria-label="Legal navigation" className="w-full">
            <ul className="flex flex-wrap items-center justify-start gap-x-4 gap-y-3">
                {legalLinks.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="whitespace-nowrap text-xs text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--wine-light)]"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
