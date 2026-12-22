import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-tampa";

const FinalCTASection = () => {
  const ctaImg = getSeoImage(
    "carter-injury-law-dog-bite-legal-team-tampa-florida.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-[#1E2538] text-white py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-7 space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-tight">
              Secure Committed Legal Advocacy, Contact Carter Injury Law for a
              Confidential Consultation
            </h2>
            <div className="w-24 h-[3px] bg-primary" />
            <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-medium">
              Put dedicated legal representation on your side and protect your
              right to pursue financial compensation.{" "}
              <Link
                href="/contact"
                className="text-white font-bold underline decoration-primary decoration-2 underline-offset-4 hover:text-gray-200"
              >
                Call or message Carter Injury Law
              </Link>{" "}
              to discuss your dog bite claim directly with an experienced
              attorney.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5 relative">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-white/10 h-[380px] sm:h-[440px]">
              <Image
                src={ctaImg.filePath}
                alt={ctaImg.altText}
                title={ctaImg.title}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
