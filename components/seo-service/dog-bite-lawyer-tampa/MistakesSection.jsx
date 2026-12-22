import React from "react";
import {
  Stethoscope,
  FileWarning,
  Shirt,
  FileSignature,
  Camera,
} from "lucide-react";

const mistakes = [
  {
    icon: Stethoscope,
    title: "Delaying Emergency Care or Ignoring Medical Instructions",
    description:
      "Seeking immediate medical care protects your health first and creates vital medical records. Bacteria in a dog's mouth cause serious infections when patients delay treatment or skip follow-up visits. Prompt emergency cleaning and doctor-directed wound care reduce scarring and help prevent deep tissue infections. Missed doctor appointments or unfinished antibiotics let insurers argue that your own actions worsened the injury. Consistent medical care protects your health and links every medical bill directly to the attack.",
  },
  {
    icon: FileWarning,
    title: "Failing to Report the Attack to Local Animal Control",
    description:
      "Official reports with the Hillsborough County Pet Resource Center create a vital public record. Animal control officers verify the owner's identity and check the dog's rabies vaccination records. Investigators also document prior bite complaints that show a history of dangerous behavior. Without that official report, a negligent dog owner might later deny the attack ever happened.",
  },
  {
    icon: Shirt,
    title: "Discarding Clothing and Other Physical Evidence",
    description:
      "Torn, bloodstained clothing shows the true force and severity of a serious dog bite. Washing or throwing away damaged clothes destroys physical evidence that disproves claims of a minor bite. Store damaged clothes unwashed inside a clean paper bag instead of throwing them away. Take clear photos of your injuries throughout recovery to preserve strong visual evidence.",
  },
  {
    icon: FileSignature,
    title: "Accepting an Early Insurance Payment Without Reviewing Future Costs",
    description:
      "Insurance adjusters often offer quick checks before doctors assess the full extent of your injuries. Early settlement offers rarely cover reconstructive surgery, trauma counseling, or weeks of missed paychecks. Signing a release form closes your claim permanently even if nerve damage appears months later. Always have an attorney review any settlement offer before you sign a final release.",
  },
  {
    icon: Camera,
    title: "Failing to Identify Witnesses and Document the Attack Location",
    description:
      "Bystanders and neighbors provide neutral witness statements confirming how the dog escaped and attacked. Photos of broken fences or missing warning signs document property hazards before owners repair them. Nearby doorbell cameras or store security systems often capture the entire dog attack on video. Collect witness phone numbers and scene photos immediately only if you can do so safely. Otherwise, ask a bystander or family member to take photos after you get medical care.",
  },
];

const MistakesSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Mistakes That Can Weaken Your Tampa Dog Bite Injury Claim
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Simple mistakes right after a dog attack give insurance companies
            arguments against your claim. Smart steps protect your medical
            evidence and legal rights from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mistakes.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#faf9f6] p-6 sm:p-7 rounded-[20px] border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-secondary mb-2 leading-snug">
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
