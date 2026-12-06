export const canonicalUrl =
  "https://www.carterinjurylaw.com/areas-of-practice/uber-lyft-ridesharing-accidents";

export const pageMetadata = {
  title: "Uber & Lyft Accident Claims | Carter Injury Law",
  description:
    "Carter Injury Law handles Uber and Lyft accident claims, addressing driver liability, rideshare insurance coverage and injury-related losses.",
};

export interface ImageMeta {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly title: string;
  readonly description: string;
}

export const uberLyftAccidentImages = {
  hero: {
    src: "/assets/areas-of-practice/uber-lyft-ridesharing-accidents/uber-lyft-rideshare-accident-claims-tampa-fl.webp",
    width: 900,
    height: 459,
    alt: "Rideshare driver checking a smartphone app while approaching a busy palm-lined Tampa intersection at dusk",
    title: "Uber & Lyft Accident Claims in Tampa | Carter Injury Law",
    description:
      "Driver glancing at a smartphone app in Tampa traffic illustrating rideshare distraction, app-status insurance tiers, and Florida Uber and Lyft accident claims.",
  },
  passenger: {
    src: "/assets/areas-of-practice/uber-lyft-ridesharing-accidents/tampa-rideshare-passenger-pickup-drop-off-claim.webp",
    width: 725,
    height: 438,
    alt: "Passenger holding a smartphone and travel bag while exiting a white rideshare vehicle curbside",
    title: "Passenger Safety and Steps After a Tampa Rideshare Accident",
    description:
      "Passenger exiting a rideshare vehicle while checking trip details on a smartphone, highlighting boarding and exiting coverage under Florida Statute 627.748.",
  },
  investigation: {
    src: "/assets/areas-of-practice/uber-lyft-ridesharing-accidents/uber-lyft-app-trip-records-evidence-investigation.webp",
    width: 960,
    height: 536,
    alt: "Tampa intersection traffic surveillance camera, digital call logs, and GPS route evidence overlay next to a driver holding a smartphone",
    title: "Investigating Uber and Lyft Digital Trip Records and Surveillance Evidence",
    description:
      "Traffic camera footage, GPS tracking, and call log evidence demonstrating how Carter Injury Law establishes app status and liability in rideshare claims.",
  },
  whyChoose: {
    src: "/assets/areas-of-practice/uber-lyft-ridesharing-accidents/david-carter-tampa-uber-lyft-accident-consultation.webp",
    width: 800,
    height: 800,
    alt: "Attorney David Carter reviewing a personal injury case file during a consultation at Carter Injury Law",
    title: "Why Choose Carter Injury Law for Your Uber or Lyft Accident Claim",
    description:
      "Attorney David Carter of Carter Injury Law providing direct attorney oversight for injured rideshare passengers and motorists across Tampa.",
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
    heading: "App Activity Can Determine Which Insurance Policy Applies",
    body: "Rideshare crashes follow a tiered insurance structure rather than a single auto policy. Whether the driver was logged off, waiting for a request, heading to pick up a rider or transporting you changes the available coverage limits drastically. Your attorney secures the exact time stamps needed to prove which policy tier governs your claim.",
  },
  {
    heading:
      "Multiple Insurance Companies May Dispute Responsibility for the Same Collision",
    body: "Standard car wrecks usually involve two auto policies, whereas rideshare collisions can pull in three or more insurance companies at once. A driver's personal auto insurance company, the rideshare corporate insurance company and another motorist's insurance company often argue over who must pay first. Legal representation stops those delay tactics and forces each insurance company to honor its contractual obligations.",
  },
  {
    heading: "Digital Trip Records Can Become Important Evidence in a Claim",
    body: "Uber and lyft maintain electronic logs that record vehicle speed, GPS coordinates, route changes and exact pickup or drop off times. Companies do not hold every piece of raw telematics data forever. Swift legal intervention through formal preservation letters protects that digital proof before it disappears.",
  },
  {
    heading: "Corporate Insurance Requirements Create Additional Claim Procedures",
    body: "Commercial carriers hired by transportation network companies handle claims far differently than local personal auto adjusters. Adjusters for corporate policies routinely request recorded statements, scrutinize medical timelines and look for technical gaps in app logs. A dedicated attorney manages all corporate correspondence so your words are never used to undervalue your injuries.",
  },
];

