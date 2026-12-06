export const canonicalUrl =
  "https://www.carterinjurylaw.com/areas-of-practice/bus-accidents";

export const pageMetadata = {
  title: "Bus Accident Claims | Carter Injury Law",
  description:
    "Carter Injury Law handles bus accident claims involving public transit, school buses, charter services, government liability and serious injuries in Tampa.",
};

export interface ImageMeta {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly title: string;
  readonly description: string;
}

export const busAccidentImages = {
  hero: {
    src: "/assets/areas-of-practice/bus-accidents/bus-accident-claims-tampa-transit-school-bus.webp",
    width: 860,
    height: 480,
    alt: "Police officer and firefighter documenting a collision scene beside a yellow school bus and a damaged city transit bus",
    title: "Bus Accident Claims in Tampa | Carter Injury Law",
    description:
      "Emergency responders investigating a crash involving a public transit bus and school bus, illustrating Florida bus accident claims handled by Carter Injury Law.",
  },
  boarding: {
    src: "/assets/areas-of-practice/bus-accidents/tampa-bus-passenger-boarding-exit-safety-camera.webp",
    width: 860,
    height: 479,
    alt: "Passengers stepping off a Florida transit bus onto a palm-lined sidewalk beneath a mounted bus stop surveillance camera",
    title: "Passenger Boarding Safety and Transit Surveillance Evidence in Tampa",
    description:
      "Passengers exiting a city transit bus at a Florida bus stop with an overhead security camera, highlighting boarding safety duties and video evidence preservation.",
  },
  investigation: {
    src: "/assets/areas-of-practice/bus-accidents/florida-bus-brake-inspection-maintenance-evidence.webp",
    width: 860,
    height: 480,
    alt: "Technician inspecting a commercial bus brake rotor and wheel hub assembly inside a maintenance bay",
    title: "Commercial Bus Brake Inspection and Fleet Maintenance Evidence",
    description:
      "Mechanic examining a commercial coach brake system, illustrating how Carter Injury Law compares fleet maintenance logs against physical mechanical evidence.",
  },
  whyChoose: {
    src: "/assets/areas-of-practice/bus-accidents/david-carter-tampa-bus-accident-consultation.webp",
    width: 800,
    height: 800,
    alt: "Attorney David Carter reviewing a personal injury case file during a consultation at Carter Injury Law",
    title: "Why Choose Carter Injury Law for Your Tampa Bus Accident Claim",
    description:
      "Attorney David Carter of Carter Injury Law providing direct attorney representation for injured bus passengers and motorists across Tampa and Largo.",
  },
} as const satisfies Record<string, ImageMeta>;

export interface InlineLink {
  readonly text: string;
  readonly href: string;
}

export interface SectionItem {
  readonly heading: string;
  readonly body: string;
  readonly links?: readonly InlineLink[];
}

export const legalServicesItems: readonly SectionItem[] = [
  {
    heading: "Disputed Accounts Between Passengers, Drivers and Transit Operators",
    body: "A crowded bus accident rarely produces one consistent version of events. Riders seated in different rows see only fragments of the impact while drivers, transit supervisors and outside motorists often shift blame onto one another. An experienced lawyer interviews independent witnesses and examines physical crash evidence before distorted narratives take hold.",
  },
  {
    heading: "Access to Records Held by Transportation Authorities",
    body: "Public transit agencies and commercial carriers control vital proof including interior camera footage, GPS speed logs, dispatch records and inspection files. Much of that digital data gets erased or overwritten automatically within days unless a formal preservation notice arrives on time. Legal representation ensures these internal records are secured before they disappear.",
  },
  {
    heading: "Financial Exposure From Multiple Negligent Parties",
    body: "Serious bus wrecks often injure dozens of riders, pedestrians and nearby drivers at the same time. When several claimants compete for a single commercial policy or a capped government fund, strategic claim management matters. Your attorney pinpoints every liable business, contractor or agency to protect your share of available compensation.",
  },
];

