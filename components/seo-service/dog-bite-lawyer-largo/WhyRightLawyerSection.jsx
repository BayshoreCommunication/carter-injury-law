import React from "react";
import Image from "next/image";
import { MessageSquareWarning, FileSearch, Activity, ShieldAlert } from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-largo";

const risks = [
  {
    icon: MessageSquareWarning,
    title: "Conflicting Testimony About the Events Leading to the Attack",
    description:
      "Dog owners and insurance adjusters frequently claim that the injured person provoked the animal before the bite. Without independent witness statements or prompt scene documentation, false provocation arguments reduce your rightful financial recovery significantly. Skilled legal advocates gather neutral eyewitness accounts early to counter distorted versions of how the attack began.",
  },
  {
    icon: FileSearch,
    title: "Unavailable Vaccination Records and Incomplete Animal History",
    description:
      "Uncooperative pet owners sometimes withhold rabies vaccination certificates or conceal prior aggressive incidents involving their animal. Without immunization proof, bite victims must undergo painful, expensive post-exposure rabies shots as a medical precaution. Attorneys subpoena veterinary files and official county records to reveal hidden bite histories and verify vaccination status.",
  },
  {
    icon: Activity,
    title: "Underestimating the Long-Term Effects of Nerve and Tendon Damage",
    description:
      "Surface puncture wounds often heal within weeks while deeper nerve, muscle and tendon injuries cause lasting impairment. Victims who settle quickly before completing specialist evaluations miss compensation for permanent numbness, weakness or joint stiffness. Thorough medical documentation captures ongoing functional deficits so your settlement demand reflects every future care requirement.",
  },
  {
    icon: ShieldAlert,
    title: "Overlooking Medical Liens and Settlement Release Conditions",
    description:
      "Health insurers and government benefit programs often assert reimbursement liens against personal injury settlements after paying treatment bills. Broad insurance release forms also extinguish your right to pursue other liable parties once you sign them. Careful legal review resolves subrogation claims properly and protects your net financial recovery from unexpected post-settlement deductions.",
  },
];

const WhyRightLawyerSection = () => {
  const reviewImg = getSeoImage(
    "largo-dog-bite-attorney-reviewing-medical-claim-law.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Why Largo Dog Bite Victims Lose Out on Compensation Without Legal
            Representation After an Attack
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Insurance adjusters routinely exploit unrepresented bite victims by
            disputing liability, minimizing nerve damage and rushing low
            payouts. Early legal guidance protects your financial recovery from
            these common defense strategies and preserves vital case evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 h-[380px] sm:h-[460px] lg:h-[560px]">
              <Image
                src={reviewImg.filePath}
                alt={reviewImg.altText}
                title={reviewImg.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 space-y-5">
            {risks.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-[#faf9f6] border border-gray-100 hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-secondary mb-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyRightLawyerSection;
