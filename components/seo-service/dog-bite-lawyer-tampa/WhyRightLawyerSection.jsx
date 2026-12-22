import React from "react";
import Image from "next/image";
import { ShieldAlert, DollarSign, Users, MicOff } from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-tampa";

const points = [
  {
    icon: ShieldAlert,
    title: "Insurance Adjusters Disputing the Circumstances of an Attack",
    description:
      "Insurance adjusters often claim that you provoked the dog or ignored verbal warnings before the bite. Insurers may also argue that you entered private property without permission. Without independent witness statements, victims struggle to disprove false stories from the dog owner. Unfair blame reduces the financial compensation you recover for serious physical injuries.",
  },
  {
    icon: DollarSign,
    title: "Undocumented Injuries and Unrecognized Future Treatment Costs",
    description:
      "Deep puncture wounds often damage tendons and nerves beneath the skin that doctors detect later. Early settlement offers rarely cover future plastic surgery, physical therapy or scar revision treatment. Insurance companies push quick payouts before doctors evaluate permanent nerve damage or joint stiffness. Once you sign a settlement release, you give up the right to claim money for future bills.",
  },
  {
    icon: Users,
    title: "Disputed Dog Ownership and Unclear Liability",
    description:
      "Some dog owners avoid responsibility by claiming a friend, roommate or pet sitter controlled the dog. Others claim a stray dog wandered onto their property minutes before the bite happened. Attorneys prove true ownership using veterinary records, county registration files and lease agreements. Unrepresented victims often face delays when multiple parties blame each other to avoid paying damages.",
  },
  {
    icon: MicOff,
    title: "Recorded Statements That Complicate Injury Claims",
    description:
      "Insurance adjusters often call within days of an attack to request a recorded phone statement. Leading questions try to trap you into downplaying pain or admitting partial fault. Casual remarks like saying you feel better today can hurt claims for lasting nerve damage. Insurance companies later use those recordings out of context to lower your settlement value.",
  },
];

const WhyRightLawyerSection = () => {
  const consultImg = getSeoImage(
    "tampa-dog-bite-attorney-reviewing-medical-claim-law.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-5 relative">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 h-[380px] sm:h-[480px]">
              <Image
                src={consultImg.filePath}
                alt={consultImg.altText}
                title={consultImg.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-secondary tracking-tight leading-tight">
                Why Tampa Dog Bite Victims Lose Out on Compensation Without
                Legal Representation
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mt-4 font-medium leading-relaxed">
                Unrepresented injury victims face an uphill battle against
                experienced insurance defense teams. Insurance companies use
                calculated strategies to reduce payouts or deny valid injury
                claims.
              </p>
            </div>

            <div className="space-y-5">
              {points.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 p-5 rounded-2xl bg-[#f8f9fa] border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mt-1">
                      <IconComponent className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-secondary mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyRightLawyerSection;
