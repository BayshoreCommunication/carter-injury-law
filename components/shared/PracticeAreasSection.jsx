import React from "react";
import SectionLayout from "./SectionLayout";
import ScrollMotionEffect from "../motion/ScrollMotionEffect";
import Link from "next/link";
import { allServiceData } from "@/config/serviceData";

const PracticeAreasSection = () => {
  const columns = [
    allServiceData?.slice(0, 8) || [],
    allServiceData?.slice(8, 16) || [],
    allServiceData?.slice(17, 25) || [],
  ];

  return (
    <div>
      <SectionLayout>
        <div className="w-full lg:max-w-[60%] mx-auto">
          <h2 className="text-stone-950 !font-semibold text-3xl md:text-5xl mb-5 lg:mb-10 text-center uppercase">
            PRACTICE AREAS
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8 h-full text-center">
          {columns.map((items, colIndex) => (
            <ScrollMotionEffect key={colIndex} effect="fade-up" duration="2000">
              <div className="p-8 rounded-2xl border border-slate-200 flex flex-col gap-4 h-full">
                {items.map((el) => (
                  <React.Fragment key={el?.slug}>
                    <Link
                      href={`/areas-of-practice/${el?.slug}`}
                      className="text-lg font-medium text-[#CE2523] hover:text-black duration-300"
                    >
                      {el?.title}
                    </Link>
                    <hr className="h-[1px] my-0 bg-slate-200 border-0 w-full" />
                  </React.Fragment>
                ))}
              </div>
            </ScrollMotionEffect>
          ))}
        </div>
      </SectionLayout>
    </div>
  );
};

export default PracticeAreasSection;
