"use client";

import { CheckCircle2, ArrowRight, Mail, RotateCcw } from "lucide-react";

export default function ApplicationSuccess({
  applicationType,
  onSubmitAnother,
}) {
  const isTouring = applicationType === "touring";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#C2184B]/25 bg-white/[0.035] px-6 py-12 text-center shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur-2xl sm:px-12 sm:py-16">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C2184B]/10 blur-[100px]"
      />

      {/* Success icon */}
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#C2184B]/40 bg-[#641B32]/25 shadow-[0_0_35px_rgba(194,24,75,0.12)]">
        <CheckCircle2 size={40} strokeWidth={1.5} className="text-[#F0A0BA]" />
      </div>

      {/* Confirmation text */}
      <div className="relative mx-auto mt-8 max-w-xl">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E58AA8]">
          Submission Received
        </span>

        <h2 className="mt-4 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
          Application
          <span className="block bg-gradient-to-r from-[#8C2045] to-[#C2184B] bg-clip-text text-transparent">
            Successfully Submitted.
          </span>
        </h2>

        <p className="mt-5 text-sm leading-7 text-white/55 sm:text-base">
          Thank you for reaching out to DXM India. Your{" "}
          {isTouring ? "touring and booking" : "record label"} application has
          been received.
        </p>
      </div>

      {/* Next steps */}
      <div className="relative mx-auto mt-9 max-w-lg rounded-xl border border-white/10 bg-black/20 p-5 text-left sm:p-6">
        <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white">
          <Mail size={17} className="text-[#E58AA8]" />
          What Happens Next?
        </h3>

        <ul className="mt-4 space-y-3 text-sm leading-6 text-white/55">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2184B]" />
            Our team will review your submitted information and materials.
          </li>

          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2184B]" />
            We may contact you if we need additional information.
          </li>

          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2184B]" />
            Keep an eye on the email address you provided for updates.
          </li>
        </ul>
      </div>

      {/* Submit another application */}
      <div className="relative mt-9">
        <button
          type="button"
          onClick={onSubmitAnother}
          className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#C2184B]/50 hover:bg-[#641B32]/20"
        >
          <RotateCcw size={15} />
          Submit Another Application
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