export const accidentTypesItems: readonly SectionItem[] = [
  {
    heading: "Passenger Injuries During an Active Uber or Lyft Trip",
    body: "Riders sitting in the backseat almost never contribute to a crash, yet they frequently suffer severe trauma. You deserve a clear path to recovery whether your own driver caused the wreck or another vehicle slammed into your rideshare car.",
  },
  {
    heading: "Collisions Involving Drivers Waiting for Ride Requests",
    body: "Drivers who stay logged into the app while cruising Tampa neighborhoods often divide their attention between traffic and incoming trip alerts. When a waiting driver causes a wreck, your attorney must verify app status to unlock the mandatory interim liability policy.",
  },
  {
    heading: "Crashes Caused by Rideshare Vehicles Entering or Leaving Pickup Zones",
    body: "Busy pickup corridors near Tampa International Airport, downtown hotels, Benchmark International Arena, formerly Amalie Arena and Ybor City create chaotic traffic flow. Sudden stops, illegal U turns and abrupt pulls into active travel lanes frequently trigger rear end and sideswipe impacts.",
  },
  {
    heading: "Accidents Involving Other Motorists and Occupied Rideshare Cars",
    body: "Commuters traveling along Interstate 275, Interstate 4 or Dale Mabry Highway can suffer life altering injuries when an occupied Uber or Lyft vehicle strikes them. Our firm represents outside drivers and passengers hit by negligent rideshare operators just as aggressively as we represent paying riders.",
  },
  {
    heading: "Pedestrian and Cyclist Collisions Involving Uber or Lyft Drivers",
    body: "Foot traffic and bicycles crowd Bayshore Boulevard, the Tampa Riverwalk and crossings near the University of South Florida. Drivers hunting for street addresses or watching smartphone screens often miss people in crosswalks and bike lanes.",
  },
  {
    heading: "Multi Vehicle Crashes Involving Several Rideshare Participants",
    body: "Chain reaction wrecks on congested Hillsborough County highways sometimes involve multiple motorists alongside an active rideshare vehicle. Determining fault across several drivers requires thorough accident reconstruction and careful review of every involved policy.",
  },
  {
    heading: "Fatal Accidents During App Based Passenger Transportation",
    body: "Tragic collisions leave families grieving while facing sudden funeral bills and lost household income. Our team guides surviving relatives and the estate's personal representative through Florida's wrongful death process with compassion and steady legal focus.",
  },
];

export const commonCausesItems: readonly SectionItem[] = [
  {
    heading: "Navigation Errors Around Unfamiliar Tampa Streets",
    body: "Drivers frequently travel outside their home neighborhoods to chase high demand areas. Unfamiliar one way streets in downtown Tampa and confusing interstate interchanges lead to sudden wrong turns and erratic braking.",
  },
  {
    heading: "Unsafe Passenger Pickup and Drop Off Maneuvers",
    body: "Rideshare operators sometimes stop in active traffic lanes, block bike paths or double park outside restaurants to save a few seconds. Those shortcuts force approaching cars to swerve and expose exiting passengers to oncoming traffic.",
  },
  {
    heading: "Driver Distraction From Incoming Ride Notifications",
    body: "Uber and Lyft apps send audio chimes and screen prompts while the vehicle is still moving. A quick glance down to accept the next fare, read a rider's text or tap a navigation update takes a driver's eyes off the road at critical moments.",
  },
  {
    heading: "Fatigue From Extended Driving and Back to Back Trip Requests",
    body: "Many drivers work long shifts on top of other jobs or stay awake through overnight weekend surges around SoHo and the Channel District. Exhaustion slows reaction times and impairs judgment much like alcohol impairment.",
  },
  {
    heading: "Sudden Lane Changes to Reach a Passenger's Location",
    body: "Riders occasionally drop a map pin on the wrong side of a divided road like Kennedy Boulevard or Fowler Avenue. Drivers who cut across multiple lanes at the last second to reach that pin put everyone nearby in danger.",
  },
  {
    heading: "Speeding to Meet Estimated Arrival Times",
    body: "Rideshare earnings depend on completing as many trips as possible each hour. Pressure to beat estimated arrival clocks and preserve high star ratings pushes some drivers to exceed speed limits and roll through yellow lights.",
  },
  {
    heading: "Inadequate Vehicle Maintenance Between Passenger Trips",
    body: "Personal cars used for full time rideshare work accumulate heavy mileage quickly. Worn brake pads, bald tires and neglected suspension components can fail without warning when a driver has to stop suddenly.",
  },
];