export const accidentTypesItems: readonly SectionItem[] = [
  {
    heading: "HART Public Transportation and Route-Related Collisions",
    body: "Hillsborough Area Regional Transit buses travel busy corridors across downtown Tampa, Ybor City, Westshore and surrounding neighborhoods every day. Abrupt stops, unsafe lane changes and crosswalk strikes near transit shelters frequently injure riders and pedestrians. Because HART operates as a public entity, claims against the authority require strict adherence to state presuit notice laws.",
  },
  {
    heading: "Private Charter Buses Used for Group Transportation",
    body: "Businesses, athletic teams, wedding guests and community groups regularly book private motorcoaches for regional and out of state travel. Charter operators function as commercial carriers subject to federal and state safety oversight. When a charter company neglects driver rest limits or vehicle maintenance, injured passengers can seek damages directly from the carrier and its commercial insurer.",
  },
  {
    heading: "School Bus Crashes Near Campuses and Residential Streets",
    body: "Collisions involving Hillsborough County school buses or private school shuttles raise sensitive legal questions for families. Fault may lie with a public school district, an outside transportation contractor or a reckless motorist who drove past extended stop arms. We guide parents through statutory notice rules and child safety standards to protect young passengers.",
  },
  {
    heading: "Tour Bus Accidents Along Tampa Bay's Visitor Corridors",
    body: "Sightseeing coaches and resort shuttles run steady routes linking Tampa International Airport, the Channel District, Busch Gardens and nearby Gulf beaches. Drivers unfamiliar with local traffic flow or tight urban turns sometimes misjudge clearances or brake too late. We represent both area residents and vacationers hurt in regional tour bus wrecks.",
  },
];

export const commonCausesItems: readonly SectionItem[] = [
  {
    heading: "Driver Scheduling Practices That Contribute to Fatigue",
    body: "Demanding route schedules, split shifts and consecutive charter assignments leave many commercial operators dangerously exhausted. Drowsiness slows reaction times and clouds judgment in heavy Tampa traffic. Auditing hours of service records and dispatch logs often exposes scheduling pressures behind an avoidable collision.",
  },
  {
    heading: "Passenger Entry and Exit Procedures That Create Hazards",
    body: "Numerous transit injuries occur while riders step aboard or exit at a stop. Accelerating before passengers reach a seat, shutting doors too soon or halting far from the curb can throw people onto concrete or metal steps. Operators owe passengers heightened care throughout every boarding and unloading sequence.",
  },
  {
    heading: "Defective Braking Systems and Fleet Maintenance Failures",
    body: "Heavy buses place constant stress on air brakes, tires, steering assemblies and suspension parts. When fleet managers skip scheduled inspections or rely on worn components, brake failure or tire blowouts can strike without warning. Service records and post crash mechanical evaluations reveal whether neglected upkeep triggered the wreck.",
  },
  {
    heading: "Driver Distraction Around Intersections and Pedestrian Crossings",
    body: "Bus drivers monitor fare boxes, dispatch radios, route screens and side mirrors while maneuvering through crowded intersections. Taking eyes off a crosswalk or traffic light for even two seconds can cause a severe rear end collision or pedestrian impact. Phone records and cab cameras help prove when inattention played a decisive role.",
  },
  {
    heading: "Roadway Defects and Poorly Managed Construction Zones",
    body: "Active highway projects and utility repairs across Hillsborough County frequently create abrupt lane shifts, rough pavement and narrow shoulders. Large buses need extra stopping distance and wide turning clearance, making poorly marked work zones especially hazardous. Highway contractors or road agencies may share fault when unsafe construction layouts contribute to a crash.",
  },
  {
    heading: "Inadequate Operator Training and Safety Oversight",
    body: "Safely driving a multi ton passenger vehicle demands commercial licensing, defensive driving instruction and emergency maneuver training. Carriers that assign underprepared operators to congested routes or ignore past safety infractions put riders in danger. Personnel files and training records often show whether an employer failed to enforce basic safety standards.",
  },
];

