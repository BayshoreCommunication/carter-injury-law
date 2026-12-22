import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-tampa";

const CommonCausesSection = () => {
  const causes = [
    {
      title: "Unrestrained Dogs in Tampa Parks and Public Spaces",
      imageObj: getSeoImage(
        "unrestrained-dogs-tampa-public-parks-bayshore-blvd.webp",
        FOLDER
      ),
      description: (
        <>
          Popular spots like Bayshore Boulevard and Al Lopez Park attract
          runners, families and pet owners daily. When owners ignore
          Hillsborough County leash laws, loose dogs lunge at people without
          warning. Passing bicycles or loud noises often startle off leash dogs
          and trigger violent bites. Even dogs with no history of aggression can
          attack strangers in crowded public parks.
        </>
      ),
    },
    {
      title: "Negligent Pet Supervision in Residential Neighborhoods",
      imageObj: getSeoImage(
        "negligent-pet-supervision-tampa-residential-streets.webp",
        FOLDER
      ),
      description: (
        <>
          Many attacks happen on neighborhood sidewalks when owners leave dogs
          unattended in unfenced front yards. Without a secure fence or leash,
          territorial dogs chase pedestrians, joggers and children. Some owners
          also walk large dogs without proper collars or leashes they can
          control. Dog owners bear direct legal responsibility when careless
          supervision puts neighbors in danger.
        </>
      ),
    },
    {
      title: "Inadequate Fencing and Unsecured Property Entrances",
      imageObj: getSeoImage(
        "inadequate-fencing-unsecured-yard-gate-dog-tampa-fl.webp",
        FOLDER
      ),
      description: (
        <>
          Broken wooden fences and unlatched gates let aggressive dogs escape
          onto public streets. Homeowners must inspect their yard fences
          regularly and repair weak spots before a dog escapes. Dogs also charge
          through open garage doors or unscreened porches when visitors knock.
          An accidental escape does not automatically excuse a dog owner from
          liability for bite injuries.
        </>
      ),
    },
    {
      title: "Dog Attacks During Home Deliveries and Service Visits",
      imageObj: getSeoImage(
        "dog-attack-home-delivery-service-visit-tampa-porch.webp",
        FOLDER
      ),
      description: (
        <>
          Delivery drivers, postal workers and repair technicians enter private
          property every day to do their jobs. Homeowners who schedule repairs
          or expect packages must keep territorial dogs inside a closed room.
          Loose dogs near the front porch often ambush workers who carry heavy
          boxes or tools. Dog owners face immediate{" "}
          <Link
            href="/tampa-personal-injury-lawyers-firm"
            className="text-primary font-semibold underline hover:text-secondary"
          >
            personal injury claims
          </Link>{" "}
          when unrestrained pets attack invited service workers.
        </>
      ),
    },
    {
      title: "Aggressive Dogs in Apartment Complexes and Shared Communities",
      imageObj: getSeoImage(
        "aggressive-dog-tampa-apartment-complex-courtyard-fl.webp",
        FOLDER
      ),
      description: (
        <>
          Shared hallways, elevators and courtyards in Tampa apartment buildings
          bring neighbors close to unfamiliar dogs. Long retractable leashes
          often give aggressive dogs enough slack to bite residents in narrow
          hallways. Landlords and property managers sometimes ignore complaints
          about aggressive dogs that violate lease rules. Property management
          companies may share negligence liability when they ignore a known
          dangerous dog they can remove.
        </>
      ),
    },
  ];

  return (
    <section className="w-full bg-[#faf9f6] py-12 md:py-16">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-[42px] font-extrabold text-secondary tracking-tight leading-[1.15]">
            Common Causes of Dog Bite Injuries in Tampa
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Preventable dog attacks injure residents every week in Tampa parks,
            sidewalks and apartment complexes. Most severe bites happen when
            careless owners violate local leash laws or fail to control
            aggressive dogs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {causes.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-[20px] overflow-hidden border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative w-full h-[220px] overflow-hidden bg-slate-900">
                <Image
                  src={item.imageObj.filePath}
                  alt={item.imageObj.altText}
                  title={item.imageObj.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent" />
              </div>

              <div className="p-6 flex-1">
                <h3 className="text-lg md:text-xl font-extrabold text-secondary mb-3 group-hover:text-primary transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommonCausesSection;