export const commonInjuriesItems: readonly SectionItem[] = [
  {
    heading: "Head Trauma From Window, Door Pillar and Headrest Impacts",
    body: "Unexpected side or rear impacts often throw riders against side glass, door pillars or front headrests. Concussions and traumatic brain injuries can disrupt memory, balance and concentration for months or years.",
  },
  {
    heading: "Cervical Spine Damage and Whiplash Related Conditions",
    body: "Violent forward and backward snapping forces strain neck muscles, tear ligaments and herniate cervical discs. Nerve compression from spinal trauma frequently radiates numbness and sharp pain into the shoulders and arms.",
  },
  {
    heading: "Rib Fractures and Chest Injuries From Seat Belt Compression",
    body: "Restraint systems save lives during high speed crashes, yet the sudden locking force across the torso can crack ribs, bruise the sternum or injure underlying lung tissue.",
  },
  {
    heading: "Knee, Hip and Pelvic Injuries From Cabin Intrusion",
    body: "Tight backseat legroom leaves very little buffer when a collision crumples the frame or pushes the front seat backward. Passengers routinely suffer shattered kneecaps, hip dislocations and pelvic fractures that require surgical repair.",
  },
  {
    heading: "Facial Injuries Caused by Airbag Deployment",
    body: "High velocity airbag inflation and shattered safety glass can cause orbital fractures, broken noses, dental trauma and painful skin burns across the face and neck.",
  },
  {
    heading: "Internal Injuries That Require Delayed Medical Diagnosis",
    body: "Adrenaline surges right after a crash and masks deep pain. Internal bleeding, spleen damage or liver bruising may not produce obvious symptoms until hours later, making prompt emergency evaluation vital.",
  },
  {
    heading: "Chronic Pain and Long Term Physical Limitations",
    body: "Severe orthopedic and neurological damage often lingers long after initial hospital discharge. Ongoing stiffness, nerve pain and restricted mobility can alter how you work, sleep and care for your family.",
  },
];

export const whatToDoItems: readonly SectionItem[] = [
  {
    heading: "Report the Collision Through the Appropriate Emergency Channels",
    body: "Call 911 immediately so local law enforcement or the Florida Highway Patrol creates an official crash report and paramedics check everyone for hidden injuries. Once you are safe, submit an incident notice inside the Uber or Lyft app so the platform records the event right away.",
  },
  {
    heading: "Save the Trip Receipt and Ride Confirmation Details",
    body: "Download or forward your electronic trip receipt to a secure email folder. Under Florida Statute 627.748, transportation network companies must issue an electronic receipt showing the origin, destination, total time, distance and fare. That document anchors your claim to a verified trip.",
  },
  {
    heading: "Capture Screenshots of the Driver Profile and Trip Status",
    body: "Take clear screenshots of your app screen showing the active route, driver name, profile photo, vehicle model and license plate number. App interfaces refresh quickly after a crash or cancellation, so early captures preserve details you might lose later.",
  },
  {
    heading: "Obtain Insurance and Vehicle Information From All Involved Drivers",
    body: "Exchange names, phone numbers, driver license details and insurance policy numbers with every driver involved in the wreck. Under Florida Statute 627.748, you can also ask the rideshare driver to disclose their active app status and commercial insurance coverage at the scene.",
  },
  {
    heading: "Preserve Passenger Communications and Pickup Location Details",
    body: "Keep every in app message exchanged with your driver along with the exact pickup pin address. Text logs can help confirm where the driver was supposed to stop and whether unsafe maneuvers occurred.",
  },
  {
    heading: "Keep Medical Bills and Records of Missed Work",
    body: "Seek a formal medical evaluation within 14 days of the uber & lyft accident so you do not lose personal injury protection benefits, and store all emergency room discharge papers, imaging invoices, prescription receipts and physical therapy notes in one place. Ask your employer for written verification of every missed shift or reduced work schedule caused by your injuries.",
  },
  {
    heading: "Avoid Deleting App Notifications and Accident Related Messages",
    body: "Save all automated emails, safety check alerts and customer support tickets that uber or lyft send after the accident. Even brief messages from corporate support teams can help establish notice and trip timelines.",
  },
];

