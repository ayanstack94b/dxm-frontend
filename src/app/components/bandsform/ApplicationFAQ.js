"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqData = {
  touring: [
    {
      question: "What kind of bands can apply for touring opportunities?",
      answer:
        "DXM welcomes applications from extreme metal bands and related underground metal genres. Bands should provide accurate information about their music, lineup, live experience and availability.",
    },
    {
      question: "Do we need previous touring experience?",
      answer:
        "No. Previous touring experience is useful, but it is not necessarily a requirement. Emerging bands can also apply. Make sure to provide accessible music links and a live performance video if available.",
    },
    {
      question: "Can international bands apply?",
      answer:
        "Yes. Bands based outside India can submit applications. Mention your home country and preferred touring regions so our team can understand your requirements.",
    },
    {
      question: "What should our EPK include?",
      answer:
        "Ideally, your EPK should include a band biography, lineup information, genre, press photographs, achievements, previous performances and relevant contact details.",
    },
    {
      question: "Does submitting an application guarantee a booking?",
      answer:
        "No. Submission does not guarantee a booking, tour offer or performance opportunity. Every application is reviewed according to relevant opportunities, availability and suitability.",
    },
    {
      question: "How will DXM contact us?",
      answer:
        "Our team will use the official email address submitted in your application if there is a relevant opportunity or if additional information is required.",
    },
  ],

  label: [
    {
      question: "What kind of music can we submit?",
      answer:
        "DXM focuses on extreme metal and related underground metal genres. Submit music that represents your band's current sound and artistic direction.",
    },
    {
      question: "Can unsigned or independent bands apply?",
      answer:
        "Yes. Independent, unsigned and previously signed bands are welcome to submit their music for consideration.",
    },
    {
      question: "Do we need a complete album to apply?",
      answer:
        "No. You can apply with singles, EPs, demos or other available recordings. Describe your current release status and any upcoming projects accurately.",
    },
    {
      question: "What should we include in our music submission?",
      answer:
        "Provide an EPK, at least one accessible music link, your band logo and relevant background information. Album and social-media links can also help us understand your work.",
    },
    {
      question: "Does submitting a demo guarantee a record deal?",
      answer:
        "No. Submission does not guarantee a record deal, release agreement or partnership. All submissions are subject to review and mutual suitability.",
    },
    {
      question: "What kind of partnership can we discuss?",
      answer:
        "You can describe your goals in the Partnership Goals field. This may include distribution, promotion, physical releases or other potential collaborations. Any partnership would require separate discussion and agreement.",
    },
  ],
};

export default function ApplicationFAQ({ applicationType }) {
  const [openIndex, setOpenIndex] = useState(null);

  const isTouring = applicationType === "touring";

  const questions = isTouring ? faqData.touring : faqData.label;

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative">
      {/* Section heading */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C2184B]/30 bg-[#641B32]/20 text-[#E58AA8]">
          <HelpCircle size={23} strokeWidth={1.6} />
        </div>

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58AA8]">
          Need More Information?
        </span>

        <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
          Frequently Asked
          <span className="block text-[#C2184B]">Questions</span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/45">
          {isTouring
            ? "Find answers to common questions about touring, bookings and working with DXM India."
            : "Find answers to common questions about music submissions and potential record label partnerships."}
        </p>
      </div>

      {/* FAQ accordion */}
      <div className="space-y-3">
        {questions.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={`${applicationType}-${index}`}
              className={`overflow-hidden rounded-xl border backdrop-blur-xl transition-all duration-300 ${
                isOpen
                  ? "border-[#C2184B]/35 bg-[#641B32]/10"
                  : "border-white/10 bg-white/[0.025] hover:border-white/20"
              }`}
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <span
                  className={`text-sm font-bold leading-6 transition-colors sm:text-base ${
                    isOpen ? "text-[#F0A0BA]" : "text-white/85"
                  }`}
                >
                  {item.question}
                </span>

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 border-[#C2184B]/40 bg-[#641B32]/30 text-[#F0A0BA]"
                      : "border-white/10 bg-white/[0.03] text-white/45"
                  }`}
                >
                  <ChevronDown size={17} />
                </span>
              </button>

              <div id={`faq-answer-${index}`} hidden={!isOpen}>
                <div className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-6">
                  <p className="text-sm leading-7 text-white/55">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ footer */}
      <p className="mt-8 text-center text-xs leading-6 text-white/35">
        Still have questions? Contact the DXM India team before submitting your
        application.
      </p>
    </section>
  );
}
