import React from "react";
import Image from "next/image";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rollover-accident-lawyer-tampa";

const DedicatedCounselSection = () => {
  const teamImg = getSeoImage(
    "carter-injury-law-rollover-accident-legal-team-tampa.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-secondary tracking-tight leading-tight">
              Dedicated Legal Counsel for Tampa Residents Facing Rollover
              Accident Claims
            </h2>
            <div className="w-24 h-[3px] bg-primary" />
            <p className="text-gray-600 text-base leading-relaxed font-medium">
              Carter Injury Law focuses exclusively on helping injured
              Floridians recover after serious motor vehicle collisions. Firm
              founder David Carter brings more than 10 years of personal injury
              experience to complex crash claims. He earned his Juris Doctor
              from Florida State University College of Law. The Florida Bar
              admitted David Carter on January 20, 2016, under Bar Number
              120889, where he holds good standing. When you hire a rollover
              accident lawyer Tampa families trust, you gain an advocate for
              complex defect claims. Our legal team handles aggressive insurance
              companies so you can focus on physical healing.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 aspect-[16/9]">
              <Image
                src={teamImg.filePath}
                alt={teamImg.altText}
                title={teamImg.title}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DedicatedCounselSection;
