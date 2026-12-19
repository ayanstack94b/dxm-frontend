
export default function ContactSection() {
    return (
        <div className="flex flex-col gap-4">

            {/* Section Heading */}
            <h3 className="text-sm font-semibold tracking-wider text-[var(--foreground)] uppercase">
                Get in Touch
            </h3>

            {/* Contact Details */}
            <div className="flex flex-col gap-3">

                {/* Phone */}
                <a
                    href="tel:+918274967192"
                    className="w-fit text-sm text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--wine-light)]"
                >
                    +91 82829 88234
                </a>

                {/* Email */}
                <a
                    href="mailto:dxmindiaofficial@gmail.com"
                    className="w-fit break-all text-sm text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--wine-light)]"
                >
                    dxmindiaofficial@gmail.com
                </a>

                {/* Location */}
                <p className="text-sm text-[var(--text-secondary)]">
                    Kolkata, West Bengal, India
                </p>

            </div>

        </div>
    );
}
