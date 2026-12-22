import React from "react";
import Image from "next/image";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rideshare-accident-lawyer-tampa";

const causes = [
  {
    title: "Last-Minute Passenger Pickup Maneuvers Near Commercial Properties",
    description:
      "Rideshare drivers often swerve across multiple lanes to reach riders outside busy retail centers and restaurants. Sudden lane changes along crowded Tampa commercial corridors leave nearby motorists little time to brake. These abrupt turns frequently trigger side impact collisions and chain reaction crashes during peak business hours.",
    imageFile: "tampa-commercial-corridor-rideshare-pickup-maneuver.webp",
  },
  {
    title: "Navigation-Related Distractions at Complex Tampa Intersections",
    description:
      "Drivers constantly monitor smartphone screens for new ride pings, route updates and passenger messages. A brief glance at an app screen causes rear-end collisions at busy Tampa intersections. Complex junctions like Malfunction Junction require full visual focus that app notifications dangerously interrupt.",
    imageFile: "tampa-rideshare-driver-app-navigation-distraction-fl.webp",
  },
  {
    title: "Unsafe Passenger Loading Along Restricted Curbside Areas",
    description:
      "Many drivers stop in active traffic lanes, bike lanes or no-standing zones to load passengers. Double-parked rideshare vehicles block clear sightlines and force oncoming traffic into sudden, hazardous swerves. Passengers exiting into live traffic lanes also face severe risks from passing cars and cyclists.",
    imageFile: "tampa-curbside-rideshare-loading-bike-lane-hazards.webp",
  },
  {
    title: "Fatigue From Consecutive Driving Shifts Across Multiple Platforms",
    description:
      "Drivers frequently switch between Uber and Lyft apps to maximize earnings during peak hours and weekend events. Extended driving shifts slow reaction times and impair judgment on high-speed corridors like Interstate 275 and Interstate 4. Drowsy drivers often drift across lane markers or miss slowing traffic ahead during late-night shifts.",
    imageFile: "tampa-late-night-interstate-rideshare-driver-fatigue.webp",
  },
  {
    title: "Sudden Braking Near Hotels, Airports and Entertainment Venues",
    description:
      "Heavy congestion around Tampa International Airport, Channelside and Ybor City triggers abrupt stops. Distracted drivers spotting a passenger at the curb often slam their brakes without checking mirrors. Rear motorists cannot stop in time when a rideshare vehicle halts unexpectedly in moving traffic.",
    imageFile: "tampa-venue-rideshare-sudden-braking-traffic-hazards.webp",
  },
  {
    title: "Failure to Yield While Reentering Traffic After Passenger Drop-Offs",
    description:
      "Drivers eager to accept their next fare frequently pull back into moving traffic without signaling. A failure to yield right of way causes sideswipe collisions with passing cars, cyclists and motorcyclists. Rushed departures from hotel driveways and curb cutouts endanger everyone sharing adjacent travel lanes.",
    imageFile: "tampa-rideshare-failure-to-yield-reentering-traffic.webp",
  },
];

const CommonCausesSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Common Causes of Rideshare Accidents in Tampa
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            High tourism volume, busy nightlife districts and congested highways
            create constant rideshare traffic across Tampa. Drivers rushing
            between ride requests frequently make dangerous split-second errors
            on local roads.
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
