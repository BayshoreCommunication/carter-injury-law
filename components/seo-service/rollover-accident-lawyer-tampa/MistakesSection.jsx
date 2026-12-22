import React from "react";
import { Trash2, VideoOff, CameraOff, FileX2, Stethoscope } from "lucide-react";

const mistakes = [
  {
    icon: Trash2,
    title:
      "Allowing the Damaged Vehicle to Be Scrapped Before a Technical Inspection",
    description:
      "Tow yards and insurance companies routinely crush totaled vehicles within weeks of a serious collision. If a salvage yard scraps the wreckage, you lose vital proof of roof collapse, axle failure or seatbelt defects. If you keep the vehicle intact, independent engineers can document every mechanical clue.",
  },
  {
    icon: VideoOff,
    title: "Losing Original Dashcam Footage and Electronic Crash Evidence",
    description:
      "Dashcams and nearby storefront security cameras overwrite digital video files within days or hours. If you secure original video files right away, you preserve unbiased proof of how another driver triggered the crash. Once digital footage disappears, proving another motorist's sudden lane change becomes much harder.",
  },
  {
    icon: CameraOff,
    title:
      "Overlooking Photographs of Roof Damage and Passenger Compartment Intrusion",
    description:
      "Clear photos of bent roof rails, shattered glass and deployed airbags show the true violence of the crash. Without early pictures of the cabin interior, an insurance company may downplay the impact forces. Thorough scene and vehicle photography creates strong visual proof for adjusters and juries.",
  },
  {
    icon: FileX2,
    title:
      "Accepting an Insurance Company's Initial Accident Explanation Without Review",
    description:
      "Adjusters often push quick recorded statements and low early offers before you know your full medical prognosis. If you sign an early release, you permanently give up your right to seek money for future surgeries. Always let an attorney review any insurance company offer before you sign legal documents.",
  },
  {
    icon: Stethoscope,
    title: "Delaying Medical Evaluation for Head, Neck and Spinal Injuries",
    description:
      "Adrenaline hides internal bleeding, concussions and herniated discs during the first hours after a rollover. Prompt emergency care protects your health and creates clear medical records linking trauma to the crash. If you wait weeks to see a doctor, the insurance company gains an excuse to dispute your injuries.",
  },
];

const MistakesSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Mistakes That Can Weaken Your Tampa Rollover Accident Claim
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Early missteps after a serious crash can destroy physical evidence
            and limit your financial recovery. If you avoid these five common
            mistakes, you protect the strength of your legal claim from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mistakes.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#faf9f6] rounded-[20px] p-6 sm:p-7 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4 shrink-0">
                  <IconComp className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MistakesSection;