export const commonInjuriesItems: readonly SectionItem[] = [
  {
    heading: "Head Trauma From Sudden Impact Inside the Bus",
    body: "Without seat belts or airbags, sudden braking or side impacts routinely fling passengers against metal grab bars, seat frames or glass windows. Concussions, skull fractures and traumatic brain injuries can impair memory, balance and concentration long after emergency discharge.",
  },
  {
    heading: "Neck and Spinal Injuries Caused by Violent Movement",
    body: "The forceful impact of a heavy bus collision frequently strains cervical and lumbar discs, supporting ligaments and nerve pathways. Herniated discs, aggravated spinal stenosis and spinal cord trauma can restrict movement and require injections, rehabilitation or surgery.",
  },
  {
    heading: "Fractures From Falls and Unrestrained Passenger Movement",
    body: "Riders standing in the aisle or walking toward an exit often suffer broken wrists, arms, ribs, hips or ankles during a sudden swerve or rollover. Severe fractures frequently demand surgical hardware and months of physical therapy before daily routines resume.",
  },
  {
    heading: "Internal Bleeding and Damage to Vital Organs",
    body: "High force blows against rigid seat backs or handrails can bruise or rupture the spleen, liver, kidneys or lungs without leaving visible surface cuts. Immediate diagnostic scans are critical because internal bleeding can turn life threatening within hours.",
  },
  {
    heading: "Facial Lacerations and Crush-Related Injuries",
    body: "Broken window glass, buckled metal panels and collapsing seats can inflict deep facial cuts, dental damage and torn soft tissue. In severe collisions or rollovers, pinned limbs may endure crush trauma resulting in nerve loss or permanent scarring.",
  },
  {
    heading: "Psychological Effects Following Severe Transportation Crashes",
    body: "Passengers who survive a frightening bus crash often experience lifelong emotional distress alongside their physical recovery. Persistent anxiety, nightmares, panic attacks and fear of public transit are real consequences that merit professional counseling and financial recovery.",
  },
];

export const whatToDoItems: readonly SectionItem[] = [
  {
    heading: "Seek an Immediate Medical Assessment",
    body: "Shock and adrenaline frequently hide serious head, spine and internal trauma right after an impact. An immediate evaluation at an emergency room or urgent care clinic establishes a clear medical record linking your injuries to the crash.",
  },
  {
    heading: "Obtain the Official Crash and Incident Report",
    body: "Request the police crash report number from investigating officers before leaving the scene. If transit supervisors or company representatives complete an internal incident log, ask for a copy or note the supervisor's full name and employee badge number.",
  },
  {
    heading: "Identify the Transit Agency or Private Bus Operator",
    body: "Record whether the coach belongs to HART, a county school board, a private charter carrier or a hotel shuttle operator. Write down the fleet number, license plate, route designation and driver's name because legal rules vary by operator type.",
  },
  {
    heading: "Photograph the Vehicle, Roadway and Visible Injuries",
    body: "Take clear photos with your phone showing vehicle positions, skid marks, traffic signals, interior hazards and any visible cuts or bruises. Scene photographs preserve objective proof before buses are towed away and repaired.",
  },
  {
    heading: "Secure Witness Details and Available Passenger Information",
    body: "Ask fellow riders and nearby bystanders who saw the collision for their names, phone numbers and email addresses. Independent passenger accounts carry strong credibility when a transit operator disputes fault.",
  },
  {
    heading: "Retain Tickets, Receipts and Other Travel Documentation",
    body: "Save paper tickets, transit cards, charter booking confirmations and fare receipts in a secure folder. Travel proof confirms you were a lawful passenger aboard the vehicle and helps establish the carrier's duty of care.",
  },
];

