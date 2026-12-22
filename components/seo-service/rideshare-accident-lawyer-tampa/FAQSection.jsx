"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "Does Uber or Lyft Insurance Cover an Accident When the Driver Has Accepted a Ride but Has Not Picked Up the Passenger?",
    answer:
      "Yes. Under Florida Statutes § 627.748, commercial coverage activates the moment a driver accepts a trip request. From trip acceptance until the passenger exits the vehicle, at least $1 million in primary liability coverage applies. This commercial policy covers injured passengers, other motorists and pedestrians harmed during the en-route pickup phase.",
  },
  {
    question:
      "Can I Pursue a Claim Against Two Different Drivers After a Multi-Vehicle Rideshare Collision?",
    answer:
      "Yes. When both your rideshare driver and another motorist share fault, you can pursue claims against both parties. Florida's comparative fault rules allocate financial responsibility based on each driver's exact share of fault. Claims against all liable motorists help maximize available insurance coverage when serious injuries create high medical bills.",
  },
  {
    question:
      "What Evidence Should I Keep if I Was Injured During an Uber or Lyft Trip?",
    answer:
      "Save screenshots of your Uber or Lyft trip receipt, driver profile and active route map immediately. Also keep the police crash report number, scene photos, witness contact details and all medical billing records. Immediate preservation of these records prevents an insurance company from disputing your trip status or injury timeline.",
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
            const panelId = `tampa-rideshare-faq-panel-${idx}`;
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
