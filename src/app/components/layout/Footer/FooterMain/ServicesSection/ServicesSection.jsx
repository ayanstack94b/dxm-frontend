
const services = [
    { label: "Event Organisation", href: null },
    { label: "Artist Bookings", href: null },
    { label: "Tour Management", href: null },
    { label: "Band Submissions", href: null },
];

export default function ServicesSection() {
    return (
        <div className="flex flex-col gap-4">

            {/* Section Heading */}
            <h3 className="text-sm font-semibold tracking-wider text-[var(--foreground)] uppercase">
                Our Services
            </h3>

            {/* Services List */}
            <ul className="flex flex-col gap-3">
                {services.map((service) => (
                    <li key={service.label}>
                        <span className="text-sm text-[var(--text-secondary)]">
                            {service.label}
                        </span>
                    </li>
                ))}
            </ul>

        </div>
    );
}
