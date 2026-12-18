"use client";

import { useState } from "react";

import ApplicationTypeSelector from "./ApplicationTypeSelector";
import BandApplicationForm from "./BandApplicationForm";
import ApplicationFAQ from "./ApplicationFAQ";

export default function BandApplicationSection() {
  const [applicationType, setApplicationType] = useState("touring");

  return (
    <section
      id="band-application"
      className="relative isolate overflow-hidden bg-[#090909] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28"
    >
      {/* Animated Stage Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* ----------------------Left Moving Spotlight */}
        <div
          className="absolute -top-[15%] left-[-35%] h-[140%] w-[85%] origin-top animate-[spotlightLeft_14s_ease-in-out_infinite] opacity-90"
          style={{
            background:
              "linear-gradient(180deg, rgba(100,27,50,0.08) 0%, rgba(100,27,50,0.45) 35%, rgba(194,24,75,0.24) 75%, transparent 100%)",
            clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
            filter: "blur(35px)",
          }}
        />

        {/* -----------------------Right Moving Spotlight */}
        <div
          className="absolute -top-[15%] right-[-35%] h-[140%] w-[85%] origin-top animate-[spotlightRight_18s_ease-in-out_infinite] opacity-90"
          style={{
            background:
              "linear-gradient(180deg, rgba(51,78,120,0.06) 0%, rgba(51,78,120,0.35) 35%, rgba(120,147,184,0.18) 75%, transparent 100%)",
            clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
            filter: "blur(35px)",
          }}
        />

        {/* Static Left Wine Glow */}
        <div className="absolute -left-[20%] top-[10%] h-[600px] w-[600px] rounded-full bg-[#8C2045]/25 blur-[160px]" />

        {/* Static Right Cherry Glow */}
        <div className="absolute -right-[20%] top-[35%] h-[650px] w-[650px] rounded-full bg-[#C2184B]/20 blur-[170px]" />

        {/* Bottom Stage Haze */}
        <div className="absolute bottom-[-20%] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#641B32]/35 blur-[180px]" />

        {/* Subtle Dark Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(9,9,9,0.45)_100%)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Section Introduction */}
        <div className="mx-auto mb-12 max-w-4xl text-center lg:mb-14">
          <span className="mb-5 inline-flex items-center rounded-full border border-[#C2184B]/30 bg-[#641B32]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E58AA8] backdrop-blur-xl">
            Work With DXM India
          </span>

          <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-7xl">
            Let&apos;s Build
            <span className="mt-2 block bg-gradient-to-r from-[#8C2045] to-[#C2184B] bg-clip-text text-transparent">
              Something Brutal.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
            Whether you&apos;re looking for booking opportunities or want to
            submit your music to our record label network, start by choosing the
            right application.
          </p>
        </div>

        {/* Application Type Selector */}
        <div className="mx-auto mb-8 w-full max-w-6xl">
          <ApplicationTypeSelector
            applicationType={applicationType}
            setApplicationType={setApplicationType}
          />
        </div>

        {/* Application Form */}
        <div className="mx-auto w-full max-w-6xl">
          <BandApplicationForm applicationType={applicationType} />
        </div>

        {/* Frequently Asked Questions */}
        <div className="mx-auto mt-20 w-full max-w-5xl lg:mt-28">
          <ApplicationFAQ applicationType={applicationType} />
        </div>
      </div>
    </section>
  );
}
