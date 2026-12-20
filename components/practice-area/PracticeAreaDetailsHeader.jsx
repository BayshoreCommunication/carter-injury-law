import Image from "next/image";
import React from "react";

const PracticeAreaDetailsHeader = ({ title }) => {
  return (
    <div>
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[750px]">
        <Image
          src="/assets/shared/practice-area-bg.webp"
          alt={`${title || "Practice Area"} background`}
          fill
          priority
          sizes="100vw"
          className="z-0 object-bottom object-cover"
        />

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[150px]">
          <p className="text-white font-semibold text-3xl md:text-5xl lg:text-[80px] text-center uppercase drop-shadow-[1px_0_10px_#000000]">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PracticeAreaDetailsHeader;
