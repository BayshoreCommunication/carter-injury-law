import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bottomCtaContent } from "./carAccidentChecklistData";

export default function ChecklistCtaSection() {
  return (
    <>
      <section className="w-full bg-[#F4F6F9] py-14 md:py-16 border-t border-gray-200/80">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10 rounded-2xl bg-secondary p-8 md:p-10 text-white shadow-xl border-l-4 border-l-primary">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {bottomCtaContent.heading}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-gray-200">
                {bottomCtaContent.description}
              </p>
            </div>

            <Link
              href={bottomCtaContent.buttonHref}
              className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-lg bg-primary px-7 py-4 text-base sm:text-lg font-bold text-white shadow-md transition duration-200 hover:bg-[#b51e1c]"
            >
              <span>{bottomCtaContent.buttonLabel}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10 border-t border-gray-100">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 text-sm leading-relaxed text-gray-500 space-y-1.5">
          <p className="font-semibold text-secondary">
            {bottomCtaContent.officeLine}
          </p>
          <p>{bottomCtaContent.disclaimer}</p>
        </div>
      </section>
    </>
  );
}
