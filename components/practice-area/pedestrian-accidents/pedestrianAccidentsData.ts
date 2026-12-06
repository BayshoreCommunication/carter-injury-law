export const canonicalUrl =
  "https://www.carterinjurylaw.com/areas-of-practice/pedestrian-accidents";

export const pageMetadata = {
  title: "Pedestrian Accident Claims in Tampa | Carter Injury Law",
  description:
    "A pedestrian accident can disrupt every part of life. Carter Injury Law helps injured pedestrians in Tampa pursue compensation with a free case evaluation.",
};

export interface ImageMeta {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly title: string;
  readonly description: string;
}

export const pedestrianAccidentImages = {
  hero: {
    src: "/assets/areas-of-practice/pedestrian-accidents/pedestrian-accident-claims-tampa-crosswalk-carter-law.webp",
    width: 720,
    height: 367,
    alt: "Marked Tampa crosswalk with pedestrian walk signal and approaching SUV along a palm-lined Florida street",
    title: "Pedestrian Accident Claims in Tampa | Carter Injury Law",
    description:
      "Tampa crosswalk with pedestrian signal and oncoming motor vehicle illustrating Florida pedestrian right-of-way safety and legal claims handled by Carter Injury Law.",
  },
  injuries: {
    src: "/assets/areas-of-practice/pedestrian-accidents/tampa-pedestrian-emergency-response-crosswalk-injury.webp",
    width: 725,
    height: 438,
    alt: "Paramedics rushing from an ambulance with a stretcher to assist an injured pedestrian lying in a crosswalk",
    title: "Emergency Medical Care After a Tampa Pedestrian Accident",
    description:
      "Emergency responders treating an injured pedestrian struck in a crosswalk, highlighting severe trauma and immediate medical documentation needs in Florida claims.",
  },
  hitAndRun: {
    src: "/assets/areas-of-practice/pedestrian-accidents/florida-dusk-crosswalk-pedestrian-right-of-way-safety.webp",
    width: 960,
    height: 490,
    alt: "Vehicle with headlights illuminated approaching a marked Florida retail crosswalk at dusk next to a yellow pedestrian crossing sign",
    title: "Dusk Crosswalk Visibility and Hit-and-Run Pedestrian Accidents",
    description:
      "Evening crosswalk intersection in Florida illustrating low-light pedestrian visibility hazards, security camera evidence, and uninsured motorist recovery options.",
  },
  whyChoose: {
    src: "/assets/areas-of-practice/pedestrian-accidents/david-carter-tampa-pedestrian-accident-consultation.webp",
    width: 800,
    height: 800,
    alt: "Attorney David Carter reviewing a personal injury case file during a consultation at Carter Injury Law",
    title: "Why Choose Carter Injury Law for Your Tampa Pedestrian Accident Claim",
    description:
      "Attorney David Carter of Carter Injury Law providing direct, personalized representation for injured pedestrians across Tampa and Largo.",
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
    heading: "Local Insight Into Tampa Bay Corridors and Traffic Courts",
    body: "Local traffic corridors require familiarity with how Hillsborough County roadways operate. Heavy commuter congestion near Hillsborough Avenue and dense foot traffic around downtown Tampa create unique hazards that out of town firms often overlook. Local legal representation helps ensure your claim reflects actual road conditions, municipal ordinances and regional court procedures.",
  },
  {
    heading: "Overcoming Unfair Blame Placed on Injured Pedestrians",
    body: "Motorists frequently blame the person on foot after a collision. Drivers may claim you stepped into traffic suddenly or ignored a signal, even when they failed to yield. We gather physical evidence and witness statements to counter these tactics and prove driver negligence.",
  },
  {
    heading: "Preserving Fleeting Intersection and Streetlight Evidence",
    body: "Law enforcement crash reports rarely capture every detail needed for a full civil recovery. Our team conducts independent investigations into intersection signal timing, faded crosswalk markings and poor street lighting. This thorough approach uncovers contributing factors that strengthen your position during settlement talks.",
  },
  {
    heading: "Shielding Pedestrian Victims From Lowball Insurance Offers",
    body: "Insurance adjusters often contact injured pedestrians within days of a crash to offer quick payouts. These early offers almost always fall short of covering future surgeries, physical therapy and lost wages. Legal representation shields you from recorded statement traps and pressures the insurance company to account for your true damages.",
  },
  {
    heading: "Valuing Lifetime Care and Future Earning Losses",
    body: "Severe trauma can alter your ability to work and live independently for years. We collaborate with medical specialists and financial analysts to project your lifetime care needs and diminished earning capacity before demanding a settlement.",
  },
];