export const liabilityItems: readonly SectionItem[] = [
  {
    heading: "Bus Operators Responsible for Unsafe Driving Decisions",
    body: "Drivers who exceed safe speeds, ignore red lights, tailgate or drive while drowsy or impaired hold direct responsibility for crashes they cause. Their careless driving generally creates vicarious liability for the employer or transit authority that put them behind the wheel.",
  },
  {
    heading: "Transit Agencies With Direct Responsibility for Vehicle Operations",
    body: "Public transit operators such as HART can face legal accountability when an employed driver causes a crash during work duties or when unsafe operational policies endanger passengers. Claims against public agencies proceed under Florida's sovereign immunity framework rather than standard commercial auto rules.",
  },
  {
    heading: "School Districts and Contracted Student Transportation Providers",
    body: "When a school bus crash harms students or other road users, liability may rest with a public school board or an independent bus contractor. Whether the operator worked directly for the school system or a private vendor determines applicable notice deadlines and damage caps.",
  },
  {
    heading: "Private Companies That Own or Manage Bus Fleets",
    body: "Charter, tour and shuttle companies bear direct corporate responsibility for screening drivers, enforcing safety rules and keeping buses mechanically sound. Fleet owners face full civil exposure when negligent supervision or corner cutting leads to passenger injuries.",
  },
  {
    heading: "Maintenance Businesses Responsible for Mechanical Defects",
    body: "Numerous transit authorities and private carriers contract brake work, engine service and safety inspections out to independent repair facilities. When an outside garage performs negligent maintenance that leads to a mechanical failure, that repair company can be named as a liable party.",
  },
  {
    heading: "Manufacturers of Faulty Bus Components",
    body: "Defective tires, faulty air brake valves, malfunctioning wheelchair lifts or weak structural frames can turn a routine trip into a catastrophic crash. Product liability claims allow injured victims to hold parts suppliers or bus manufacturers accountable.",
  },
  {
    heading: "Motorists and Public Agencies Contributing to the Collision",
    body: "A reckless passenger car driver who cuts into a bus lane or runs a stop sign often triggers or worsens a wreck. Government road departments or paving contractors may also share responsibility when broken traffic signals or hazardous road layouts play a role.",
  },
];

export const governmentImmunityItems: readonly SectionItem[] = [
  {
    heading: "HART and Other Public Transportation Agencies as Potential Defendants",
    body: "Public transit systems like HART and county school boards qualify as government entities or instrumentalities under Florida law. Unlike private motorcoach carriers backed by commercial liability policies, government operators enjoy sovereign immunity protection unless a claimant follows exact statutory procedures.",
  },
  {
    heading: "Florida Statute 768.28 and the Waiver of Governmental Immunity",
    body: "Florida Statute 768.28 provides a limited waiver of sovereign immunity for negligent acts committed by public employees acting within their job duties. Through this statute, an injured rider or motorist may pursue damages from a public transit agency or school district if every statutory requirement is satisfied.",
  },
  {
    heading: "Statutory Restrictions on Recoverable Government Claim Damages",
    body: "Section 768.28 limits government payout liability to $200,000 per person and $300,000 per incident unless the Florida Legislature passes a special claims bill authorizing higher payment. State law also bars punitive damages and prejudgment interest against public entities while capping attorney fees in sovereign immunity claims at 25% of the recovery.",
  },
  {
    heading: "Independent Contractors and Their Separate Liability Exposure",
    body: "Public transit systems and school districts often hire private vendors to run paratransit vans, operate shuttle routes or service fleet vehicles. Independent contractors generally do not qualify for sovereign immunity unless they satisfy strict statutory agency standards. As a result, injured victims can often pursue uncapped commercial insurance policies when a private vendor is at fault.",
  },
];

