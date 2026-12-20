
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { usePathname } from "next/navigation";
import Image from "next/image";

import { useGlobalLoader } from "../loaders/LoadingProvider";

const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "About DXM", href: "/aboutus" },
    { label: "Events", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    // { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    const lastScrollY = useRef(0);
    const pathname = usePathname();

    const { startLoading } = useGlobalLoader();

    // Handle internal navigation and start the global loader.
    const handleNavigation = (event, href) => {
        closeMenu();

        // Ignore modified clicks, non-left clicks and new-tab navigation.
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        // Don't show loader for hash links or the current page.
        const targetPath = href.split("#")[0].split("?")[0];

        if (!targetPath || targetPath === pathname) {
            return;
        }

        startLoading();
    };

    // Navbar scroll direction behavior
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const scrollDifference = currentScrollY - lastScrollY.current;

            if (currentScrollY <= 10) {
                setIsVisible(true);
            } else if (scrollDifference > 5) {
                setIsVisible(false);
            } else if (scrollDifference < -5) {
                setIsVisible(true);
            }

            lastScrollY.current = currentScrollY;
            setScrolled(currentScrollY > 40);
        };

        lastScrollY.current = window.scrollY;

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Lock background scrolling when mobile menu is open
    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [menuOpen]);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            {/* ================= NAVBAR ================= */}

            <header
                className={`glass-nav sticky top-0 z-50 w-full transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
                    } ${scrolled ? "shadow-lg" : ""}`}
            >
                <nav
                    className="flex h-20 w-full items-center justify-between px-5 sm:px-8 lg:px-10"
                    aria-label="Main navigation"
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={(event) => handleNavigation(event, "/")}
                        className="flex shrink-0 items-center gap-3"
                        aria-label="DXM India homepage"
                    >
                        <Image
                            src="/images/dxm-logo.png"
                            alt="DXM emblem"
                            width={56}
                            height={56}
                            priority
                            className="size-12 rounded-full object-contain"
                        />

                        <span className="flex flex-col leading-none text-white">
                            <span className="text-3xl font-black tracking-tighter">
                                DXM
                            </span>

                            <span className="mt-1 text-[9px] font-semibold tracking-[0.45em] text-neutral-400">
                                INDIA
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-7 lg:flex xl:gap-9">
                        {navigationLinks.map((link) => {
                            const isActive = pathname === link.href;

                            return (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={(event) =>
                                        handleNavigation(event, link.href)
                                    }
                                    aria-current={isActive ? "page" : undefined}
                                    className={`relative py-2 text-sm font-medium transition-colors duration-200 ${isActive
                                            ? "text-white"
                                            : "text-neutral-300 hover:text-white"
                                        }`}
                                >
                                    {link.label}

                                    <span
                                        className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#A71930] transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0"
                                            }`}
                                    />
                                </Link>
                            );
                        })}

                        {/* For Bands CTA */}
                        <Link
                            href="/for-bands"
                            onClick={(event) =>
                                handleNavigation(event, "/for-bands")
                            }
                            className="group main-cta shine inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-black transition-colors duration-200 hover:bg-neutral-300"
                        >
                            For Bands

                            <FiArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        className="flex size-11 shrink-0 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        <FiMenu size={23} />
                    </button>
                </nav>
            </header>

            {/* ================= MOBILE DRAWER ================= */}

            <div
                className={`fixed inset-0 z-60 lg:hidden ${menuOpen
                        ? "visible"
                        : "invisible pointer-events-none"
                    }`}
                aria-hidden={!menuOpen}
            >
                {/* Backdrop */}
                <button
                    type="button"
                    onClick={closeMenu}
                    className={`absolute inset-0 h-full w-full bg-black/10 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"
                        }`}
                    aria-label="Close navigation menu"
                    tabIndex={menuOpen ? 0 : -1}
                />

                {/* Drawer Panel */}
                <aside
                    id="mobile-navigation"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                    inert={!menuOpen}
                    className={`absolute right-10 top-10 flex h-dvh w-[85%] max-w-90 flex-col overflow-y-auto border-l border-white/10 bg-neutral-950 p-6 shadow-2xl transition-transform duration-300 ease-out sm:p-7 ${menuOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    {/* Drawer Header */}
                    <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 pb-6">
                        <Link
                            href="/"
                            onClick={(event) => handleNavigation(event, "/")}
                            tabIndex={menuOpen ? 0 : -1}
                            className="flex items-center gap-2 text-2xl font-black tracking-tighter text-white"
                        >
                            DXM

                            <span className="text-xs font-semibold tracking-widest text-neutral-400">
                                INDIA
                            </span>
                        </Link>

                        <button
                            type="button"
                            onClick={closeMenu}
                            tabIndex={menuOpen ? 0 : -1}
                            className="flex size-11 shrink-0 items-center justify-center rounded-md text-crimson-700 transition-colors hover:bg-white/10"
                            aria-label="Close navigation menu"
                        >
                            <FiX size={32} />
                        </button>
                    </div>

                    {/* Drawer Navigation Links */}
                    <div className="mt-8 flex flex-col">
                        {navigationLinks.map((link, index) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={(event) =>
                                    handleNavigation(event, link.href)
                                }
                                tabIndex={menuOpen ? 0 : -1}
                                className="flex items-center justify-between border-b border-white/10 py-5 text-lg font-semibold text-neutral-300 transition-colors hover:text-white"
                            >
                                <span>{link.label}</span>

                                <span className="text-sm text-neutral-600">
                                    0{index + 1}
                                </span>
                            </Link>
                        ))}
                    </div>

                    {/* Drawer CTA */}
                    <div className="mt-auto shrink-0 border-t border-white/10 pt-6">
                        <Link
                            href="/for-bands"
                            onClick={(event) =>
                                handleNavigation(event, "/for-bands")
                            }
                            tabIndex={menuOpen ? 0 : -1}
                            className="flex main-cta shine items-center justify-between rounded-md bg-black px-5 py-4 font-bold text-white"
                        >
                            For Bands

                            <FiArrowUpRight size={20} />
                        </Link>

                        <p className="mt-5 text-xs tracking-wide text-neutral-500">
                            DXM INDIA — UNDERGROUND MUSIC CULTURE
                        </p>
                    </div>
                </aside>
            </div>
        </>
    );
}
