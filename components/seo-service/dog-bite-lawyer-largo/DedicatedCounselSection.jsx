import React from "react";
import Image from "next/image";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-largo";

const DedicatedCounselSection = () => {
  const teamImg = getSeoImage(
    "carter-injury-law-dog-bite-legal-team-largo-florida.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-secondary tracking-tight leading-tight">
              Dedicated Legal Counsel for Largo Residents Facing Dog Bite Injury
              Claims
            </h2>
            <div className="w-24 h-[3px] bg-primary" />
            <p className="text-gray-600 text-base leading-relaxed font-medium">
              Carter Injury Law brings over a decade of focused personal injury
              experience to families across Pinellas County. Attorney David
              Carter earned his law degree from Florida State University College
              of Law and joined The Florida Bar. He holds Bar Number 120889 in
              good standing since January 20, 2016 and personally oversees every
              client&apos;s case. From our Largo satellite office on West Bay
              Drive, our dog bite lawyer Largo evaluates every liability angle.
              We examine multiple insurance sources and project long-term
              medical costs so injured residents never settle for incomplete
              compensation.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 h-[340px] sm:h-[400px] lg:h-[440px]">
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
