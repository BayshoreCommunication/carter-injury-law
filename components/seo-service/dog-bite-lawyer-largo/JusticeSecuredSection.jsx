import React from "react";
import Link from "next/link";

const JusticeSecuredSection = () => {
  return (
    <section className="w-full bg-[#1E2538] py-14 md:py-20 text-white">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight">
            Justice and Accountability for Victims of Dog Bite Injuries in Largo
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto" />
          <p className="text-gray-200 text-base md:text-lg leading-relaxed font-medium">
            <Link
              href="/dog-bite-lawyer-tampa"
              className="text-white underline decoration-primary decoration-2 underline-offset-4 hover:text-red-300 font-semibold"
            >
              Strong dog bite claims
            </Link>{" "}
            depend on thorough medical records, verified county investigation
            files and disciplined legal preparation. Carter Injury Law builds
            every case around concrete proof so insurers give your physical and
            financial losses fair weight.
          </p>
        </div>
      </div>
    </section>
  );
};

export default JusticeSecuredSection;