export const accidentTypesItems: readonly SectionItem[] = [
  {
    heading: "Multiple Threat Collisions on Multi Lane Roads",
    body: "Wide corridors like Dale Mabry Highway and Fowler Avenue create a dangerous blind spot for people crossing. One driver stops to yield, while traffic in the adjacent lane keeps moving. That stopped car blocks both the pedestrian and the approaching motorist from seeing each other. The second driver often speeds straight into the crosswalk without ever hitting the brakes.",
  },
  {
    heading: "Out of Control Vehicles Jumping Curbs Onto Sidewalks",
    body: "Standing on a raised sidewalk or sitting at a bus bench does not guarantee safety. Speeding, distracted or impaired drivers frequently lose control and veer off the road. A vehicle jumping the curb can strike people walking past storefronts or sitting on outdoor restaurant patios.",
  },
  {
    heading: "Disabled Vehicle and Roadside Shoulder Strikes",
    body: "Anyone leaving a stalled car on I-275, I-4 or the Lee Roy Selmon Expressway faces extreme danger. High speed traffic often drifts onto the shoulder. People changing a flat tire or awaiting roadside help have almost no protection or time to react.",
  },
  {
    heading: "School Zone and Transit Stop Pedestrian Accidents",
    body: "Morning drop-offs and afternoon dismissals bring heavy foot traffic around Hillsborough County schools and bus stops. Impatient drivers sometimes speed past flashing school beacons or illegally overtake stopped school buses. Others fail to watch for riders crossing near Hillsborough Area Regional Transit (HART) stops.",
  },
  {
    heading: "Highway Exit Ramp and Slip Lane Collisions",
    body: "Curved off-ramps and right-turn slip lanes keep cars moving instead of bringing traffic to a stop. Drivers exiting an interstate usually look left for gaps in oncoming cross-traffic. That divided focus leaves them blind to pedestrians stepping into the crosswalk directly ahead.",
  },
  {
    heading: "Entertainment District and Event Crowd Collisions",
    body: "Packed crowds in Ybor City, SoHo and downtown Tampa create unpredictable traffic around sports and concert venues. Heavy congestion and late-night drivers on unfamiliar blocks put people at risk near busy nightlife intersections.",
  },
];

export const commonCausesItems: readonly SectionItem[] = [
  {
    heading: "Right Turn Collisions at Signalized Intersections",
    body: "Drivers preparing to turn right on red often look left for oncoming cars while ignoring the crosswalk directly in front of them. This split second of tunnel vision frequently results in low speed impacts that still cause broken bones and head trauma.",
  },
  {
    heading: "Left Turning Drivers Who Overlook Pedestrian Crossing Signals",
    body: "Motorists turning left across multiple lanes of traffic focus heavily on finding a gap in oncoming vehicles. Many drivers accelerate through the turn without checking whether a pedestrian has a legal Walk signal in the adjacent crosswalk.",
  },
  {
    heading: "Backover Collisions in Parking Lots and Residential Driveways",
    body: "Vehicles in reverse pose a constant threat in retail parking lots and residential neighborhoods. Drivers who rely solely on mirrors or backup cameras often miss pedestrians walking behind their rear bumpers, especially children and older adults.",
  },
  {
    heading: "Vehicles Exiting Alleys, Garages and Private Entrances",
    body: "Cars emerging from parking garages, drive through lanes and commercial alleys must stop before crossing the sidewalk. Impatient drivers who roll directly into the pedestrian pathway leave walkers with no room to escape.",
  },
  {
    heading: "Blind Spots Created by Large SUVs and Commercial Vehicles",
    body: "Modern pickup trucks, large SUVs and delivery vans sit high off the ground with wide front pillars. These oversized blind zones can completely hide a person standing directly in front of or beside the vehicle.",
  },
  {
    heading: "Rideshare and Delivery Vehicles Stopping in Pedestrian Pathways",
    body: "App based drivers frequently pull over abruptly to drop off passengers or packages. Double parking in bike lanes, crosswalks and curb ramps forces pedestrians to step into active traffic lanes to get around the obstruction.",
  },
  {
    heading: "Missing Sidewalks and Unsafe Roadway Designs",
    body: "Certain stretches of Tampa Bay roads lack continuous sidewalks, pedestrian refuge islands or adequate lighting. Poorly designed corridors leave residents with no safe place to walk near fast moving traffic.",
  },
  {
    heading: "Obstructed Crosswalks and Poorly Managed Construction Zones",
    body: "Roadwork crews sometimes block sidewalks without providing protected temporary walkways. Pedestrians forced to walk around cones, heavy equipment or debris face a heightened risk of being struck by passing motorists.",
  },
];

