import React from "react";
import { Shield, FileText, Cpu, Wrench, ClipboardCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Shield,
    title: "Immediate Preservation of the Wrecked Vehicle and Accident Scene Evidence",
    description:
      "We send formal preservation notices right away to store your vehicle inside a secure facility. Our investigators also photograph road gouges, debris paths and shoulder drop-offs before weather erases them. When our team locks down this physical evidence, negligent parties cannot hide crucial proof.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Collection of Florida Highway Crash Reports and Witness Accounts",
    description:
      "Our team obtains official Florida Highway Safety and Motor Vehicles crash reports and supplemental traffic diagrams. We contact eyewitnesses and emergency responders quickly while their memories of the collision remain clear. Independent witness statements often refute inaccurate assumptions in an initial police report.",
  },
  {
    number: "03",
    icon: Cpu,
    title: "Examination of Event Data Recorders and Vehicle Electronic Systems",
    description:
      "Modern vehicles store vital pre-crash data inside onboard airbag control modules. Forensic specialists extract speed, throttle position, brake pressure and stability control activity from those black boxes. This electronic telemetry provides an objective second-by-second timeline of the rollover sequence.",
  },
  {
    number: "04",
    icon: Wrench,
    title: "Independent Accident Reconstruction and Mechanical Engineering Review",
    description:
      "Qualified reconstructionists analyze vehicle weight distribution, road angles and tire marks to pinpoint the rollover trigger. Automotive engineers examine failed tires, steering linkages and roof welds for manufacturing defects. Their expert reports give your claim strong scientific credibility during negotiations and trial.",
  },
  {
    number: "05",
    icon: ClipboardCheck,
    title: "Medical Assessment and Preparation of a Detailed Compensation Demand",
    description:
      "We collect hospital bills, diagnostic scans and physician prognoses to document your total financial harm. Our attorneys then submit a thorough demand package to every responsible insurance company. If an insurance company refuses fair payment, we file a lawsuit and prepare for court.",
  },
];

const EstablishedLegalProcessSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Established Legal Process for Handling Tampa Rollover Accident Cases
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            When you handle a rollover claim, you must act fast before physical
            wreckage and digital records disappear. Our legal team follows a
            proven five-step investigation process to protect your rights from
            the start.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.number}
                className="bg-[#faf9f6] rounded-[20px] p-6 sm:p-7 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-3xl font-extrabold text-secondary/15 select-none"
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EstablishedLegalProcessSection;