export const noticeDeadlinesItems: readonly SectionItem[] = [
  {
    heading: "Written Notice to the Appropriate Government Agency",
    body: "Before suing a public transit authority, city, county or school board, Florida Statute 768.28 requires sending formal written notice of your claim to the responsible agency. Personal injury claimants must deliver this written notice within three years of the crash, whereas wrongful death claimants must provide notice within two years.",
    links: [
      {
        text: "Personal injury claimants",
        href: "/tampa-personal-injury-lawyers-firm",
      },
      {
        text: "wrongful death claimants",
        href: "/tampa-wrongful-death-car-accident-lawyer",
      },
    ],
  },
  {
    heading: "Delivery of Presuit Notice to the Florida Department of Financial Services",
    body: "For claims involving a state agency or covered state instrumentality rather than solely a city or county, written presuit notice must also go to the Florida Department of Financial Services within the same statutory period. Failing to notify both required offices or omitting mandatory claim details can result in dismissal.",
  },
  {
    heading: "The Investigation Period Before a Government Lawsuit",
    body: "After receiving written notice, the government entity gets up to six months to investigate the incident and respond. You cannot file a civil complaint in court until the agency issues a written denial or the six month review window ends without resolution.",
  },
  {
    heading: "Civil Filing Periods for Claims Against Private Bus Companies",
    body: "Negligence lawsuits against private charter carriers, tour operators and careless motorists fall under Florida's two year statute of limitations in Florida Statute 95.11. While personal injury suits against government agencies generally carry a four year filing window under Section 768.28 once presuit notice is complete, wrongful death lawsuits remain bound by a strict two year deadline.",
  },
  {
    heading: "Evidence Retention Concerns for Onboard Footage and Driver Records",
    body: "If you wait anywhere near the statutory filing deadline, you risk losing important proof forever. Transit agencies and private bus operators routinely overwrite onboard video loops within days unless a Tampa bus accident lawyer serves a formal preservation demand requiring them to save footage, GPS data and maintenance logs.",
  },
  {
    heading: "Additional Filing Considerations for Children Injured in Bus Crashes",
    body: "School bus and family tour crashes often injure children whose long term developmental or orthopedic needs take time to emerge. Even though Florida law offers limited tolling provisions for minors in specific circumstances, presuit government notice rules and video preservation steps still call for prompt action by a parent or guardian.",
  },
];

export const compensationItems: readonly SectionItem[] = [
  {
    heading: "Hospital Charges, Diagnostic Testing and Medical Procedures",
    body: "Economic damages cover ambulance transport, emergency room treatment, MRI and CT imaging, surgeries, prescription drugs and specialist follow up appointments tied to the crash.",
  },
  {
    heading: "Income Lost During Treatment and Recovery",
    body: "If painful injuries keep you away from your job, your claim can seek full repayment for lost hourly wages, missed salary, overtime, bonuses and used sick or vacation leave.",
  },
  {
    heading: "Reduced Career Opportunities From Permanent Physical Limitations",
    body: "When lasting spinal, joint or neurological impairments prevent you from returning to your prior trade or working full hours, you may seek compensation for diminished lifetime earning capacity.",
  },
  {
    heading: "Compensation for Physical Discomfort and Emotional Suffering",
    body: "Florida personal injury claims allow recovery for non economic losses including chronic physical pain, mental anguish, inconvenience and reduced enjoyment of everyday life.",
  },
  {
    heading: "Long-Term Therapy and Necessary Medical Support",
    body: "Catastrophic bus injuries frequently require ongoing physical rehabilitation, occupational therapy, mobility equipment, home accessibility modifications or future surgeries projected across your life expectancy.",
  },
  {
    heading: "Financial Recovery Available Through a Wrongful Death Claim",
    body: "When a bus crash takes a loved one's life, surviving family members may pursue funeral costs, lost financial support, lost household services and damages for the loss of companionship and guidance under the Florida Wrongful Death Act.",
  },
];