export const insuranceCoverageItems: readonly SectionItem[] = [
  {
    heading: "Personal Auto Insurance When the Driver Is Offline",
    body: "When a rideshare driver closes the app and drives for personal errands, uber and lyft provide zero coverage. Only the driver's personal Florida auto insurance policy applies to a wreck during this offline stage.",
  },
  {
    heading: "Limited Liability Coverage During the App On Waiting Period",
    body: "Once a driver logs into the digital network and waits for a ride request, Florida Statute 627.748 requires primary automobile liability coverage of at least $50,000 for death and bodily injury per person, $100,000 per incident and $25,000 for property damage. Personal injury protection and uninsured motorist rules also apply during this period.",
  },
  {
    heading: "Higher Insurance Limits After a Ride Request Is Accepted",
    body: "Coverage expands sharply the moment a driver accepts your trip request and heads toward your pickup spot. Florida law mandates at least $1 million in primary automobile liability coverage for death, bodily injury and property damage throughout this en route phase.",
  },
  {
    heading: "Primary Coverage During Passenger Transportation",
    body: "That same $1 million primary liability policy remains active from the moment the driver accepts your request until the last requesting rider departs from the vehicle at the destination. This commercial coverage applies to injured passengers, pedestrians, cyclists and other motorists harmed by the rideshare driver's negligence.",
  },
  {
    heading: "Personal Injury Protection and Uninsured Motorist Coverage",
    body: "Florida operates under a no fault framework, meaning your own Personal Injury Protection policy typically pays initial medical expenses if you own a vehicle or live with a relative who does. Because Florida Statute 627.727 allows rideshare companies to reject commercial uninsured motorist coverage in writing and Florida Statute 627.748 ties active ride PIP rules to exempt limousine standards, injured riders struck by an uninsured or hit and run driver usually rely on their own personal or household auto policies for PIP and uninsured motorist benefits.",
  },
  {
    heading:
      "Insurance Responsibility When a Driver's Personal Policy Excludes Rideshare Activity",
    body: "Under Florida Statute 627.748, personal auto insurance companies have the explicit right to exclude all coverage while a policyholder drives for a transportation network company. When a personal policy excludes rideshare driving, the rideshare company's commercial policy must provide coverage from the first dollar and cannot delay your claim by waiting for the personal auto insurance company to issue a formal denial first.",
  },
  {
    heading: "Coverage Disputes Between Rideshare and Third Party Insurance Companies",
    body: "Insurance companies frequently clash over exact timestamps when a wreck happens seconds before a ride is accepted or right after a drop off. A skilled lawyer audits server logs against emergency dispatch records to prove which insurance company owes primary coverage.",
  },
];

export const liabilityItems: readonly SectionItem[] = [
  {
    heading: "Uber or Lyft Drivers Responsible for Negligent Driving",
    body: "Drivers who speed, run red lights, drive impaired or stare at their phones bear direct personal responsibility for the harm they cause. Their negligence triggers claims against the applicable personal or commercial liability policies.",
  },
  {
    heading: "Other Motorists Whose Actions Contribute to the Collision",
    body: "Another driver who rear ends your rideshare vehicle or turns across its path may hold full or partial legal fault. Your claim can target that third party motorist's bodily injury policy alongside available underinsured motorist benefits.",
  },
  {
    heading: "Vehicle Owners Who Permit Unsafe Vehicle Operation",
    body: "Under Florida's dangerous instrumentality doctrine, a private vehicle owner such as a relative who voluntarily lets someone drive their car can be held vicariously liable for negligent driving even without prior knowledge that the operator would be careless, subject to statutory caps. Separate negligent entrustment claims apply when an owner knowingly gives a car to an unfit driver, whereas commercial rental or fleet companies are shielded from strict vicarious owner liability by the federal Graves Amendment unless they commit independent negligence such as faulty maintenance.",
  },
  {
    heading: "Rideshare Companies and Their Potential Statutory Responsibilities",
    body: "Florida Statute 627.748 broadly shields transportation network companies from general law liability arising from operating the digital network when they meet statutory obligations, commit no statutory negligence or criminal wrongdoing and do not own or lease the vehicle. Uber and Lyft can still face direct corporate liability if they fail to conduct required criminal and driving background checks or keep a disqualified driver on the platform.",
  },
  {
    heading: "Vehicle Manufacturers and Suppliers in Defect Related Crashes",
    body: "Faulty braking systems, defective tires or malfunctioning airbags can turn a minor fender bender into a catastrophic wreck. Product liability claims hold parts suppliers and automakers accountable for dangerous design or manufacturing flaws.",
  },
  {
    heading: "Maintenance Providers Responsible for Preventable Mechanical Failures",
    body: "Auto repair shops that install incorrect parts, leave lug nuts loose or miss obvious brake wear during an inspection may share liability when mechanical failure triggers a crash.",
  },
];

