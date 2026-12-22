"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "Can I File a Claim if a Dog Bites Me While I Am Caring for Someone Else's Pet?",
    answer:
      "Florida courts examine whether you accepted temporary custody and control of the animal as a paid pet caregiver. While statutory strict liability rules sometimes treat temporary keepers differently, you may still pursue valid negligence-based injury claims. If an owner concealed known biting behavior or provided defective restraint gear, our dog bite lawyer Largo evaluates recovery.",
  },
  {
    question:
      "Does Florida Dog Bite Law Apply to Injuries Caused by a Dog That Has Never Attacked Anyone Before?",
    answer:
      "Florida Statutes § 767.04 holds dog owners strictly liable even when their pet has zero history of prior aggression. Florida rejects the outdated one-bite rule that protects negligent owners after an animal's first attack on a visitor. As long as you occupied public property or visited private premises lawfully, the owner answers for bite damages.",
  },
  {
    question:
      "Can I Recover Compensation if a Dog Attack Causes Injuries Without Breaking the Skin?",
    answer:
      "Large, unrestrained dogs frequently knock pedestrians to concrete sidewalks, causing broken wrists, concussions and painful back injuries. Even without puncture wounds, Florida negligence laws allow injured victims to seek compensation when an owner fails to control. Witness accounts and emergency medical records prove that the charging animal directly caused your fall and physical trauma.",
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
            const panelId = `largo-dog-bite-faq-panel-${idx}`;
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