export const commonInjuriesItems: readonly SectionItem[] = [
  {
    heading: "Lower Extremity Fractures and Crush Injuries",
    body: "Because vehicle bumpers typically align with an adult's legs, impact forces frequently shatter the tibia, fibula, femur and knees. Severe crush injuries can require multiple orthopedic surgeries, metal rods and months of immobilization.",
  },
  {
    heading: "Pelvic Fractures and Hip Damage",
    body: "High energy impacts often throw pedestrians onto the hood of a vehicle or directly onto the pavement. Pelvic fractures carry serious risks of internal bleeding and long term mobility limitations.",
  },
  {
    heading: "Traumatic Brain Injuries and Facial Fractures",
    body: "Direct contact with a windshield or asphalt can cause concussions, brain bleeds and permanent cognitive impairment. Facial fractures involving the jaw, orbital bones or nose frequently require reconstructive procedures.",
  },
  {
    heading: "Spinal Cord Damage and Nerve Injuries",
    body: "Violent twisting and blunt force trauma can herniate discs, fracture vertebrae or damage the spinal cord. Victims may experience chronic radiating pain, numbness or partial to complete paralysis.",
  },
  {
    heading: "Internal Organ Injuries and Chest Trauma",
    body: "Blunt force to the torso can bruise or rupture the spleen, liver, lungs or kidneys. Internal injuries are particularly dangerous because symptoms may not appear immediately at the crash scene.",
  },
  {
    heading: "Severe Abrasions, Degloving Injuries and Permanent Scarring",
    body: "Contact with rough asphalt can strip away layers of skin and soft tissue. Deep road rash and degloving injuries carry high infection risks and often leave permanent physical disfigurement.",
  },
  {
    heading: "Psychological Distress and Post Traumatic Stress",
    body: "Physical wounds are only part of the recovery process. Many survivors struggle with anxiety, nightmares, depression and an intense fear of walking near traffic long after their bones heal.",
  },
];

export const whatToDoItems: readonly SectionItem[] = [
  {
    heading: "Request Emergency Medical Aid and a Police Crash Report",
    body: "Call 911 immediately so paramedics can evaluate your condition and officers can secure the scene. Based on where the collision occurred, the Tampa Police Department, the Hillsborough County Sheriff's Office or the Florida Highway Patrol will document the incident in an official report.",
  },
  {
    heading: "Get Evaluated by a Doctor Even Without Visible Wounds",
    body: "Adrenaline can mask severe pain and internal trauma immediately after a crash. Visit an emergency room or urgent care clinic right away to protect your health and create a clear medical record linking your injuries to the collision.",
  },
  {
    heading: "Document the Crosswalk Layout and Walk Signal Phase",
    body: "If you are physically capable, take photos or videos of the crosswalk, traffic lights, skid marks and surrounding lighting. Photos of the exact layout of the intersection preserve vital details before conditions change.",
  },
  {
    heading: "Save Torn Clothing, Shoes and Damaged Personal Items",
    body: "Keep the clothes, shoes and bags you wore during the collision in a safe place without washing them. Torn fabric, scuff marks and paint transfers can serve as compelling physical evidence of the impact.",
  },
  {
    heading: "Gather Driver Insurance Details and Bystander Contacts",
    body: "Write down the driver's name, insurance details, license plate number and vehicle description. Ask bystanders for their names and phone numbers, since independent witnesses often provide the most credible accounts of how the crash happened.",
  },
  {
    heading: "Note Nearby Storefronts and Doorbell Cameras",
    body: "Look around the intersection for gas stations, retail stores or residential doorbell cameras aimed at the street. Many security systems automatically overwrite video within days, so noting these locations helps your attorney request footage quickly.",
  },
  {
    heading: "Report the Crash Without Signing Broad Insurance Releases",
    body: "Report the crash to your auto insurance company to open a Personal Injury Protection claim if coverage applies. Decline to give recorded statements or sign medical authorizations for the at fault driver's insurance company until you speak with a lawyer.",
  },
];