export const contractorStatusItems: readonly SectionItem[] = [
  {
    heading: "Florida's Statutory Classification of Transportation Network Drivers",
    body: "Florida Statute 627.748 explicitly classifies rideshare drivers as independent contractors rather than employees as long as the company and driver satisfy specific statutory conditions.",
  },
  {
    heading: "Written Independent Contractor Agreements and Platform Conditions",
    body: "To maintain contractor status under Florida law, the transportation network company and driver must agree in writing that the driver operates as an independent contractor. The platform also cannot unilaterally dictate specific work hours or restrict the driver from working other jobs.",
  },
  {
    heading: "Driver Scheduling Freedom and the Use of Multiple Rideshare Apps",
    body: "Drivers choose when to log in, which trips to accept and whether to run both Uber and Lyft simultaneously on the same phone. Courts point to that scheduling autonomy when upholding independent contractor classification.",
  },
  {
    heading: "Differences Between Employment Status and Insurance Responsibility",
    body: "Independent contractor status does not let Uber or Lyft walk away from crash victims. Regardless of how a driver is classified for tax or employment purposes, Florida Statute 627.748 still obligates the company to maintain up to $1 million in primary commercial liability coverage during active rides.",
  },
  {
    heading: "Potential Liability Beyond the Driver's Employment Classification",
    body: "Florida Statute 627.748 shields rideshare platforms from general law liability connected to the digital network when they fulfill every statutory requirement, commit no criminal wrongdoing and do not own or lease the car. Direct claims remain viable if the company violated mandatory background screening rules or ignored statutory suspension duties after a zero tolerance drug or alcohol complaint.",
  },
];

export const compensationItems: readonly SectionItem[] = [
  {
    heading: "Medical Expenses From Emergency Care Through Long Term Treatment",
    body: "You can seek reimbursement for ambulance transport, emergency room stabilization, diagnostic scans, surgeries, hospital stays, prescription drugs and physical rehabilitation, subject to Florida Statute 768.0427 rules that benchmark unpaid medical bills against health insurance rates, 120% of Medicare or 17% of Medicaid. Claims also account for projected future surgeries, injections or assistive equipment your doctors anticipate.",
  },
  {
    heading: "Income Lost During Recovery and Reduced Future Earning Ability",
    body: "Serious injuries pull you away from work while household bills keep arriving. Recoverable economic damages cover missed wages, lost business revenue, used sick leave and diminished future earning capacity if permanent limitations keep you from returning to your career.",
  },
  {
    heading: "Physical Discomfort and Emotional Consequences of the Collision",
    body: "Florida law recognizes that crash trauma extends well beyond medical invoices once an injury meets the serious injury threshold under Florida Statute 627.737. When you prove a permanent injury, significant and permanent loss of an important bodily function or significant and permanent scarring, noneconomic compensation addresses daily physical pain, anxiety, sleep disruption and emotional distress.",
  },
  {
    heading: "Permanent Physical Impairments and Visible Scarring",
    body: "Injuries that leave permanent nerve damage, restricted joint movement or noticeable surgical scars alter how you experience daily life. Full valuation accounts for the lifelong weight of those permanent changes.",
  },
  {
    heading: "Loss of Independence and Changes to Everyday Activities",
    body: "Severe mobility restrictions can keep you from driving, exercising, playing with your children or handling basic home routines. Detailed records of those personal losses help demonstrate the true human cost of the crash.",
  },
  {
    heading: "Wrongful Death Compensation for Qualifying Surviving Family Members",
    body: "Under the Florida Wrongful Death Act in Florida Statutes 768.16 through 768.26, the decedent's personal representative files suit on behalf of the estate and eligible survivors. Recoverable damages include funeral and burial costs, lost financial support, lost household services and compensation for the loss of companionship and guidance.",
  },
];

