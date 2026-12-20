import React from "react";
import SectionLayout from "./SectionLayout";
import Image from "next/image";

const ACHIEVEMENT_BADGES = [
  {
    src: "/assets/shared/achievement-1.webp",
    alt: "Carter Injury Law Legal Recognition Badge 1",
    width: 167,
    height: 131,
  },
  {
    src: "/assets/shared/achievement-2.webp",
    alt: "Carter Injury Law Legal Recognition Badge 2",
    width: 158,
    height: 131,
  },
  {
    src: "/assets/shared/achievement-3.webp",
    alt: "Carter Injury Law Legal Recognition Badge 3",
    width: 128,
    height: 131,
  },
  {
    src: "/assets/shared/achievement-4.webp",
    alt: "Carter Injury Law Legal Recognition Badge 4",
    width: 176,
    height: 131,
  },
  {
    src: "/assets/shared/achievement-5.webp",
    alt: "Carter Injury Law Legal Recognition Badge 5",
    width: 130,
    height: 131,
  },
  {
    src: "/assets/shared/achievement-6.webp",
    alt: "Carter Injury Law Legal Recognition Badge 6",
    width: 130,
    height: 131,
  },
  {
    src: "/assets/shared/achievement-7.webp",
    alt: "Carter Injury Law Legal Recognition Badge 7",
    width: 130,
    height: 131,
  },
];

const AchievementSection = () => {
  return (
    <div>
      <SectionLayout bg="bg-[#1E2538]">
        <div className="flex flex-wrap md:grid md:grid-cols-3 lg:grid-cols-7 gap-6 justify-evenly md:justify-between items-center">
          {ACHIEVEMENT_BADGES.map((badge) => (
            <div
              key={badge.src}
              className="flex items-center justify-center w-20 sm:w-24 md:w-auto"
            >
              <Image
                src={badge.src}
                alt={badge.alt}
                width={badge.width}
                height={badge.height}
                sizes="(max-width: 768px) 80px, 160px"
                className="mx-auto max-h-[72px] md:max-h-[131px] w-auto h-auto object-contain md:hover:scale-110 duration-300"
              />
            </div>
          ))}
        </div>
      </SectionLayout>
    </div>
  );
};

export default AchievementSection;
