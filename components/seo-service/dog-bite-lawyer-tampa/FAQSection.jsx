"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "Can I File a Claim if a Dog Attacks Me on My Friend's Property?",
    answer:
      "Yes, Florida Statute 767.04 protects invited social guests on private property just like strangers in public. Your friend's homeowners or renters insurance policy typically pays the claim rather than their personal savings. Filing an insurance claim lets you cover steep medical bills without straining a personal friendship.",
  },
  {
    question:
      "Who Pays My Medical Bills if the Dog Owner Has No Homeowners Insurance?",
    answer:
      "Your lawyer checks for renters coverage, umbrella policies or a landlord's commercial insurance on the property. Personal health insurance or medical payments coverage can also fund early treatment right after the bite. Your attorney explores every available insurance source and personal asset to cover your unpaid losses.",
  },
  {
    question:
      "Can I Recover Compensation for Facial Scarring That Develops After the Initial Treatment?",
    answer:
      "Yes, permanent disfigurement and future plastic surgery costs form major parts of a Florida injury claim. Scar tissue often tightens or changes color months after emergency doctors close the initial wound. Reconstructive surgeons document long-term scar revision costs before you accept any final settlement.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `tampa-dog-bite-faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="bg-white rounded-[20px] border border-gray-200/80 shadow-sm overflow-hidden transition-all duration-200"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-extrabold text-secondary text-base sm:text-lg hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary/30"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-red-50 text-primary" : "text-gray-500"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="px-6 pb-6 pt-3 text-gray-600 text-sm sm:text-base leading-relaxed font-medium border-t border-gray-100"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