export const floridaLawsItems: readonly SectionItem[] = [
  {
    heading: "Florida Statute 627.748 and Transportation Network Company Requirements",
    body: "Florida Statute 627.748 governs every aspect of Uber and Lyft operations statewide, establishing uniform rules for tiered commercial insurance, driver background screening, electronic trip receipts and record retention.",
  },
  {
    heading: "Florida's Two Year Negligence Claim Filing Deadline",
    body: "Under Florida Statute 95.11, injured victims generally have two years from the date of a negligence crash to file a civil lawsuit. Wrongful death claims also follow a two year filing window starting on the date of death. Failure to file before this strict deadline almost always bars financial recovery permanently.",
  },
  {
    heading: "Modified Comparative Negligence Under Florida Statute 768.81",
    body: "Florida applies a modified comparative negligence standard. Any injured party found more than 50% responsible for causing their own harm cannot recover damages. If a claimant is 50% or less at fault, their compensation drops by their assigned percentage of fault.",
  },
  {
    heading: "Florida's Personal Injury Protection Rules and Medical Benefit Requirements",
    body: "Florida Statute 627.736 requires injured motorists and qualifying passengers to receive initial medical care within 14 days of a crash to open Personal Injury Protection benefits. PIP generally covers 80% of reasonable medical expenses and 60% of lost wages up to $10,000 when a provider diagnoses an emergency medical condition, or up to $2,500 without an emergency medical condition finding.",
    links: [
      {
        text: "Personal Injury Protection benefits",
        href: "/tampa-personal-injury-lawyers-firm",
      },
    ],
  },
  {
    heading: "Accident Reporting Requirements Under Florida Statute 316.066",
    body: "Law enforcement officers must file a Florida Traffic Crash Report Long Form whenever a crash involves death, personal injury, complaints of pain or discomfort, DUI, hit and run, a commercial vehicle or a car disabled enough to require a tow truck. That official report creates a baseline factual record for insurance claims.",
  },
  {
    heading: "Evidence and Liability Considerations in Multi Vehicle Collisions",
    body: "Florida Statute 768.81 uses proportionate liability in negligence lawsuits, meaning each responsible party pays only their proven percentage of total damages. Clear physical and digital proof is essential so an at fault driver cannot shift blame onto an empty chair or an underinsured motorist.",
  },
];

export const investigatingItems: readonly SectionItem[] = [
  {
    heading: "Establishing the Driver's App Status at the Exact Time of Impact",
    body: "We line up 911 call logs, crash report timestamps, cell tower records and passenger screenshots to pinpoint the exact second of impact. That precision proves whether the driver was waiting for a fare or actively engaged in a prearranged trip.",
  },
  {
    heading: "Requesting Trip Histories and Platform Generated Records",
    body: "Our legal team issues prompt preservation demands to uber, lyft and involved insurance companies so electronic ride logs, dispatch histories and driver qualification files remain intact for inspection.",
  },
  {
    heading: "Comparing Driver Statements With Digital Route Information",
    body: "Drivers sometimes downplay their speed or deny being on an active trip when speaking to police at the scene. Cross checks against GPS breadcrumbs and trip receipts expose those contradictions quickly.",
  },
  {
    heading: "Identifying Applicable Policies and Available Insurance Limits",
    body: "We audit every potential layer of coverage, including the rideshare commercial policy, third party bodily injury policies, personal auto policies and household uninsured motorist benefits, so no valid source of recovery goes untouched.",
  },
  {
    heading: "Evaluating Crash Evidence and Independent Witness Accounts",
    body: "Our investigators gather traffic camera video, nearby business surveillance footage, vehicle event data and unbiased eyewitness interviews to build an objective timeline of how the collision happened.",
  },
  {
    heading: "Documenting the Financial and Personal Consequences of Your Injuries",
    body: "We coordinate directly with your treating physicians, collect itemized medical billing and consult life care or vocational specialists when serious injuries threaten your long term independence.",
  },
  {
    heading: "Preparing the Claim for Negotiation or Court Proceedings",
    body: "Every file at Carter Injury Law is assembled with trial readiness in mind. When insurance companies see organized evidence and a firm willing to argue before a Hillsborough County jury, settlement negotiations shift in your favor.",
  },
];

