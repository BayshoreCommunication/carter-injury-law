import React from "react";

const CaseResultsSection = () => {
  return (
    <section className="w-full bg-[#1E2538] py-14 md:py-20 text-white">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight">
            Case Results and Client Experiences From Serious Vehicle Accident
            Claims
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto" />
          <p className="text-gray-200 text-base md:text-lg leading-relaxed font-medium">
            Carter Injury Law has secured substantial settlements and full
            policy-limit recoveries for injured Florida motorists across complex
            auto claims. While those documented outcomes reflect general motor
            vehicle cases rather than rollovers, they show our commitment to
            clients.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CaseResultsSection;
