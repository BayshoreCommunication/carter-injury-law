import Image from "next/image";
import HeaderForm from "../shared/HeaderForm";
import SectionLayout from "../shared/SectionLayout";

const HeroSection = () => {
  return (
    <div>
      <div className="relative w-full">
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <Image
            src="/assets/homepage/header-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            quality={75}
            className="object-cover object-center"
          />
        </div>

        <div className="relative z-10 container pt-4 md:pb-0 md:pt-6 lg:pt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 items-end justify-between gap-x-20">
            <div className="flex items-end justify-center">
              <Image
                src="/assets/homepage/carter.webp"
                alt="David Carter, Tampa Personal Injury Attorney at Carter Injury Law"
                width={640}
                height={508}
                priority
                fetchPriority="high"
                quality={75}
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 600px"
                className="w-full max-w-[600px] h-auto"
              />
            </div>

            <div className="md:relative top-0 md:top-[90px] hidden lg:block">
              <HeaderForm />
            </div>
          </div>
        </div>
      </div>
      <SectionLayout>
        <div className="lg:hidden block relative z-30">
          <HeaderForm />
        </div>
      </SectionLayout>
    </div>
  );
};

export default HeroSection;
