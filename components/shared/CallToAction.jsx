import SectionLayout from "./SectionLayout";
import { IoCall } from "react-icons/io5";
import ScrollMotionEffect from "../motion/ScrollMotionEffect";

const CallToAction = ({
  phoneDisplay = "(813) 922-0228",
  phoneHref = "tel:+18139220228",
}) => {
  return (
    <section
      className="w-full"
      style={{
        backgroundImage: "url('/assets/shared/cta-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        height: "auto",
      }}
    >
      <SectionLayout bg="">
        <div className="flex flex-col items-center justify-center lg:flex-row md:justify-between gap-4">
          <ScrollMotionEffect effect="fade-right" duration="2000">
            <h2 className="text-white font-semibold text-3xl md:text-4xl text-center lg:text-start uppercase">
              FREE CONFIDENTIAL CASE EVALUATION
            </h2>
          </ScrollMotionEffect>

          <div className="w-fit">
            <ScrollMotionEffect effect="fade-left" duration="2000">
              <a
                href={phoneHref}
                className="flex items-center gap-3 px-3 lg:px-8 py-2 lg:py-4 rounded-xl lg:rounded-[20px] border-2 md:border-3 lg:border-4 border-[#000000] bg-white text-black text-xl lg:text-xl xl:text-2xl hover:scale-105 transition duration-500"
              >
                <IoCall color="#CE2523" size="30" aria-hidden="true" />
                <span className="font-semibold">{phoneDisplay}</span>
              </a>
            </ScrollMotionEffect>
          </div>
        </div>
      </SectionLayout>
    </section>
  );
};

export default CallToAction;