export const rightOfWayLawsItems: readonly SectionItem[] = [
  {
    heading: "Yielding Rules at Marked and Unmarked Crosswalks",
    body: "Florida law protects pedestrians inside both painted crosswalks and unmarked crosswalks at standard intersections. Where traffic signs direct drivers to stop for pedestrians, motorists must stop and remain stopped. When traffic signals are absent or not operating and no stop sign applies, drivers must yield the right of way by slowing down or stopping if needed when a pedestrian is in their half of the roadway or approaching closely from the opposite half. Even at a crosswalk, Florida Statutes § 316.130 prohibits a pedestrian from suddenly leaving a curb into the path of a vehicle that is too close to yield.",
    links: [
      {
        text: "Florida law protects pedestrians",
        href: "/pedestrian-accident-lawyer-in-tampa",
      },
    ],
  },
  {
    heading: "Pedestrian Duties at Midblock and Non Crosswalk Locations",
    body: "Pedestrians who cross a roadway outside a marked or unmarked crosswalk must yield the right of way to all vehicles on the street. Under Florida Statutes § 316.130, pedestrians are also barred from crossing midblock outside a marked crosswalk between adjacent intersections that have operating traffic signals. People on foot cannot cross diagonally at intersections unless traffic control devices specifically authorize it.",
  },
  {
    heading: "Walk Signals, Don't Walk Signals and Traffic Control Devices",
    body: "At signalized intersections, pedestrians must obey Walk and Don't Walk indicators. Once a pedestrian legally enters the crosswalk on a Walk signal, approaching drivers must allow them to finish crossing safely even if the signal changes to a flashing countdown.",
  },
  {
    heading: "Driver Obligations When Passing a Stopped Vehicle at a Crosswalk",
    body: "When one vehicle stops at a marked or unmarked crosswalk to let a pedestrian cross, drivers approaching from the rear in adjacent lanes are strictly prohibited from overtaking and passing that stopped vehicle.",
  },
  {
    heading: "Florida Statute 316.130 and the Duty to Exercise Due Care",
    body: "Under Florida Statutes § 316.130, every motorist has an ongoing legal duty to exercise due care to avoid colliding with any pedestrian on any roadway. Drivers must give warning by sounding the horn when necessary and remain alert regardless of who technically holds the right of way.",
  },
  {
    heading: "Additional Precautions for Children and Vulnerable Pedestrians",
    body: "Florida Statutes § 316.130 specifically instructs drivers to exercise proper precaution upon observing any child or any obviously confused or incapacitated person on or near the roadway.",
  },
];

