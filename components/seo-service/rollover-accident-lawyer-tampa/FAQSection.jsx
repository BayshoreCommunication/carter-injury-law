"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "Can Passengers File a Claim After a Single-Vehicle Rollover Accident?",
    answer:
      "Yes, injured passengers can file injury claims against the negligent driver's auto policy after a single-vehicle rollover. Passengers may also pursue product liability claims if a tire blowout or vehicle defect triggered the crash. Florida law protects innocent passengers even when the driver of their own vehicle caused the overturn.",
  },
  {
    question:
      "Can a Vehicle Manufacturer Be Held Responsible if a Safety Defect Makes Rollover Injuries Worse?",
    answer:
      "Yes, Florida crashworthiness law holds automakers liable when defective roofs, airbags or seatbelts worsen occupant injuries. Even if another driver caused the initial crash, the manufacturer answers for preventable secondary trauma. Automotive engineers examine roof crush depth and restraint performance to prove these defect claims.",
  },
  {
    question:
      "Who Pays for My Injuries When a Commercial Truck Rolls Over Because Its Cargo Shifts?",
    answer:
      "The trucking company, third-party cargo loaders and commercial insurance companies share financial responsibility for unbalanced freight. Our attorneys inspect bills of lading, weight tickets and maintenance logs to identify every negligent business. Multiple commercial policies often apply when improper loading causes a tractor-trailer rollover.",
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
            const panelId = `tampa-rollover-faq-panel-${idx}`;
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
