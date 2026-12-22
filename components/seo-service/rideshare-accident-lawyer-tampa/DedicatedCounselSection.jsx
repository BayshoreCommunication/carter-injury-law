import React from "react";
import Image from "next/image";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rideshare-accident-lawyer-tampa";

const DedicatedCounselSection = () => {
  const teamImg = getSeoImage(
    "carter-injury-law-rideshare-legal-team-tampa-florida.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-secondary tracking-tight leading-tight">
              Dedicated Legal Counsel for Tampa Residents Facing Rideshare
              Accident Claims
            </h2>
            <div className="w-24 h-[3px] bg-primary" />
            <p className="text-gray-600 text-base leading-relaxed font-medium">
              Carter Injury Law focuses its practice on helping injured
              Floridians recover fair financial compensation. Across its
              personal injury practice, the firm has helped more than 10,000
              clients navigate complex insurance disputes. Founding attorney
              David Carter holds Florida Bar Number 120889 and earned admission
              to the Florida Bar in 2016. He graduated cum laude from Florida
              State University College of Law with a Business Law Certificate.
              His background also includes a Pro Bono Service Award and National
              Trial Lawyers recognition. Clients who hire a trusted rideshare
              accident lawyer Tampa residents rely on gain direct access to
              David Carter. He handles complicated app-based coverage disputes
              and multi carrier negotiations while keeping you informed at every
              stage.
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