export const liabilityItems: readonly SectionItem[] = [
  {
    heading: "Distracted, Speeding and Impaired Motorists",
    body: "Individual drivers bear primary liability when speeding, texting, impaired driving or failing to yield causes a collision. Their personal auto insurance policies are typically the first source of liability recovery.",
  },
  {
    heading: "Commercial Fleet Owners and Employers",
    body: "When a delivery van, utility truck or company vehicle hits a pedestrian during work duties, the employer may be held vicariously liable. Cases involving heavy commercial vehicles often overlap with truck accident claims that involve federal safety regulations and larger corporate insurance policies.",
    links: [
      {
        text: "truck accident claims",
        href: "/best-truck-accident-lawyer-north-tampa",
      },
    ],
  },
  {
    heading: "Rideshare and Delivery Companies Based on App Activity",
    body: "Coverage for Uber and Lyft drivers is governed by Florida Statutes § 627.748, which sets distinct insurance tiers based on app status. When a rideshare driver is logged into the app and waiting for a request, the company must provide at least $50,000 per person and $100,000 per incident in primary bodily injury liability coverage. Once the driver accepts a ride request, including while driving en route to pick up a passenger, mandatory primary commercial liability coverage increases to at least $1 million. Delivery platforms such as DoorDash and Instacart operate outside the passenger rideshare statute and rely on separate corporate insurance policies that depend on whether the driver was actively completing a delivery.",
  },
  {
    heading:
      "Vehicle Owners Under the Dangerous Instrumentality Doctrine and Negligent Entrustment",
    body: "Under Florida's dangerous instrumentality doctrine, the legal owner of a vehicle shares strict vicarious liability when they lend their car to a permissive driver who causes a crash. For individual vehicle owners, Florida Statutes § 324.021(9)(b)3 generally caps vicarious bodily injury liability at $100,000 per person and $300,000 per incident, with up to $500,000 in additional economic damages if the driver is uninsured or underinsured. However, if the owner committed direct negligent entrustment by lending the vehicle to someone they knew or should have known was unlicensed, intoxicated or habitually reckless, those statutory caps do not apply.",
  },
  {
    heading: "Government Agencies Responsible for Unsafe Crossings and Roadways",
    body: "Municipalities, counties or the Florida Department of Transportation (FDOT) may be held responsible for operational negligence when malfunctioning traffic signals, overgrown foliage blocking sightlines or unaddressed maintenance hazards contribute to a crash. While sovereign immunity generally shields government agencies from lawsuits over initial roadway planning and design choices, agencies can face liability when they fail to properly maintain existing infrastructure or warn of known roadway traps.",
  },
  {
    heading: "Construction Contractors Responsible for Hazardous Pedestrian Detours",
    body: "Private road contractors can face liability when they fail to follow safety protocols for pedestrian detours, leave unlit hazards in walkways or neglect to post clear warning signs around active work zones.",
  },
  {
    heading: "Vehicle Manufacturers in Accidents Involving Defective Equipment",
    body: "Rare cases involve mechanical failures such as defective brakes, faulty steering systems or malfunctioning pedestrian detection sensors. Manufacturers and parts suppliers can be held accountable through product liability claims.",
  },
];

export const insuranceCoverageItems: readonly SectionItem[] = [
  {
    heading: "PIP Eligibility for Pedestrians Struck by Motor Vehicles",
    body: "Under Florida Statutes § 627.736, Personal Injury Protection (PIP) is no fault coverage that may pay initial medical bills and lost wages after a pedestrian is struck by a motor vehicle. Eligibility depends on residency, household auto policies and specific statutory rules, meaning PIP does not apply identically to every pedestrian.",
  },
  {
    heading: "Insurance Priority When the Injured Pedestrian Does Not Own a Vehicle",
    body: "If you own a registered vehicle in Florida, your own PIP policy typically pays first. If you do not own a car, coverage may extend through a resident relative's auto policy. When neither applies, a Florida resident struck by a vehicle may be eligible for PIP benefits under the at fault driver's auto policy.",
  },
  {
    heading: "Florida's $10,000 PIP Benefit Limit and Medical Expense Requirements",
    body: "Standard PIP coverage provides up to $10,000 in benefits, generally paying 80% of reasonable medical expenses and 60% of lost income. To access the full $10,000 limit, a qualifying medical provider must diagnose an emergency medical condition. Without that diagnosis, medical benefits are capped at $2,500.",
  },
  {
    heading: "The 14 Day Initial Treatment Requirement for PIP Benefits",
    body: "Florida Statutes § 627.736 requires injured individuals to receive initial medical services and care within 14 days of the crash to qualify for PIP benefits. Any delay beyond this strict window can result in a complete forfeiture of no fault coverage.",
  },
  {
    heading: "At Fault Driver's Bodily Injury Liability Coverage",
    body: "Florida does not require all private drivers to carry Bodily Injury Liability coverage, though many motorists purchase it. When the at fault driver carries this coverage, it helps pay for damages that exceed your PIP limits, including pain and suffering.",
  },
  {
    heading: "Uninsured Motorist Protection for Pedestrian Collisions",
    body: "Uninsured Motorist (UM) coverage on your own policy or a resident relative's policy can step in if the driver who hit you carries no bodily injury insurance or flees the scene.",
  },
  {
    heading: "Underinsured Motorist Benefits and Policy Limitations",
    body: "Underinsured Motorist (UIM) coverage bridges the gap when the negligent driver's policy limits are too small to cover your catastrophic medical expenses and lost income. We can carefully review the policy stacking rules and coverage exclusions.",
  },
  {
    heading: "Health Insurance Coordination and Medical Liens",
    body: "Private health insurance, Medicare or Medicaid can help cover ongoing hospital bills once PIP is exhausted. These providers often assert subrogation liens against your eventual settlement and your attorney can negotiate those liens down to maximize the money you keep.",
  },
];

