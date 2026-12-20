import React from "react";
import { IoCall } from "react-icons/io5";

const PracticeAreaInlineCTA = () => {
  return (
    <div
      className="w-full rounded-xl overflow-hidden shadow-md px-5 py-6 md:px-7 md:py-7"
      style={{
        backgroundImage: "url('/assets/shared/cta-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white font-semibold text-lg sm:text-xl xl:text-2xl leading-snug text-center sm:text-left uppercase">
          FREE CONFIDENTIAL CASE EVALUATION
        </p>

        <a
          href="tel:+18139220228"
          className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2.5 px-4 py-2.5 md:px-5 md:py-3 rounded-xl border-2 border-black bg-white text-black font-semibold text-base sm:text-lg xl:text-xl hover:scale-105 transition duration-300"
        >
          <IoCall color="#ED1B24" size={22} className="shrink-0" />
          <span>(813) 922-0228</span>
        </a>
      </div>
    </div>
  );
};

export default PracticeAreaInlineCTA;
