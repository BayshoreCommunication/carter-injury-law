import React from "react";
import { AlertTriangle } from "lucide-react";
import { claimMistakes } from "./carAccidentChecklistData";

export default function ClaimMistakesSection() {
  return (
    <section className="w-full bg-[#F4F6F9] py-16 md:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 md:mb-12 flex flex-col gap-3">
          <div className="h-1 w-14 rounded-full bg-primary" />
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-secondary tracking-tight">
            Mistakes that can hurt your claim
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {claimMistakes.map((mistake) => (
            <div
              key={mistake.title}
              className="flex items-start gap-4 rounded-xl border border-gray-200/80 border-l-4 border-l-primary bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-secondary">
                  {mistake.title}
                </h3>
                <p className="text-base leading-relaxed text-gray-600">
                  {mistake.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