export const hitAndRunItems: readonly SectionItem[] = [
  {
    heading: "Immediate Reporting Requirements After a Driver Flees",
    body: "Report a hit and run crash to law enforcement right away. Prompt official documentation is essential both for the police investigation and to satisfy strict notice clauses in your own Uninsured Motorist insurance policy.",
  },
  {
    heading: "Vehicle Identification Through Partial License Plates and Witness Accounts",
    body: "Even small details help investigators track down a fleeing driver. Bystander descriptions of the vehicle's color, make, bumper stickers or damage from the impact can narrow the search significantly.",
  },
  {
    heading: "Tracking Fleeing Vehicles Through Traffic and Security Cameras",
    body: "Quick legal action allows your attorney to send preservation letters to nearby businesses, apartment complexes and municipal agencies before exterior cameras overwrite footage of the fleeing vehicle.",
  },
  {
    heading: "Uninsured Motorist Claims Involving Unidentified Drivers",
    body: "If police never locate the fleeing motorist, your own Uninsured Motorist coverage treats the phantom driver as uninsured. You can pursue compensation through your insurance company while proving that the unidentified vehicle caused your injuries.",
  },
  {
    heading: "Available Compensation When the Responsible Motorist Cannot Be Located",
    body: "Victims of unsolved hit and run crashes may still recover funds through PIP, UM coverage, health insurance and potentially the Florida Bureau of Victim Compensation for qualifying uncovered expenses.",
  },
];

export const compensationItems: readonly SectionItem[] = [
  {
    heading: "Trauma Care, Hospitalization and Orthopedic Surgeries",
    body: "Economic damages help pay for ambulance rides, trauma center care, diagnostic imaging, surgical procedures and prescription medications related to the crash. Under Florida Statutes § 768.0427, recoverable medical expenses are generally measured by amounts actually paid, applicable health insurance rates or statutory Medicare and Medicaid benchmarks rather than inflated gross hospital bills.",
  },
  {
    heading: "Long Term Rehabilitation and Mobility Equipment",
    body: "Severe injuries often require months of physical therapy, occupational therapy, home health aides, wheelchairs, prosthetics or home accessibility modifications.",
  },
  {
    heading: "Missed Paychecks and Reduced Future Earning Ability",
    body: "You can claim wages lost while unable to work during recovery. If permanent disabilities prevent you from returning to your previous career, you may also seek damages for reduced future earning capacity.",
  },
  {
    heading: "Physical Pain, Emotional Trauma and Mental Anguish",
    body: "Non economic damages compensate you for the daily physical suffering, anxiety, sleep disruption and psychological trauma caused by the collision.",
  },
  {
    heading: "Permanent Scarring, Disfigurement and Loss of Mobility",
    body: "Visible scars, amputations or permanent limps affect your confidence and physical freedom. Florida law allows injured pedestrians to seek financial recognition for these lasting changes.",
  },
  {
    heading: "Loss of Independence and Enjoyment of Daily Life",
    body: "Compensation accounts for the hobbies, family outings, exercise routines and simple daily tasks you can no longer enjoy because of your injuries.",
  },
  {
    heading: "Wrongful Death Damages for Eligible Surviving Families",
    body: "When a collision proves fatal, surviving spouses, children and parents may pursue a wrongful death claim for funeral costs, lost financial support and the loss of companionship and guidance.",
  },
];