export const floridaLawsItems: readonly SectionItem[] = [
  {
    heading: "Florida's 51% Comparative Fault Threshold",
    body: "Under Florida Statute 768.81, an injured person found more than 50% responsible for their own harm cannot recover damages in a standard negligence case, while fault of 50% or less reduces the award proportionally. This standard does not apply identically across every bus claim because actions against public transit agencies or school districts under Section 768.28 also involve sovereign immunity caps, discretionary function immunities and statutory defenses that can restrict recovery regardless of fault percentages.",
  },
  {
    heading: "Two-Year Negligence Lawsuit Filing Period",
    body: "Florida Statute 95.11 gives injured victims two years from the collision date to file most negligence lawsuits against private bus companies and at fault drivers. If you miss this statutory cutoff, you lose the right to pursue damages in court, making early legal review vital even while medical care continues.",
  },
  {
    heading: "Commercial Bus Insurance and Financial Responsibility Standards",
    body: "Mandatory coverage levels depend heavily on the type of bus involved in the crash. Under Florida Statute 627.7415, commercial motor vehicles operating within Florida must carry at least $10,000 in Personal Injury Protection plus combined bodily injury and property damage liability coverage ranging from $50,000 to $300,000 depending on gross vehicle weight. Interstate charter and tour coaches regulated under federal motor carrier rules must maintain at least $1.5 million in liability insurance for vehicles seating 15 or fewer passengers and $5 million for vehicles seating 16 or more passengers, whereas public transit agencies and school boards operate under Section 768.28 sovereign immunity caps rather than commercial carrier minimums.",
  },
  {
    heading: "School Transportation Duties Under Florida Statutes",
    body: "Florida law enforces strict operational mandates for student transportation, including mandatory driver background screening, specialized training, and routine safety inspections. It also enforces traffic laws requiring drivers to stop when a school bus displays flashing red lights. School boards and contracted student carriers face heightened legal scrutiny when violating these duties injures a child.",
  },
  {
    heading: "Passenger Restraint and Applicable Safety Regulations",
    body: "Under Florida Statute 316.6145, school districts must equip buses purchased after December 31, 2000, with safety belts or restraints. Students must wear them while the bus is moving. Conversely, Florida Statute 316.614 exempts public transit buses and commercial for hire buses from general passenger seat belt requirements. Because of this exemption, riders who were standing or unbuckled cannot be blamed simply for riding without a seat belt.",
  },
];

export const investigatingItems: readonly SectionItem[] = [
  {
    heading: "Reconstruction of the Bus Collision and Impact Sequence",
    body: "We collaborate with crash reconstruction engineers to examine skid marks, vehicle crush patterns, sightlines and speed data so we can demonstrate exactly how the impact occurred.",
  },
  {
    heading: "Examination of Operator Employment and Qualification Documents",
    body: "We request driver qualification files, commercial driver license histories, medical examiner certificates, drug and alcohol screening results and past safety citations to uncover negligent hiring or supervision.",
  },
  {
    heading: "Comparison of Maintenance Reports With Mechanical Evidence",
    body: "Our attorneys compare routine inspection sheets and repair invoices against physical evidence from the bus to expose incomplete records or deferred brake and tire repairs.",
  },
  {
    heading: "Retrieval of Surveillance Footage and Electronic Vehicle Data",
    body: "We act immediately to preserve onboard passenger cameras, exterior traffic cameras, GPS telemetry and engine control module data before automated systems erase critical proof.",
  },
  {
    heading: "Medical Documentation of Immediate and Developing Injuries",
    body: "We work closely with your treating doctors and medical specialists to document the full extent of your injuries, connecting delayed symptoms and future care requirements directly to the crash.",
  },
  {
    heading: "Evaluation of Available Coverage and Responsible Parties",
    body: "Our legal team identifies every layer of insurance and statutory recovery, including commercial carrier policies, third party auto coverage, uninsured motorist protection and applicable government claims.",
  },
];

