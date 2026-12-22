
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiPlus, FiMinus, FiArrowUpRight } from "react-icons/fi";

const faqData = [
    {
        id: 1,
        question: "What is DXM India?",
        answer:
            "DXM India (Diabolus Ex Machina) is an independent extreme metal concert organisation, booking agency and tour management platform based in Kolkata, India. We work to strengthen the underground metal community by creating opportunities for bands, artists and audiences to connect through live music.",
    },
    {
        id: 2,
        question: "Why was DXM India established?",
        answer:
            "DXM India was established to create more opportunities for the underground extreme metal scene. Our purpose is to bring bands and audiences together, support independent artists and build spaces where extreme music can thrive through concerts, tours and artist bookings.",
    },
    {
        id: 3,
        question: "Which music genres does DXM India focus on?",
        answer:
            "Our primary focus is underground extreme metal, including Death Metal, Deathcore, Black Metal, Metalcore and related extreme music subgenres. We are interested in working with artists who contribute to the diversity and intensity of the underground music scene.",
    },
    {
        id: 4,
        question: "What does DXM India do?",
        answer:
            "We organise live metal concerts, coordinate tours, facilitate artist bookings and connect underground bands with audiences. Our work involves event planning, artist coordination, promotion and tour management to help bring extreme metal performances to the stage.",
    },
    {
        id: 5,
        question: "Does DXM India organise tours across India?",
        answer:
            "Yes. DXM India works on multi-city concert tours across India, coordinating performances in different cities and connecting bands with local underground metal communities. Tour locations and schedules depend on the individual tour and its arrangements.",
    },
    {
        id: 6,
        question: "How can a band work with DXM India?",
        answer:
            "Bands interested in performing, touring or collaborating with DXM India can submit an application through our For Bands page. Share your band's background, music, Electronic Press Kit (EPK) and relevant links so our team can understand your project and review your application.",
    },
    {
        id: 7,
        question: "How can I attend DXM India events?",
        answer:
            "You can explore upcoming concerts and tours on our Events page. Each event listing provides relevant information about the venue, date, artists and ticket availability. Follow the event's ticketing instructions to secure your entry.",
    },
    {
        id: 8,
        question: "How can I stay updated about upcoming DXM India events?",
        answer:
            "Follow DXM India on our official social media channels and subscribe to our newsletter. You can also regularly check our website for upcoming concerts, tour announcements, event updates and other underground metal news.",
    },
];

export default function FAQSection() {
    const [openItem, setOpenItem] = useState(1);
    const shouldReduceMotion = useReducedMotion();

    const toggleItem = (id) => {
        setOpenItem((current) => (current === id ? null : id));
    };

    const answerVariants = {
        hidden: {
            height: 0,
            opacity: 0,
        },
        visible: {
            height: "auto",
            opacity: 1,
            transition: {
                height: {
                    duration: shouldReduceMotion ? 0 : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                },
                opacity: {
                    duration: shouldReduceMotion ? 0 : 0.22,
                    delay: shouldReduceMotion ? 0 : 0.08,
                },
            },
        },
        exit: {
            height: 0,
            opacity: 0,
            transition: {
                height: {
                    duration: shouldReduceMotion ? 0 : 0.25,
                },
                opacity: {
                    duration: shouldReduceMotion ? 0 : 0.15,
                },
            },
        },
    };

    return (
        <section
            aria-labelledby="faq-heading"
            className="relative isolate w-full overflow-hidden px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-10 lg:py-28 xl:px-14"
        >
            {/* Ambient lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-72 w-72 rounded-full bg-[#641B32]/20 blur-[120px] sm:h-96 sm:w-96"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-72 w-72 rounded-full bg-[#C2184B]/10 blur-[120px] sm:h-96 sm:w-96"
            />

            <div className="relative mx-auto w-full max-w-7xl">
                {/* Section heading */}
                <div className="mb-12 max-w-3xl sm:mb-16">
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-9 bg-[#C2184B]" />

                        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D65A7C] sm:text-xs">
                            DXM INDIA / FREQUENTLY ASKED QUESTIONS
                        </span>
                    </div>

                    <h2
                        id="faq-heading"
                        className="text-3xl font-black uppercase leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
                    >
                        QUESTIONS FROM
                        <span className="mt-1 block bg-gradient-to-r from-[#8C2045] via-[#C2184B] to-[#F04475] bg-clip-text text-transparent">
                            THE UNDERGROUND
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-[#B8B3B5] sm:text-base sm:leading-8">
                        Everything you need to know about DXM India, our work, our events
                        and how to become part of the underground.
                    </p>
                </div>

                {/* FAQ accordion */}
                <div className="relative border-t border-white/[0.12]">
                    {faqData.map((item, index) => {
                        const isOpen = openItem === item.id;

                        const buttonId = `faq-question-${item.id}`;
                        const answerId = `faq-answer-${item.id}`;

                        return (
                            <div
                                key={item.id}
                                className={`relative border-b border-white/[0.12] transition-colors duration-300 ${isOpen ? "bg-white/[0.025]" : ""
                                    }`}
                            >
                                <button
                                    id={buttonId}
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={answerId}
                                    onClick={() => toggleItem(item.id)}
                                    className="group flex min-h-[76px] w-full items-center gap-4 py-5 text-left sm:min-h-[88px] sm:gap-6 sm:py-6"
                                >
                                    {/* Question number */}
                                    <span
                                        className={`hidden w-8 shrink-0 text-xs font-semibold tracking-widest transition-colors sm:block ${isOpen ? "text-[#C2184B]" : "text-white/30"
                                            }`}
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    {/* Question */}
                                    <span
                                        className={`flex-1 text-sm font-semibold leading-6 transition-colors duration-300 sm:text-base md:text-lg ${isOpen
                                                ? "text-white"
                                                : "text-white/75 group-hover:text-white"
                                            }`}
                                    >
                                        {item.question}
                                    </span>

                                    {/* Accordion icon */}
                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-10 sm:w-10 ${isOpen
                                                ? "border-[#C2184B]/60 bg-[#641B32]/30 text-[#F04475]"
                                                : "border-white/15 bg-white/[0.03] text-white/60 group-hover:border-[#8C2045] group-hover:text-white"
                                            }`}
                                    >
                                        {isOpen ? (
                                            <FiMinus size={17} aria-hidden="true" />
                                        ) : (
                                            <FiPlus size={17} aria-hidden="true" />
                                        )}
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={answerId}
                                            role="region"
                                            aria-labelledby={buttonId}
                                            key={answerId}
                                            variants={answerVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            className="overflow-hidden"
                                        >
                                            <div className="pb-6 pl-0 pr-12 sm:pb-7 sm:pl-14 sm:pr-16">
                                                <p className="max-w-3xl text-sm leading-7 text-[#B8B3B5] sm:text-[15px] sm:leading-8">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom note */}
                <div className="mt-9 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-6 text-[#929092]">
                        Still have questions? Get in touch with the DXM India team.
                    </p>

                    <a
                        href="/contact"
                        className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D65A7C] transition-colors duration-300 hover:text-[#F04475] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        CONTACT DXM
                        <FiArrowUpRight size={16} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
