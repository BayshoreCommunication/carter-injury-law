"use client";

import React from "react";
import Image from "next/image";
import { getSeoImage } from "@/lib/seo-service-images";
import FreeEvaluationCard from "./FreeEvaluationCard";

const FOLDER = "rideshare-accident-lawyer-tampa";

const HeroHeader = () => {
  const bgImg = getSeoImage(
    "tampa-rideshare-accident-lawyer-downtown-skyline-fl.webp",
    FOLDER
  );
  const lawyerImg = getSeoImage(
    "david-carter-tampa-florida-rideshare-crash-attorney.webp",
    FOLDER
  );

  return (
    <section className="relative w-full overflow-hidden bg-[#1E2538]">
      <div className="relative w-full">
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <Image
            src={bgImg.filePath}
            alt={bgImg.altText}
            title={bgImg.title}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-stretch min-h-[520px] lg:min-h-[600px]">
            <div className="col-span-12 lg:col-span-6 flex flex-col justify-center pt-4 pb-10 lg:pt-16 lg:pb-28 pr-0 lg:pr-14 order-2 lg:order-1">
              <div className="space-y-6 max-w-xl lg:max-w-[380px] xl:max-w-[445px]">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[46px] font-extrabold text-white lg:text-secondary leading-[1.12] tracking-tight break-words">
                  Tampa Rideshare Accident Lawyer,{" "}
                  <span className="text-red-400 lg:text-primary">
                    Legal Representation for Uber and Lyft Crash Victims
                  </span>
                </h1>

                <p className="text-gray-200 lg:text-gray-700 text-base sm:text-[17px] leading-relaxed font-medium">
                  One tap summoned your ride, yet one reckless second turned a
                  routine Tampa trip into a legal nightmare. Now Uber, Lyft and
                  multiple insurance companies point fingers while your medical
                  bills grow quickly. Rideshare collisions trigger complex
                  coverage disputes that standard car accident claims never
                  face. Your driver&apos;s app status, trip acceptance and
                  passenger occupancy control which commercial policy pays for
                  your recovery. Our skilled rideshare accident lawyer Tampa
                  crash victims trust secures hidden trip data and forces
                  negligent companies to pay. Carter Injury Law fights
                  aggressively for injured passengers, motorists and pedestrians
                  across Tampa Bay.
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 relative flex items-end justify-center h-[280px] sm:h-[340px] lg:h-auto overflow-hidden lg:overflow-visible order-1 lg:order-2">
              <div className="relative w-full h-[95%] max-w-[480px] lg:max-w-none mx-auto flex items-end justify-center z-10 select-none pointer-events-none">
                <div className="relative w-full h-full z-10">
                  <Image
                    src={lawyerImg.filePath}
                    alt={lawyerImg.altText}
                    title={lawyerImg.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 45vw"
                    className="object-contain object-bottom"
                  />
                </div>
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-secondary/95 via-secondary/40 to-transparent z-20 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full z-30 mt-6 lg:-mt-16 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1520px] mx-auto w-full">
          <FreeEvaluationCard />
        </div>
      </div>

      <div className="w-full bg-secondary pb-12 pt-10 lg:pt-24 lg:-mt-20 px-4 sm:px-6 md:px-8 z-20 relative" />
    </section>
  );
};

export default HeroHeader;