export const whyChooseItems: readonly SectionItem[] = [
  {
    heading: "A Decade of Case Experience Behind the Legal Assessment",
    body: "With over ten years of dedicated personal injury practice, Carter Injury Law knows how transit authorities, commercial insurance companies and defense counsel evaluate high stakes bus accident claims.",
  },
  {
    heading: "Attorney-Level Attention Rather Than a Distant Point of Contact",
    body: "Our qualified lawyer handles your case directly rather than routing you through an impersonal call center or rotating case manager.",
  },
  {
    heading: "Clear Case Updates Without Unnecessary Communication Delays",
    body: "We keep you informed throughout every phase of the investigation, pursuit notice timeline and settlement negotiation so you always know how your claim is progressing.",
  },
  {
    heading: "Fee Arrangements That Do Not Require Upfront Attorney Payments",
    body: "Carter Injury Law handles bus accident cases on a contingency fee basis, which means you pay zero upfront legal fees and owe attorney fees only if we recover compensation for you.",
  },
  {
    heading: "Tampa Roots With Service Across the Surrounding Bay Communities",
    body: "With offices in Tampa and Largo, our attorneys bring firsthand knowledge of local roadways, Hillsborough and Pinellas courts and regional transit networks.",
  },
];

export const faqs: readonly SectionItem[] = [
  {
    heading: "Can I File a Claim if I Was Injured While Standing on a Moving Bus?",
    body: "Yes. Public transit buses are built to accommodate standing riders and are exempt from Florida's passenger seat belt law, so you can seek compensation if abrupt braking, a sharp turn or a crash caused you to fall.",
  },
  {
    heading:
      "Does My Bus Accident Claim Change if I Was a Passenger on a Free School or Charter Bus?",
    body: "Yes, your legal path depends on who operated the bus rather than whether you paid a fare. Free public school bus claims follow school board sovereign immunity notice rules, while complimentary hotel, campus or charter shuttles generally follow private commercial negligence laws.",
  },
  {
    heading:
      "Can I Pursue Compensation if the Bus Company Says Another Driver Caused the Collision?",
    body: "Yes. You can pursue a claim against the negligent motorist's insurance coverage, and if the bus operator also contributed to the crash through speeding or distraction, you may seek recovery from both parties.",
  },
];

export const busAccidentsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: pageMetadata.title,
      description: pageMetadata.description,
      inLanguage: "en-US",
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
      about: { "@id": `${canonicalUrl}#legalservice` },
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.carterinjurylaw.com/#website",
        url: "https://www.carterinjurylaw.com",
        name: "Carter Injury Law",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `https://www.carterinjurylaw.com${busAccidentImages.hero.src}`,
        contentUrl: `https://www.carterinjurylaw.com${busAccidentImages.hero.src}`,
        width: busAccidentImages.hero.width,
        height: busAccidentImages.hero.height,
        name: busAccidentImages.hero.title,
        caption: busAccidentImages.hero.alt,
        description: busAccidentImages.hero.description,
      },
      image: Object.values(busAccidentImages).map((img) => ({
        "@type": "ImageObject",
        url: `https://www.carterinjurylaw.com${img.src}`,
        contentUrl: `https://www.carterinjurylaw.com${img.src}`,
        width: img.width,
        height: img.height,
        name: img.title,
        caption: img.alt,
        description: img.description,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.carterinjurylaw.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Bus Accident Claims",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "LegalService",
      "@id": `${canonicalUrl}#legalservice`,
      name: "Carter Injury Law, PA — Bus Accident Claims",
      url: canonicalUrl,
      description: pageMetadata.description,
      telephone: "+1-813-922-0228",
      priceRange: "Free Consultation / Contingency Fee",
      image: `https://www.carterinjurylaw.com${busAccidentImages.hero.src}`,
      areaServed: [
        { "@type": "City", name: "Tampa" },
        { "@type": "City", name: "Largo" },
        { "@type": "AdministrativeArea", name: "Hillsborough County" },
        { "@type": "AdministrativeArea", name: "Pinellas County" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "3114 N. Boulevard",
        addressLocality: "Tampa",
        addressRegion: "FL",
        postalCode: "33603",
        addressCountry: "US",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      founder: {
        "@type": "Person",
        name: "David Carter",
        jobTitle: "Managing Partner",
        url: "https://www.carterinjurylaw.com/david-j-carter",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.heading,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.body,
        },
      })),
    },
  ],
};