export const floridaLawsItems: readonly SectionItem[] = [
  {
    heading: "Florida's Two Year Deadline for Negligence Based Injury Claims",
    body: "Under Florida Statutes § 95.11, most negligence based personal injury lawsuits accruing after March 24, 2023 must be filed within two years of the accident date. Once this statute of limitations expires, Florida courts will almost always bar you from pursuing compensation.",
  },
  {
    heading: "Modified Comparative Negligence Under Florida Statute 768.81",
    body: "Florida Statutes § 768.81 establishes a modified comparative negligence system. Each party involved in a crash is assigned a percentage of fault based on the evidence and your financial recovery is reduced by your share of responsibility.",
  },
  {
    heading: "The 50% Fault Threshold and Its Effect on Recovery",
    body: "Under Florida's modified comparative negligence rule, an injured pedestrian who is found to be more than 50% at fault for the collision is barred from recovering damages from the other party.",
  },
  {
    heading: "Medical Documentation and the Serious Injury Threshold for Pain and Suffering",
    body: "To recover non economic damages like pain and suffering from an at fault driver, Florida Statutes § 627.737 requires proof of a significant and permanent loss of an important bodily function, a permanent injury within a reasonable degree of medical probability, significant and permanent scarring or disfigurement or death.",
  },
  {
    heading: "Government Liability Limits and Special Notice Requirements",
    body: "Claims against cities, counties or state agencies fall under Florida Statutes § 768.28. These claims require formal written notice to the agency and often the Florida Department of Financial Services before filing suit, carry a 180 day waiting period for investigation and cap recoverable damages at $200,000 per person and $300,000 per incident.",
  },
  {
    heading: "Evidence Rules and Accident Report Confidentiality",
    body: "Under Florida Statutes § 316.066, statements made by drivers or pedestrians to law enforcement for the purpose of completing a crash report are generally privileged and inadmissible in civil trials. Independent witness accounts and physical evidence therefore carry substantial weight in court.",
  },
];

export const investigatingItems: readonly SectionItem[] = [
  {
    heading: "Reconstruction of the Pedestrian's Crossing Path and Vehicle Trajectory",
    body: "We work with accident reconstruction specialists to map out points of impact, throw distances and vehicle speeds. This scientific analysis demonstrates clearly how the collision occurred.",
  },
  {
    heading: "Obtaining Municipal Signal Timing Plans and Maintenance Records",
    body: "Our legal team requests official signal timing plans, controller logs and maintenance records from local transportation departments. Reconstruction experts combine these programmed cycle charts with witness testimony and video timestamps to determine whether the pedestrian Walk signal was active at the moment of impact.",
  },
  {
    heading: "Preservation of Vehicle Event Data and Available Electronic Evidence",
    body: "Modern vehicles contain event data recorders that log speed, braking and steering inputs seconds before a crash. We send immediate preservation demands to prevent this electronic evidence from being erased.",
  },
  {
    heading: "Analysis of Driver Visibility, Lighting and Stopping Distance",
    body: "We evaluate sun glare, streetlight placement, sightline obstructions and braking distances to disprove driver claims that the pedestrian appeared out of nowhere.",
  },
  {
    heading: "Collaborating With Trauma Specialists on Medical Prognosis",
    body: "We review MRI scans, surgical notes and physician reports to build a clear timeline of your injuries and future medical needs.",
  },
  {
    heading: "Investigation of Roadway Maintenance and Construction Records",
    body: "When poor road conditions contribute to a crash, we obtain municipal inspection logs, FDOT records and contractor safety plans to identify every liable party.",
  },
  {
    heading: "Preparation of a Detailed Settlement Demand and Trial Evidence",
    body: "We compile all liability proof and damage calculations into a comprehensive settlement demand. Every case is prepared as if it will go before a Hillsborough County jury, giving us stronger leverage at the negotiating table.",
  },
];

