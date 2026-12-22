import React from "react";
import Image from "next/image";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rollover-accident-lawyer-tampa";

const causes = [
  {
    title: "Loss of Vehicle Control on Highway Curves and Exit Ramps",
    description:
      "High speeds on curved Interstate 275 and Interstate 4 ramps push a vehicle's center of gravity outward. Tall SUVs, pickup trucks and vans lose balance easily when drivers steer sharply around tight loops. When a driver overcorrects mid-turn, sideways tire friction spikes and tips the vehicle onto its roof.",
    imageFile: "tampa-highway-exit-ramp-curve-suv-rollover-hazards.webp",
  },
  {
    title: "Tire Blowouts and Sudden Tread Separation at Driving Speeds",
    description:
      "Worn rubber, low air pressure or manufacturing flaws trigger sudden tread separation on hot Tampa highways. A front or rear blowout jerks the steering wheel violently out of the driver's hands. The vehicle then swerves sideways across lanes and rolls over before the driver can regain control.",
    imageFile: "tampa-highway-tire-blowout-tread-separation-rollover.webp",
  },
  {
    title: "Side-Impact Collisions That Destabilize Passenger Vehicles",
    description:
      "T-bone crashes at busy Hillsborough County intersections generate intense sideways force against a vehicle's doors and frame. Even at moderate city speeds across Tampa, that lateral impact lifts high-profile vehicles off their tires. Once the wheels lose grip with the pavement, the vehicle flips onto its side or roof.",
    imageFile: "tampa-intersection-side-impact-suv-rollover-crashes.webp",
  },
  {
    title: "Dangerous Roadside Departures Onto Soft Shoulders and Uneven Surfaces",
    description:
      "NHTSA crash data identifies roadside tripping hazards as a top cause of single-vehicle rollover collisions. When tires drop off paved lanes onto soft dirt, deep ruts or raised curbs, friction increases suddenly. That abrupt resistance catches the wheel rims and trips the chassis into a violent sideways roll.",
    imageFile: "tampa-interstate-roadside-shoulder-rollover-hazards.webp",
  },
  {
    title: "Shifting Cargo and Improper Weight Distribution in Commercial Vehicles",
    description:
      "Unsecured freight inside semi-trucks and box trucks slides abruptly during sharp turns or emergency braking. Heavy cargo shifting toward one wall raises the trailer's center of gravity within seconds. That sudden weight imbalance pulls the entire commercial rig over onto surrounding Tampa traffic.",
    imageFile: "tampa-commercial-truck-shifting-cargo-rollover-crash.webp",
  },
];

const CommonCausesSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Common Causes of Rollover Accidents in Tampa
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Research from the National Highway Traffic Safety Administration
            (NHTSA) shows that external forces and vehicle design drive most
            rollovers. Heavy Tampa highway traffic and sudden road hazards
            create dangerous conditions for passenger cars and commercial trucks
            alike.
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
