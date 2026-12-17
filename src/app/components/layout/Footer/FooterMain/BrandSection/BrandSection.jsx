
import Image from "next/image";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

export default function BrandSection() {
    return (
        <div className="flex flex-col items-start gap-4">

            {/* DXM Logo */}
            <Image
                src="/images/dxm-logo.png"
                alt="DXM India - Diabolus Ex Machina"
                width={80}
                height={40}
                className="h-auto object-contain"
                priority={false}
            />

            {/* Brand Description */}
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                An independent extreme metal organisation based in Kolkata,
                West Bengal, India.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4 pt-1">

                {/* Instagram */}
                <a
                    href="https://www.instagram.com/dxm_india_official/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DXM India on Instagram"
                    className="text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--wine-light)]"
                >
                    <FaInstagram size={20} />
                </a>

                {/* Facebook */}
                <a
                    href="https://www.facebook.com/TheOnlyDiabolusXMachina"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DXM India on Facebook"
                    className="text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--wine-light)]"
                >
                    <FaFacebookF size={19} />
                </a>

            </div>

        </div>
    );
}
