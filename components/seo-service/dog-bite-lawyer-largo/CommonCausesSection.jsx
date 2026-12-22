import React from "react";
import Image from "next/image";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-largo";

const causes = [
  {
    title: "Bites During Professional Grooming and Pet Boarding Appointments",
    description:
      "Busy grooming salons and boarding kennels in Largo place unfamiliar dogs inside confined, noisy, high stress environments. Staff members who skip temperament screenings or mix incompatible animals put workers and visiting clients in danger. Fearful or overstimulated dogs frequently snap when handlers rush restraint procedures or ignore early stress warning signs.",
    imageFile: "largo-pet-grooming-boarding-dog-bite-safety-hazards.webp",
  },
  {
    title: "Injuries Caused by Improper Handling During Dog-Walking Services",
    description:
      "Commercial dog walkers often manage multiple energetic pets simultaneously along crowded sidewalks and neighborhood paths in Largo. Tangled retractable leashes, weak collars and distracted handlers allow powerful dogs to lunge at passing pedestrians unexpectedly. When a walker loses physical control, bystanders suffer severe bites, knocked-down falls and painful orthopedic trauma.",
    imageFile: "largo-commercial-dog-walking-leash-bite-injury-risk.webp",
  },
  {
    title: "Attacks While Breaking Up Confrontations Between Animals",
    description:
      "Aggressive off-leash dogs regularly spark sudden fights at neighborhood parks, apartment courtyards and residential sidewalks across Largo. Pet owners who step between snapping animals often suffer severe hand lacerations, crushed fingers and tendon injuries. Negligent owners who ignore local leash rules create dangerous situations that injure neighbors protecting their own pets.",
    imageFile: "largo-off-leash-park-dog-fight-bite-injury-incident.webp",
  },
  {
    title: "Dog Bites at Outdoor Dining Areas and Pet-Friendly Businesses",
    description:
      "Many restaurants, cafes and retail shops across Largo welcome leashed pets onto outdoor patios and walkways. Tight table spacing, dropped food and constant foot traffic startle anxious animals and trigger defensive biting behavior. Owners who fail to restrain reactive dogs in crowded commercial spaces expose patrons and staff to injury.",
    imageFile: "largo-outdoor-patio-dining-dog-bite-premises-hazard.webp",
  },
  {
    title: "Attacks Involving Dogs Escaping From Parked Vehicles",
    description:
      "Drivers frequently leave dogs inside parked cars with partially lowered windows at Largo shopping centers and trailheads. Protective animals often lunge through open glass or bolt through unlocked doors when shoppers walk past vehicles. These unexpected ambushes catch pedestrians completely off guard and cause deep facial, arm or lower-leg bite wounds.",
    imageFile: "largo-parked-vehicle-window-dog-bite-ambush-hazards.webp",
  },
];

const CommonCausesSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Common Causes of Dog Bite Injuries in Largo
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Dog attacks across Largo frequently happen when pet owners or
            commercial handlers ignore basic animal safety protocols. When you
            know how these preventable incidents develop, you can identify every
            party responsible for your trauma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {causes.map((item) => {
            const img = getSeoImage(item.imageFile, FOLDER);
            return (
              <article
                key={item.title}
                className="bg-white rounded-[20px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] bg-slate-900 overflow-hidden">
                  <Image
                    src={img.filePath}
                    alt={img.altText}
                    title={img.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-extrabold text-secondary leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CommonCausesSection;
