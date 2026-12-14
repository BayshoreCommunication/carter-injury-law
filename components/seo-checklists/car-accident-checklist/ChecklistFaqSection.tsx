import React from "react";
import { HelpCircle } from "lucide-react";
import { checklistFaqs } from "./carAccidentChecklistData";

export default function ChecklistFaqSection() {
  return (
    <section className="w-full bg-white border-t border-gray-100 py-16 md:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 md:mb-12 flex flex-col gap-3">
          <div className="h-1 w-14 rounded-full bg-primary" />
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-secondary tracking-tight">
            Common questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {checklistFaqs.map((faq) => (
            <div
              key={faq.question}
              className="flex flex-col gap-2.5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <HelpCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <h3 className="text-lg sm:text-xl font-bold text-secondary leading-snug">
                  {faq.question}
                </h3>
              </div>
              <p className="pl-8 text-base leading-relaxed text-gray-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
