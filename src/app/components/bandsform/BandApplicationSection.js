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
      className="relative isolate overflow-hidden bg-[#090909] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#641B32]/15 blur-[140px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#C2184B]/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Section introduction */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center rounded-full border border-[#C2184B]/30 bg-[#641B32]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E58AA8]">
            Work With DXM India
          </span>

          <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-7xl">
            Let&apos;s Build
            <span className="mt-2 block bg-gradient-to-r from-[#8C2045] to-[#C2184B] bg-clip-text text-transparent">
              Something Brutal.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
            Whether you&apos;re looking for booking opportunities or want to submit
            your music to our record label network, start by choosing the right
            application.
          </p>
        </div>

        {/* Application selector */}
        <div className="mx-auto mb-10 max-w-3xl">
          <ApplicationTypeSelector
            applicationType={applicationType}
            setApplicationType={setApplicationType}
          />
        </div>

        {/* Application form */}
        <div className="mx-auto max-w-4xl">
          <BandApplicationForm applicationType={applicationType} />
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-24 max-w-4xl">
          <ApplicationFAQ applicationType={applicationType} />
        </div>
      </div>
    </section>
  );
}