export const whyChooseItems: readonly SectionItem[] = [
  {
    heading: "Focus on the Insurance Complexities of Rideshare Collisions",
    body: "Our attorneys understand how transportation network company policies interact with Florida's no fault rules and personal policy exclusions. You gain a team that knows exactly where commercial insurance companies hide behind technicalities.",
  },
  {
    heading: "Attorney Led Review of Driver and Platform Responsibilities",
    body: "Founder David Carter graduated cum laude from Florida State University College of Law with a Business Law Certificate and holds Florida Bar Number 120889. Every rideshare case receives direct attorney oversight rather than being handed off to a call center or high volume assembly line.",
  },
  {
    heading: "Published Case Outcomes Reflecting the Firm's Litigation Experience",
    body: "Results show how a firm performs when an insurance company refuses to be fair. David Carter secured a $400,000 gross settlement before fees and costs for an injured client hit by a large RV, covering every medical bill in full, and also achieved a full policy limit recovery in a rear end collision. Past results depend on the specific facts of each case and do not guarantee a similar outcome.",
  },
  {
    heading: "Personalized Attention to the Financial Impact of Your Accident",
    body: "We take time to understand how your injuries disrupt your job, family duties and daily routine. As past client Justin Levy shared, David Carter made him feel like a priority throughout the case and refused to settle for less.",
  },
  {
    heading: "A Tampa Presence With Knowledge of Local Accident Claims",
    body: "Our Tampa office sits minutes from downtown corridors, local hospitals and Hillsborough County courthouses. That local grounding helps us investigate crash scenes promptly and anticipate how area defense teams operate.",
  },
  {
    heading: "Contingency Based Fees With No Upfront Attorney Costs",
    body: "Carter Injury Law advances litigation costs and charges no attorney fees or costs unless we recover compensation for you. When we obtain a recovery, attorney fees and advanced litigation expenses are deducted from the proceeds, so you never risk your personal savings upfront.",
  },
];

export const faqs: readonly SectionItem[] = [
  {
    heading:
      "What Happens if My Uber Driver Cancels the Trip Immediately After an Accident?",
    body: "A driver cannot erase the $1 million commercial policy by tapping cancel after a collision. Server logs, your ride confirmation and 911 timestamps still prove the crash happened during an active trip, so take screenshots and contact us right away.",
  },
  {
    heading:
      "Can I Pursue Compensation if I Was Injured While Getting Into or Out of an Uber?",
    body: "Yes, you can pursue compensation if driver negligence caused your injury while boarding or exiting the vehicle. Under Florida Statute 627.748, a prearranged ride runs from the moment the driver accepts your request until the last requesting rider departs from the vehicle, though insurance companies often dispute boarding and exiting claims without strong evidence.",
  },
  {
    heading:
      "Does Uber or Lyft Have to Disclose Its Driver's Trip Records After a Crash?",
    body: "Under Florida Statute 627.748, rideshare companies must retain trip records for at least one year and disclose during a claims investigation the exact times the driver logged on and off the app within 12 hours before and 12 hours after the crash. Platforms rarely release full GPS and dispatch logs voluntarily, so an attorney uses preservation notices and civil subpoenas to obtain them.",
  },
];

export const uberLyftAccidentsJsonLd = {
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
        url: `https://www.carterinjurylaw.com${uberLyftAccidentImages.hero.src}`,
        contentUrl: `https://www.carterinjurylaw.com${uberLyftAccidentImages.hero.src}`,
        width: uberLyftAccidentImages.hero.width,
        height: uberLyftAccidentImages.hero.height,
        name: uberLyftAccidentImages.hero.title,
        caption: uberLyftAccidentImages.hero.alt,
        description: uberLyftAccidentImages.hero.description,
      },
      image: Object.values(uberLyftAccidentImages).map((img) => ({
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
          name: "Uber and Lyft Accident Claims",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "LegalService",
      "@id": `${canonicalUrl}#legalservice`,
      name: "Carter Injury Law, PA — Uber and Lyft Accident Claims",
      url: canonicalUrl,
      description: pageMetadata.description,
      telephone: "+1-813-922-0228",
      priceRange: "Free Consultation / Contingency Fee",
      image: `https://www.carterinjurylaw.com${uberLyftAccidentImages.hero.src}`,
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
