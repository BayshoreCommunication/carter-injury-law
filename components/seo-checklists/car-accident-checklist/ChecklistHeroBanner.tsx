import React from "react";
import { IoCall } from "react-icons/io5";
import { ShieldCheck } from "lucide-react";
import ChecklistFormCard from "./ChecklistFormCard";
import { heroContent } from "./carAccidentChecklistData";

export default function ChecklistHeroBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-secondary text-white">
      {/* Subtle website-matched ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(206,37,35,0.20),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-primary via-[#EC1D21] to-primary"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Headline, copy, firm credibility & 24/7 phone CTA */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-white/95">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>Free Florida Car Accident Checklist</span>
            </div>

            <h1 className="[font-family:inherit] text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold leading-[1.12] tracking-tight text-white">
              {heroContent.heading}
            </h1>

            <p className="max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-gray-200 font-normal">
              {heroContent.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-2">
              <div className="w-fit border-b-4 border-primary pb-2 text-base sm:text-lg font-bold text-white">
                {heroContent.firmTag}
              </div>

              <a
                href={heroContent.phoneHref}
                className="group inline-flex w-fit min-h-[46px] items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-base sm:text-lg font-bold text-white transition duration-200 hover:border-primary hover:bg-primary"
              >
                <IoCall className="h-5 w-5 text-primary shrink-0 transition-colors group-hover:text-white" />
                <span>{heroContent.phoneLabel}</span>
              </a>
            </div>
          </div>

          {/* Right column: Lead capture checklist card */}
          <div className="lg:col-span-5">
            <ChecklistFormCard />
          </div>
        </div>
      </div>
    </section>
  );
}
