import React from "react";
import Link from "next/link";
import {
  ClipboardList,
  SearchCheck,
  FileText,
  Calculator,
  Gavel,
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Initial Injury Assessment and Dog Attack Case Review",
    description:
      "Your legal team reviews how the attack happened, where you stood and what injuries you suffered. We examine photos of your wounds, hospital discharge papers and any messages from the dog owner. Our attorneys also identify potential legal defenses before insurance adjusters build a case against you. You receive clear answers about medical bills and your immediate legal options under Florida law.",
  },
  {
    step: "02",
    icon: SearchCheck,
    title: "Verification of Dog Ownership and Animal Records",
    description:
      "Our investigators check county pet registrations, veterinary records and lease agreements to confirm legal ownership. We also search microchip records and social media posts when an owner denies owning the dog. Animal control records reveal whether the dog had prior bite complaints or a dangerous dog classification. Under Florida's Pam Rock Act, owners of classified dangerous dogs must carry $100,000 in liability insurance. Prior aggressive incidents also strengthen premises negligence claims against landlords or property management companies.",
  },
  {
    step: "03",
    icon: FileText,
    title: "Collection of Medical Reports and Witness Testimony",
    description:
      "Our legal team gathers emergency room records, surgical notes and diagnostic scans to prove your injuries. We request specialist evaluations from plastic surgeons and neurologists to document permanent tissue or nerve damage. Witness interviews confirm how the attack happened and disprove false claims that you provoked the dog. Strong medical records and witness testimony give your injury claim credibility during settlement negotiations.",
  },
  {
    step: "04",
    icon: Calculator,
    title: "Evaluation of Insurance Coverage and Financial Losses",
    description:
      "Our attorneys calculate all current medical bills, future treatment costs, lost wages and emotional distress. We identify every available insurance policy, including homeowners coverage, renters insurance and personal umbrella policies. Our review also checks commercial liability insurance when a dog attack happens at a business. Actual compensation depends on applicable policy limits, coverage exclusions and documented proof of damages. Accurate case valuation helps prevent you from accepting a settlement that leaves future medical bills unpaid.",
  },
  {
    step: "05",
    icon: Gavel,
    title: "Settlement Negotiations and Trial Preparation",
    description:
      "Your attorney sends a detailed demand letter backed by medical records, wage proof and Florida statutes. We counter lowball insurance offers with documented proof of your pain, scarring and financial losses. If the insurance company refuses fair compensation, our trial team files a lawsuit in Hillsborough County. Thorough trial preparation shows insurance companies that we will take your case to a jury.",
  },
];

const EstablishedLegalProcessSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Established Legal Process for Handling Tampa Dog Bite Cases
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Carter Injury Law follows a clear, proven legal process to build{" "}
            <Link
              href="/dog-bite-lawyer-largo"
              className="text-primary font-semibold underline hover:text-secondary"
            >
              well supported dog bite claims
            </Link>
            . Each step focuses on proving liability, documenting your damages
            and maximizing your financial recovery.
          </p>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {steps.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.step}
                className="bg-gray-50/80 rounded-2xl p-6 sm:p-8 border border-gray-100 flex flex-col md:flex-row items-start md:items-center gap-6 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4 shrink-0">
                  <span
                    aria-hidden="true"
                    className="text-3xl font-extrabold text-primary"
                  >
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-primary flex items-center justify-center">
                    <IconComp className="w-6 h-6" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-secondary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EstablishedLegalProcessSection;