export const whyChooseItems: readonly SectionItem[] = [
  {
    heading: "David Carter's 10+ Years of Personal Injury Experience",
    body: "Attorney David Carter brings more than a decade of experienced personal injury representation to injured clients across Tampa Bay. His background includes handling complex car accidents, medical malpractice and wrongful death litigation. A member of the Florida Bar, David earned his law degree cum laude from Florida State University College of Law, where he also received a Business Law Certificate and the Pro Bono Service Award. In 2021, he was recognized by The National Trial Lawyers as a Top 40 Under 40 attorney. This deep litigation background equips him to anticipate insurance defense strategies in high stakes pedestrian claims.",
    links: [
      {
        text: "Attorney David Carter",
        href: "/david-j-carter",
      },
      {
        text: "car accidents",
        href: "/areas-of-practice/car-accidents",
      },
    ],
  },
  {
    heading: "Direct Attorney Access Throughout Your Pedestrian Claim",
    body: "Clients at Carter Injury Law never get lost in a maze of call centers. You speak straight to the attorney handling your case and get regular updates whenever questions come up. If you want a pedestrian accident lawyer Largo clients can actually reach on the phone, our team gives you direct attorney access and personal care throughout your claim.",
    links: [
      {
        text: "pedestrian accident lawyer Largo",
        href: "/pedestrian-accidents-lawyer-largo",
      },
    ],
  },
  {
    heading: "Individual Attention Tailored to Your Recovery Needs",
    body: "We treat every client as a person rather than a file number. Our team takes the time to understand your medical recovery, family responsibilities and financial pressures so we can tailor our legal strategy to your specific goals.",
  },
  {
    heading: "Thorough Liability Proof Built for Negotiation and Trial",
    body: "Strong settlements come from thorough preparation. We examine every piece of crash evidence, evaluate all available insurance policies and build your claim for both skilled negotiation and courtroom litigation if an insurance company refuses to be fair.",
  },
  {
    heading: "No Upfront Attorney Fees Under Our Contingency Arrangement",
    body: "Financial stress should never stop you from hiring skilled legal counsel. Carter Injury Law handles pedestrian injury cases on a contingency fee basis with no upfront attorney fees. You pay attorney fees only if we recover compensation for you. Your written fee agreement also explains clearly whether you are responsible for court costs and litigation expenses if there is no recovery.",
  },
  {
    heading: "Proven Client Satisfaction and Firm Wide Recovery Results",
    body: "Carter Injury Law is trusted by over 10,000 clients and has recovered millions of dollars for injured individuals firm wide. Clients consistently praise the firm for responsive attorney communication, accessibility and clear case updates throughout the legal process. Past firm wide results do not guarantee a specific outcome in any individual pedestrian accident case, as every claim depends on its unique facts.",
  },
];

export const faqs: readonly SectionItem[] = [
  {
    heading: "Can I File a Claim if I Was Hit by a Car While Walking My Bicycle?",
    body: "Yes, a person pushing a bicycle on foot is legally a pedestrian under Florida law. Even if you were riding on a sidewalk or inside a crosswalk, Florida Statutes § 316.2065 gives you the same rights and duties as a pedestrian. Personal Injury Protection and Uninsured Motorist coverage also apply identically whether you were walking or riding.",
  },
  {
    heading:
      "Can I File a Pedestrian Accident Claim if I Was Struck by a Vehicle While Using a Crosswalk Without a Signal?",
    body: "Yes, Florida law protects pedestrians at both marked and unmarked crosswalks even without a traffic light or Walk signal. Under Florida Statutes § 316.130, drivers must stop where signs require it or yield to people crossing their side of the road. Your crossing position, vehicle speed and driver reaction time determine liability.",
  },
  {
    heading:
      "Can I Recover Compensation if I Was Hit by a Car While Working as a Delivery Driver on Foot?",
    body: "Yes, employees struck while delivering on foot can seek workers' compensation for medical care and partial wages alongside a third party claim against the negligent driver. Under Florida Statutes § 440.39, your attorney negotiates the workers' compensation insurance company lien on that settlement. Independent contractors generally rely on third party claims and commercial or delivery endorsed auto policies.",
  },
];

export const pedestrianAccidentsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: pageMetadata.title,
      description: pageMetadata.description,
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.carterinjurylaw.com/#website",
        url: "https://www.carterinjurylaw.com",
        name: "Carter Injury Law",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `https://www.carterinjurylaw.com${pedestrianAccidentImages.hero.src}`,
        contentUrl: `https://www.carterinjurylaw.com${pedestrianAccidentImages.hero.src}`,
        width: pedestrianAccidentImages.hero.width,
        height: pedestrianAccidentImages.hero.height,
        name: pedestrianAccidentImages.hero.title,
        caption: pedestrianAccidentImages.hero.alt,
        description: pedestrianAccidentImages.hero.description,
      },
      image: Object.values(pedestrianAccidentImages).map((img) => ({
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
          name: "Pedestrian Accident Claims",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "LegalService",
      "@id": `${canonicalUrl}#legalservice`,
      name: "Carter Injury Law, PA — Pedestrian Accident Claims",
      url: canonicalUrl,
      description: pageMetadata.description,
      telephone: "+1-813-922-0228",
      priceRange: "Free Consultation / Contingency Fee",
      image: `https://www.carterinjurylaw.com${pedestrianAccidentImages.hero.src}`,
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
