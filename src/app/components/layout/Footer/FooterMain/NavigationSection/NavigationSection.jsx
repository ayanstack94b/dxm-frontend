
import Link from "next/link";

const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "Events", href: "/events" },
    { label: "Artists / Bands", href: "/for-bands" },
];

export default function NavigationSection() {
    return (
        <nav aria-label="Footer navigation" className="flex flex-col gap-4">

            <h3 className="text-sm font-semibold tracking-wider text-[var(--foreground)] uppercase">
                Explore
            </h3>

            <ul className="flex flex-col gap-3">
                {navigationLinks.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="text-sm text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--wine-light)]"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>

        </nav>
    );
}
