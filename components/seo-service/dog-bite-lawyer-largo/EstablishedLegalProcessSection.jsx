import React from "react";
import {
  MapPin,
  FileText,
  Stethoscope,
  Camera,
  ClipboardCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MapPin,
    title: "Confirming the Exact Incident Location and Applicable Jurisdiction",
    description:
      "Exact location details determine whether an attack happened on public sidewalks, rental premises or commercial property under local ordinances. Our team maps precise property boundaries in Largo to identify municipal leash violations and responsible property managers immediately.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Retrieving Pinellas County Animal Services Investigation Records",
    description:
      "Pinellas County Animal Services operates at 12450 Ulmerton Road in Largo and investigates reported animal bites countywide. We obtain their official bite reports, owner citations, quarantine orders and prior dangerous-dog complaints to strengthen your claim.",
  },
  {
    number: "03",
    icon: Stethoscope,
    title: "Reviewing Rabies Exposure Findings From the County Health Department",
    description:
      "The Florida Department of Health in Pinellas County coordinates with Pinellas County Animal Services on potential rabies exposures. Health department quarantine logs and exposure assessments confirm whether the animal lacked current rabies immunization records.",
  },
  {
    number: "04",
    icon: Camera,
    title: "Securing Available Surveillance Footage From Nearby Properties",
    description:
      "Doorbell cameras, storefront security systems and parking lot recorders often capture the moments before and during an attack. We send immediate preservation notices to nearby Largo businesses and homeowners before automated systems overwrite critical video files.",
  },
  {
    number: "05",
    icon: ClipboardCheck,
    title: "Preparing Medical Prognosis and Future Compensation Assessments",
    description:
      "Your physicians and reconstructive specialists evaluate whether bite wounds require scar revision surgery or ongoing physical therapy. We compile these medical projections into a comprehensive demand package that accounts for every future care expense.",
  },
];

const EstablishedLegalProcessSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Established Legal Process for Handling Largo Dog Bite Cases
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Our structured investigation workflow gathers official Pinellas
            County agency records and medical proof right from the start. Each
            stage builds clear documentation that establishes liability,
            verifies rabies exposure risks and supports full financial recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.number}
                className="bg-[#faf9f6] rounded-[20px] p-6 sm:p-7 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-3xl font-extrabold text-secondary/15 select-none"
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EstablishedLegalProcessSection;
