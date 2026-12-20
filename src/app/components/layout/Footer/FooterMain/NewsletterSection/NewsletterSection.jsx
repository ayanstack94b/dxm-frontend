
"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import api from "@/lib/api";
import LegalSection from "../../FooterBottom/LegalSection/LegalSection";

export default function NewsletterSection() {
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubscribe = async (e) => {
        e.preventDefault();

        const trimmedEmail = email.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Email",
                text: "Please enter a valid email address.",
                confirmButtonColor: "#8C2045",
                background: "#141414",
                color: "#ffffff",
            });
            return;
        }

        try {
            setIsSubmitting(true);

            const response = await api("/subscriptions", {
                method: "POST",
                body: JSON.stringify({
                    email: trimmedEmail,
                }),
            });

            setEmail("");

            const isDuplicate =
                response.message?.toLowerCase().includes("already subscribed");

            Swal.fire({
                icon: isDuplicate ? "info" : "success",
                title: isDuplicate ? "Already Subscribed" : "Subscription Successful",
                text: response.message,
                confirmButtonColor: "#8C2045",
                background: "#141414",
                color: "#ffffff",
            });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Subscription Failed",
                text: error.message || "Something went wrong. Please try again.",
                confirmButtonColor: "#8C2045",
                background: "#141414",
                color: "#ffffff",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex w-full flex-col items-start gap-4">

            <h3 className="text-sm font-semibold tracking-wider text-[var(--foreground)] uppercase">
                Stay Connected
            </h3>

            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                Get updates about upcoming gigs, tours and announcements from DXM India.
            </p>

            <form
                onSubmit={handleSubscribe}
                className="flex w-full max-w-sm items-center gap-2"
            >
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    aria-label="Newsletter email address"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--text-secondary)] outline-none transition-all duration-300 focus:border-[var(--wine-light)] focus:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-60"
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="shrink-0 rounded-md border border-[var(--wine)]/40 bg-[var(--wine)]/20 px-4 py-2 text-xs font-medium text-[var(--foreground)] transition-all duration-300 hover:border-[var(--wine-light)] hover:bg-[var(--wine)]/35 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting ? "Submitting..." : "Subscribe"}
                </button>
            </form>

            <p className="text-xs text-[var(--text-secondary)]">
                {isSubmitting
                    ? "Processing your subscription..."
                    : "Stay connected with the DXM underground."}
            </p>

            <div className="w-full pt-2">
                <LegalSection />
            </div>

        </div>
    );
}
