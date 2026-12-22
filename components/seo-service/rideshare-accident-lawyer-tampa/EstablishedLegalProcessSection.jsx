import React from "react";
import {
  Smartphone,
  Receipt,
  FileSearch,
  Camera,
  ClipboardList,
  Scale,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Smartphone,
    title: "Classification of the Driver's Platform Activity at Collision Time",
    description:
      "We verify the driver's exact app status at the moment of impact. Exact timestamps for offline, waiting, en-route, or on-trip periods establish which statutory coverage tier governs your claim. Accurate classification prevents commercial carriers from improperly shifting responsibility onto low-limit personal auto policies.",
  },
  {
    number: "02",
    icon: Receipt,
    title: "Acquisition of Passenger Receipts and Electronic Ride Confirmations",
    description:
      "Our team gathers digital trip logs, payment confirmations and electronic dispatch data. These records prove commercial trip activity even when a driver or insurance company denies involvement. We also subpoena platform server logs if the rideshare company resists voluntary data disclosure.",
  },
  {
    number: "03",
    icon: FileSearch,
    title: "Review of Applicable Policy Limits and Insurance Exclusions",
    description:
      "We inspect all personal auto policies, commercial TNC policies and uninsured motorist endorsements. Thorough policy analysis reveals every dollar of available coverage and neutralizes improper coverage exclusions. Stacked or secondary insurance policies often increase total financial recovery for severely injured clients.",
  },
  {
    number: "04",
    icon: Camera,
    title: "Reconstruction of the Collision Through Independent Evidence",
    description:
      "We gather dashcam video, nearby business surveillance footage, vehicle damage photos and witness statements. When liability remains contested, independent crash reconstruction experts analyze vehicle dynamics and roadway evidence. Objective physical evidence counters biased driver accounts and clarifies exact fault shares under Florida law.",
  },
  {
    number: "05",
    icon: ClipboardList,
    title: "Documentation of Injury-Related Financial and Personal Losses",
    description:
      "We collect hospital bills, diagnostic scans, specialist evaluations and employer wage statements. Complete documentation proves the full financial and human cost of your injuries. Medical and economic experts also project lifetime care expenses and diminished earning capacity for permanent impairments.",
  },
  {
    number: "06",
    icon: Scale,
    title: "Preparation of Settlement Submissions and Litigation Filings",
    description:
      "We present a comprehensive demand package backed by solid medical and digital proof. If an insurance company refuses a fair settlement, we file a formal lawsuit in Hillsborough County court. Litigation unlocks formal discovery tools, including sworn depositions of the rideshare driver and corporate representatives.",
  },
];

const EstablishedLegalProcessSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Established Legal Process for Handling Tampa Rideshare Accident
            Cases
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Carter Injury Law follows a disciplined, step-by-step investigation
            process to build trial-ready claims from day one.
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
