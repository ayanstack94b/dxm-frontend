"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiPhone,
  FiMessageCircle,
  FiMail,
  FiMapPin,
  FiCopy,
  FiCheck,
} from "react-icons/fi";

const contactItems = [
  {
    title: "Call Us",
    description: "Have a question? Speak directly with the DXM team.",
    value: "+91 82829 88234",
    copyMessage: "Phone number copied!",
    icon: FiPhone,
  },
  {
    title: "WhatsApp",
    description: "Connect with us directly on WhatsApp.",
    value: "+91 82829 88234",
    copyMessage: "WhatsApp number copied!",
    icon: FiMessageCircle,
  },
  {
    title: "Email Us",
    description: "For general enquiries and collaborations.",
    value: "dxmindiaofficial@gmail.com",
    copyMessage: "Email address copied!",
    icon: FiMail,
  },
  {
    title: "Our Location",
    description: "Based in Kolkata, West Bengal, India.",
    value: "Kolkata, West Bengal, India",
    copyMessage: "Location copied!",
    icon: FiMapPin,
  },
];

export default function ContactInformation() {
  const shouldReduceMotion = useReducedMotion();
  const [copiedCard, setCopiedCard] = useState("");

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard.writeText(item.value);

      setCopiedCard(item.title);

      // Clear the notification after a short delay.
      window.setTimeout(() => {
        setCopiedCard((current) => (current === item.title ? "" : current));
      }, 2500);
    } catch (error) {
      console.error("Clipboard copy failed:", error);

      setCopiedCard("");
    }
  };

  return (
    <section
      aria-labelledby="contact-information-heading"
      className="relative w-full px-5 py-16 sm:px-8 sm:py-20 md:px-12 lg:px-16 xl:px-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            <span className="h-px w-8 bg-[#C2184B]" />
            Contact Information
          </span>

          <h2
            id="contact-information-heading"
            className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            CONNECT WITH
            <span className="text-[#C2184B]"> DXM INDIA.</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
            Whether you have a question, an event enquiry or a collaboration
            idea, choose the best way to reach our team.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            const isCopied = copiedCard === item.title;

            return (
              <motion.div
                key={item.title}
                custom={index}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView={shouldReduceMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  aria-label={`Copy ${item.title}: ${item.value}`}
                  className={`group glass-card flex h-full min-h-[280px] w-full flex-col rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                    isCopied
                      ? "border-[#C2184B]/70 bg-[#641B32]/10"
                      : "border-white/10 hover:border-[#8C2045]/60 hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#641B32]/20 text-[#C2184B]">
                    <Icon size={22} />
                  </div>

                  {/* Details */}
                  <div className="mt-6">
                    <h3 className="text-lg font-bold uppercase tracking-wide text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 min-h-[48px] text-sm leading-6 text-white/60">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 break-words text-sm font-semibold text-white/90">
                    {item.value}
                  </p>

                  {/* Copy Action */}
                  <span
                    className={`mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${
                      isCopied
                        ? "text-[#C2184B]"
                        : "text-white/60 group-hover:text-[#C2184B]"
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <FiCheck size={16} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <FiCopy size={16} />
                        Click to Copy
                      </>
                    )}
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Copy Notification */}
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-xl border border-[#8C2045]/50 bg-[#170b10] px-5 py-3 text-sm font-medium text-white shadow-2xl transition-all duration-300 ${
            copiedCard
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-4 opacity-0"
          }`}
        >
          <FiCheck className="shrink-0 text-[#C2184B]" size={18} />

          {contactItems.find((item) => item.title === copiedCard)
            ?.copyMessage || "Copied to clipboard!"}
        </div>
      </div>
    </section>
  );
}
