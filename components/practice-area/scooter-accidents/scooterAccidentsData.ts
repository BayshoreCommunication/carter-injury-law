export const canonicalUrl =
  "https://www.carterinjurylaw.com/areas-of-practice/scooter-accidents";

export const pageMetadata = {
  title: "Scooter Accident Claims in Tampa | No win, no fee.",
  description:
    "Carter Injury Law handles scooter accident claims in Tampa, addressing third-party liability, insurance coverage and lost wages.",
};

export interface ImageMeta {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly title: string;
  readonly description: string;
}

export const scooterAccidentImages = {
  hero: {
    src: "/assets/areas-of-practice/scooter-accidents/scooter-accident-claims-tampa-florida-carter-law.webp",
    width: 752,
    height: 574,
    alt: "Police officer documenting a Florida roadway crash scene beside a downed electric scooter, helmet, backpack, and a damaged silver sedan on a palm-lined street",
    title: "Scooter Accident Claims in Tampa | Carter Injury Law",
    description:
      "Law enforcement investigating a collision between a passenger sedan and an electric scooter on a Florida street, illustrating Tampa scooter accident claims handled by Carter Injury Law.",
  },
  hazards: {
    src: "/assets/areas-of-practice/scooter-accidents/tampa-electric-scooter-bike-lane-car-door-hazard.webp",
    width: 760,
    height: 567,
    alt: "Unbranded standing electric scooter in a palm-lined Tampa street bike lane near a parked car door opening into the rider path beside uneven pavement seams and a storm drain grate",
    title: "Common Urban Electric Scooter Road and Dooring Hazards in Tampa",
    description:
      "Downtown Tampa street bike lane illustrating common scooter crash hazards including opening car doors, pavement seams, and roadway drainage grates.",
  },
  investigation: {
    src: "/assets/areas-of-practice/scooter-accidents/florida-scooter-accident-crash-report-investigation.webp",
    width: 750,
    height: 572,
    alt: "Personal injury attorney reviewing a Florida Traffic Crash Report, insurance documents, and a Florida map during a scooter accident claim investigation",
    title: "Investigating Florida Scooter Accident Claims and Crash Reports",
    description:
      "Attorney examining a Florida Traffic Crash Report, fleet records, and policy documents to establish liability in a Tampa scooter accident injury claim.",
  },
  whyChoose: {
    src: "/assets/areas-of-practice/scooter-accidents/david-carter-tampa-scooter-accident-consultation.webp",
    width: 800,
    height: 800,
    alt: "Attorney David Carter reviewing a personal injury case file during a consultation at Carter Injury Law",
    title: "Why Choose Carter Injury Law for Your Tampa Scooter Accident Claim",
    description:
      "Founding attorney David Carter of Carter Injury Law providing direct legal representation for injured scooter riders across Tampa and Largo.",
  },
} as const satisfies Record<string, ImageMeta>;

export interface InlineLink {
  readonly text: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface SectionItem {
  readonly heading: string;
  readonly body: string;
  readonly links?: readonly InlineLink[];
}

export const legalServicesItems: readonly SectionItem[] = [
  {
    heading: "One Collision Can Involve Several Different Legal Claims",
    body: "Scooter crashes rarely happen because of one simple driving mistake. A single wreck can create separate claims against careless motorists, scooter makers, property owners and rental operators. Each party owes distinct legal duties and carries separate insurance policies. Identifying every party's exact mistake stops each insurance company from blaming someone else. Our firm maps every safety failure so you can pursue all available paths to financial recovery.",
  },
  {
    heading: "The Scooter May Hold Critical Evidence of the Crash",
    body: "The wrecked scooter itself often reveals how your crash happened. Frame cracks, thin brake pads, loose steering stems and wire burns prove hidden mechanical failures. Repairing or throwing away the scooter destroys physical proof before experts inspect it. Independent engineers examine the broken hardware to document exact equipment defects.",
  },
  {
    heading: "Rental Platforms Create Evidence Outside Traditional Accident Reports",
    body: "Standard Tampa Police Department crash reports rarely include digital fleet records. Rental apps store trip histories, QR code scans, GPS paths and sudden error alerts. Fleet companies also hold internal crash logs and prior rider complaints about faulty scooters. Operators routinely erase electronic records unless your lawyer demands immediate preservation.",
  },
];

export const accidentTypesItems: readonly SectionItem[] = [
  {
    heading: "Standing Electric Scooter Falls and Roadway Collisions",
    body: "Small wheels and high balance points make standing electric scooters unstable over abrupt street hazards. Uneven pavement, sudden stops and slick tires regularly throw riders over the handlebars. Riders also suffer severe crashes with passenger cars, delivery vans and bicycles sharing narrow lanes. Steering, braking or restrict failures turn ordinary trips into serious wrecks.",
  },
  {
    heading: "Seated Motor Scooter Collisions With Passenger Vehicles",
    body: "Seated motor scooters reach higher speeds than standing models, yet drivers often miss their narrow frames. Side crashes occur when cars exit parking lots or cross busy intersections without looking. Tailgating drivers also cause violent rear crashes because scooters stop faster than heavy cars.",
  },
  {
    heading: "Moped Crashes Involving Roadway Traffic",
    body: "Moped riders share Tampa avenues and neighborhood roads directly with fast traffic. Impatient drivers crowd mopeds during unsafe passes, sudden lane changes and rushed turns. Moped claims also raise strict legal questions about vehicle rules, licensing, registration and mandatory insurance coverage.",
  },
  {
    heading: "Shared Rental Electric Scooter Incidents",
    body: "Visitors and downtown commuters unlock shared electric scooters daily through apps like Lime and Spin. Constant public use wears down brakes, tires and folding stems across busy rental fleets. Poor fleet upkeep, faulty units and careless sidewalk placement regularly injure riders and people walking nearby.",
  },
];

export const commonCausesItems: readonly SectionItem[] = [
  {
    heading: "Car Doors Opening Into an Approaching Scooter",
    body: "Drivers in parked cars often swing doors open without checking mirrors for approaching riders. Riders hit the open metal door directly or swerve suddenly into moving traffic lanes.",
  },
  {
    heading: "Vehicles Turning Left Across the Rider's Path",
    body: "Drivers turning left at busy Tampa intersections frequently misjudge an oncoming scooter's true speed. A sudden turn across your lane leaves almost zero space for safe braking.",
  },
  {
    heading: "Insufficient Clearance During Vehicle Overtaking",
    body: "Impatient motorists squeeze past scooters in tight lanes without leaving safe side room. Side mirrors clip handlebars, or passing wind gusts push lightweight scooters toward the curb.",
  },
  {
    heading: "Scooter Wheels Catching Pavement Seams and Drain Grates",
    body: "Narrow scooter tires drop straight into pavement seams, deep potholes and metal drain grates. Once a front wheel jams inside a gap, forward speed throws the rider onto the street.",
  },
  {
    heading: "Sudden Acceleration and Unexpected Brake Response",
    body: "Sticky throttles surge forward without warning, while faulty front brakes pitch riders onto the road. Software errors and loose control cables disrupt speed during ordinary downtown turns.",
  },
  {
    heading: "Rental Scooters Blocking Pedestrian Routes",
    body: "Fallen or scattered rental scooters block narrow sidewalks, building doors and accessibility ramps. People walking trip over metal decks, and passing riders crash while dodging cluttered paths.",
  },
  {
    heading: "Wet Road Surfaces and Reduced Tire Traction",
    body: "Sudden Florida rainstorms coat Hillsborough County streets with slick oil and standing water. Smooth scooter tires lose grip rapidly across wet paint lines, brick roads and steel plates.",
  },
  {
    heading: "Nighttime Visibility Problems Near Intersections",
    body: "Dim streetlights and weak scooter headlights hide riders from turning drivers after sunset. Glare from oncoming headlights further hides small scooters near crosswalks and driveway entrances.",
  },
];

export const commonInjuriesItems: readonly SectionItem[] = [
  {
    heading: "Head Impacts and Brain Injuries From Direct Road Contact",
    body: "Direct skull contact with concrete causes concussions, brain bleeds and lasting traumatic brain injuries. Even riders wearing helmets suffer memory and focus problems from violent twisting forces.",
  },
  {
    heading: "Facial Trauma, Dental Damage and Extensive Road Rash",
    body: "Forward falls frequently slam your chin, nose and jaw directly into rough asphalt. Broken teeth, facial bone fractures and deep skin scrapes often require reconstructive surgery.",
  },
  {
    heading: "Wrist, Elbow and Shoulder Fractures From Fall Impact",
    body: "Riders naturally stretch both hands forward to break a sudden fall onto concrete. That impact frequently breaks wrist bones, dislocates elbows and tears shoulder ligaments.",
  },
  {
    heading: "Knee, Ankle and Lower Leg Injuries From Scooter Ejection",
    body: "Heavy car bumpers and metal decks strike knees, shins and ankles during violent crashes. Ligament tears and crushed ankle joints often keep victims off their feet for months.",
  },
  {
    heading: "Spinal and Pelvic Injuries After Vehicle Collisions",
    body: "Passenger cars strike riders at hip height, breaking pelvic bones and compressing spinal discs. Severe spinal cord trauma can cause lasting nerve damage or partial paralysis.",
  },
  {
    heading: "Internal Trauma and Organ Damage",
    body: "Blunt force from handlebars or car hoods can rupture spleens, bruise lungs and trigger internal bleeding. Hidden organ injuries worsen rapidly without emergency hospital scans.",
  },
  {
    heading: "Electrical Burns and Battery Injuries",
    body: "Faulty lithium batteries overheat, leak harsh chemicals and catch fire near the rider's legs. Heat and chemical burns leave painful blisters and deep tissue damage.",
  },
  {
    heading: "Lasting Scarring, Chronic Pain and Emotional Trauma",
    body: "Deep road rash and surgical plates often leave permanent scars and daily joint stiffness. Many crash survivors also battle lasting anxiety, nightmares and fear of city streets.",
  },
];

export const whatToDoItems: readonly SectionItem[] = [
  {
    heading: "Move Away From Traffic and Contact Emergency Services",
    body: "Move yourself away from active traffic lanes if you can walk safely. Call 911 right away so paramedics check your injuries and officers secure the street. Request an official crash report from the Tampa Police Department or responding Hillsborough County deputies.",
  },
  {
    heading: "Record the Scooter's Identification and Rental Details",
    body: "Photograph the scooter's QR code, fleet number and frame label before leaving the scene. Save your rental app trip receipt, unlock time and ride confirmation screen. Take screenshots of any error alerts and customer support messages.",
  },
  {
    heading: "Photograph the Exact Surface Where the Collision Occurred",
    body: "Take clear photos of potholes, pavement seams, drain covers and nearby obstacles. Photograph the scooter's resting spot, broken parts and tire marks on the street. Note nearby businesses or buildings with exterior cameras that may hold crash video.",
  },
  {
    heading: "Keep the Damaged Scooter Available for Inspection",
    body: "Never repair, alter or throw away your personal scooter before an expert inspects it. Store your helmet, torn clothes and scuffed shoes in a safe place. Save every message from rental companies and repair shops.",
  },
  {
    heading: "Maintain a Record of Treatment and Recovery",
    body: "Gather every hospital report, scan result, prescription receipt and physical therapy record. Track missed workdays, daily pain levels and tasks you can no longer perform. Keep a folder documenting ongoing symptoms and future care plans from your doctors.",
  },
];

export const scooterLawsItems: readonly SectionItem[] = [
  {
    heading: "The Legal Definition of a Motorized Scooter Under Florida Statute 316.003",
    body: "Florida Statute 316.003 defines a motorized scooter as a device running on three wheels or fewer. The law covers units with or without seats that cannot exceed 20 miles per hour on level ground. That speed limit separates motorized scooters from mopeds, motorcycles and electric bicycles with working pedals. Your vehicle's exact motor specs determine which Florida traffic and insurance rules govern your claim.",
  },
  {
    heading: "Bicycle Traffic Rights Under Florida Statute 316.2128",
    body: "Florida Statute 316.2128 gives motorized scooter riders the same roadway rights and duties as bicyclists. State law exempts qualifying riders from vehicle registration, motor vehicle insurance and driver license rules. However, this statute lets local governments pass stricter city and county riding ordinances. City rules and rental app contracts can therefore set age or license standards beyond state exemptions.",
  },
  {
    heading: "Tampa Restrictions for Shared Electric Scooters",
    body: "The City of Tampa partners with Lime and Spin under its Shared Micromobility Program. City rules ban riding shared electric scooters along the Tampa Riverwalk, Bayshore Boulevard and 7th Avenue. Riders must park devices upright in marked corrals without blocking sidewalks or pedestrian paths. Tampa program rules and rental platforms also enforce specific age and driver license terms. Checking local zones before starting your ride protects both your safety and your legal claim.",
  },
  {
    heading: "Helmet, Passenger and Equipment Requirements",
    body: "Florida helmet rules depend on your age and whether the machine counts as a scooter, moped or motorcycle. Under Florida bicycle rules, riders under age 16 must wear an approved bicycle helmet. Standing electric scooters and shared rentals allow one rider and forbid extra passengers. Florida law also requires working brakes plus a front white light and rear red light after dark.",
  },
];

export const liabilityItems: readonly SectionItem[] = [
  {
    heading: "Motorists Who Enter a Scooter Rider's Travel Path",
    body: "Careless drivers bear direct fault when they turn across bike lanes or ignore approaching scooters. Motorists who open doors blindly or crowd riders while passing violate Florida roadway safety duties.",
  },
  {
    heading: "Fleet Operators That Release Unsafe Scooters Into Public Use",
    body: "Shared scooter companies owe riders and pedestrians a legal duty to provide safe equipment. Rental operators face liability when they ignore error reports or leave broken scooters on Tampa streets. Skipped inspections and poor upkeep expose riders to sudden mechanical failure.",
  },
  {
    heading: "Manufacturers Behind Unsafe Scooter Components",
    body: "Manufacturers answer for faulty brakes, weak tires, unstable steering stems and defective battery packs. Product liability claims also target flawed designs and missing safety warnings. Part suppliers and retail sellers can share legal faults across the product supply chain.",
  },
  {
    heading: "Property Managers Responsible for Hazardous Riding Areas",
    body: "Private property owners must keep parking lots, garages and private drives reasonably safe. Property managers face liability when they ignore cracked concrete, deep holes or hidden surface hazards. Businesses also owe clear safety duties when dangerous access paths injure lawful visitors.",
  },
  {
    heading: "Public Agencies Responsible for Defective Road Conditions",
    body: "Cities and counties maintain public roads, storm drains and municipal sidewalks. A government agency faces liability when neglected potholes or sunken grates cause a preventable crash. Claims against public agencies follow strict Florida notice rules that private property claims avoid.",
  },
];

export const rentalWaiversItems: readonly SectionItem[] = [
  {
    heading: "Electronic Acceptance Records and Ride Unlock Disclosures",
    body: "Rental apps require you to tap through long agreements before unlocking a scooter. Our scooter accident lawyer reviews your electronic consent records and every screen the app shows you. We check whether those hidden terms actually cover the specific hazard behind your crash.",
  },
  {
    heading: "Mobile App Safety Warnings and Malfunction Notifications",
    body: "Rental apps send alerts covering speed zones, restricted streets and hardware issues. We check whether the platform displayed accurate safety warnings before your ride began. Comparing app alerts against the scooter's physical condition often exposes gaps in company safety checks.",
  },
  {
    heading: "Previous Rider Complaints and Unresolved Fleet Defects",
    body: "Prior users frequently report loose stems, weak brakes and battery trouble inside the rental app. We demand fleet logs to uncover earlier complaints tied to your exact scooter or model. Renting out a unit after repeated safety warnings creates strong proof of corporate negligence.",
  },
  {
    heading: "Rental Waivers and Their Enforceability",
    body: "Digital waivers include broad release clauses claiming you accepted every riding risk. Florida law separates ordinary traffic risks from corporate negligence or dangerously defective machines. Tapping agree on a phone screen does not automatically end your right to seek compensation.",
  },
  {
    heading: "Responsibilities After a Rental Scooter Incident",
    body: "Fleet operators follow internal reporting steps once a rider reports a crash or hardware failure. We investigate how the company handled your report and preserved the faulty scooter. Our review also identifies commercial insurance coverage and contract duties governing your claim.",
  },
];

export const productLiabilityItems: readonly SectionItem[] = [
  {
    heading: "Brake Systems That Fail to Provide Reliable Stopping Power",
    body: "Defective calipers, snapped cables or faulty electronic controllers strip away reliable stopping power. Sudden brake failure at an intersection sends riders straight into cross traffic without warning.",
  },
  {
    heading: "Throttle Mechanisms That Cause Unexpected Acceleration",
    body: "Sticking thumb throttles and bad speed sensors keep motors accelerating after you release the lever. Sudden surges rip control from the rider and cause violent impacts with curbs or cars.",
  },
  {
    heading: "Folding Stems and Locking Joints That Collapse Under Pressure",
    body: "Weak latches and cracked welds cause folding steering stems to collapse over ordinary street bumps. When the handlebars give way, riders drop face first onto the pavement.",
  },
  {
    heading: "Battery Packs That Overheat or Catch Fire",
    body: "Flawed battery cells and bad charging circuits spark fires during rides or indoor charging. Battery explosions cause severe burn injuries and costly property damage.",
  },
  {
    heading: "Tire and Wheel Designs That Compromise Rider Stability",
    body: "Flawed rims, separating tread and undersized solid tires lose grip on ordinary city asphalt. Sudden tire blowouts or axle breaks throw riders off balance even at low speeds.",
  },
  {
    heading: "Missing Product Warnings and Incomplete Safety Instructions",
    body: "Manufacturers must clearly warn buyers about weight limits, battery charging risks and upkeep steps. Incomplete safety manuals leave riders blind to serious mechanical hazards.",
  },
];

export const insuranceCoverageItems: readonly SectionItem[] = [
  {
    heading: "Bodily Injury Coverage From the Responsible Driver",
    body: "When a careless motorist strikes you, their bodily injury liability policy serves as your primary recovery source. Florida does not require bodily injury coverage for every driver, making early policy checks vital.",
  },
  {
    heading: "Uninsured Motorist Coverage When a Driver Flees the Scene",
    body: "Uninsured motorist coverage steps in when an uninsured driver or a fleeing motorist causes your crash. Your own auto policy or a resident relative's policy may cover your scooter injuries.",
  },
  {
    heading: "Rental Platform Insurance and Commercial Policy Conditions",
    body: "Shared scooter companies carry commercial liability policies, though strict exclusions limit automatic payouts. These insurance companies rarely cover rider errors, yet they answer for proven fleet maintenance failures.",
  },
  {
    heading: "Personal Auto Policy Provisions for Scooter Injuries",
    body: "Personal auto policies contain complex exclusions for vehicles with fewer than four wheels. Our experienced attorney reads every policy section to locate valid household coverage.",
  },
  {
    heading: "Health Insurance and Medical Payment Benefits",
    body: "Private health insurance and optional Medical Payments benefits help cover immediate emergency room bills. Using health coverage promptly protects your credit while your attorney pursues liable insurance companies.",
  },
  {
    heading: "Personal Injury Protection Eligibility and Vehicle Classification",
    body: "Florida Personal Injury Protection normally covers four wheel motor vehicles rather than motorized scooters. Your eligibility depends heavily on how insurance companies classify your exact scooter under Florida law.",
    links: [
      {
        text: "Personal Injury",
        href: "/tampa-personal-injury-lawyers-firm",
      },
    ],
  },
];

export const compensationItems: readonly SectionItem[] = [
  {
    heading: "Emergency Care and Specialist Treatment Expenses",
    body: "You can claim ambulance transport, emergency room care, surgeries, scans and specialist visits. Organized billing records capture every dollar you spend treating your injuries.",
  },
  {
    heading: "Future Medical Procedures and Physical Rehabilitation",
    body: "Serious fractures and brain trauma often demand later surgeries, ongoing medications and months of physical therapy. Medical specialists project these future costs so your claim covers lifelong care.",
  },
  {
    heading: "Lost Income During Treatment and Recovery",
    body: "Severe injuries keep you away from work during hospital stays and follow up visits. Pay stubs and employer letters prove every paycheck, bonus and tip you missed.",
  },
  {
    heading: "Reduced Earning Capacity From Lasting Limitations",
    body: "Permanent mobility limits or brain injuries can stop you from returning to your prior career. Economic experts calculate the lifetime income you lose from a lower ability to work.",
  },
  {
    heading: "Physical Pain and Permanent Disfigurement",
    body: "Florida law compensates you for daily physical pain, nerve damage and lasting visible scarring. These damages recognize how deeply a violent wreck disrupts your comfort and confidence.",
  },
  {
    heading: "Loss of Mobility and Changes to Everyday Activities",
    body: "Broken joints and spinal trauma take away hobbies, exercise routines and active family time. Your claim accounts for the daily independence and enjoyment you lose during recovery.",
  },
  {
    heading: "Replacement Costs for Damaged Scooters and Personal Belongings",
    body: "Crash impacts routinely destroy personal scooters, helmets, smartphones, watches and prescription glasses. Receipts and repair estimates let you recover fair replacement value for broken belongings.",
  },
];

export const floridaLawsItems: readonly SectionItem[] = [
  {
    heading: "Filing Within Two Years Under Florida Statute 95.11",
    body: "Florida Statute 95.11 gives hurt riders two years to file a standard negligence lawsuit. That filing clock normally starts on the exact date your scooter crash occurs. Certain statutory exceptions shift this timeline, so early legal review prevents missed deadlines.",
  },
  {
    heading: "Fault Allocation Under Florida's Modified Comparative Negligence Rule",
    body: "Florida Statute 768.81 governs how courts divide fault when multiple parties contribute to a crash. If a jury finds you more than 50% at fault, you recover nothing. When your share stays at 50% or lower, the court reduces your payout by that share.",
  },
  {
    heading: "Separate Time Limits for Defective Product Claims",
    body: "Strict product liability claims follow different statutory timelines than ordinary driver negligence lawsuits. Florida Statute 95.11 generally provides four years for strict product defect claims. However, defect claims alleging negligence and statutory cutoff rules enforce much tighter deadlines.",
  },
  {
    heading: "Government Liability Rules for Public Roadway Hazards",
    body: "Claims against the City of Tampa or Hillsborough County follow strict rules under Florida Statute 768.28. You must send formal written notice to the responsible agency before filing a lawsuit. Public claims also carry mandatory agency review periods and statutory payout caps that private claims avoid.",
  },
];

export const investigatingItems: readonly SectionItem[] = [
  {
    heading: "Reconstructing the Rider's Route Before the Collision",
    body: "Our team pulls rental GPS coordinates, ride timestamps and location logs right away. We map your exact path before impact and match digital records against roadway markings. Physical scene measurements confirm the real crash sequence.",
  },
  {
    heading: "Examining the Scooter's Mechanical Condition",
    body: "We send immediate preservation demands to secure the broken scooter for independent inspection. Qualified engineers inspect brakes, wheel assemblies, batteries and steering locks for hidden failures. Our experts compare every broken part against the manufacturer's original specs.",
  },
  {
    heading: "Comparing Fleet Maintenance Records With Previous Complaints",
    body: "We demand repair histories, scheduled inspection logs and internal service tickets from fleet operators. Our review connects prior rider complaints directly to the mechanical failure that hurt you. Documenting unresolved defects shows insurance companies that the operator knowingly rented out a dangerous unit.",
  },
  {
    heading: "Matching Crash Mechanics With Medical Findings",
    body: "Our attorneys align the direction and force of impact directly with your medical scans. Treating doctors and specialists explain how roadway forces caused your specific fractures or brain injury. Clear medical proof stops defense adjusters from blaming your symptoms on prior conditions.",
  },
  {
    heading: "Establishing Each Party's Share of Responsibility",
    body: "A qualified attorney can separate driver carelessness from equipment defects and road hazards. We evaluate proof against every motorist, manufacturer, property manager and rental company involved. Building strong evidence for each applicable policy strengthens your path toward full financial recovery.",
  },
];

export const whyChooseItems: readonly SectionItem[] = [
  {
    heading: "David Carter's Education and Florida Bar Credentials",
    body: "David Carter brings more than 10 years of personal injury experience to every client. He graduated with honors from Florida State University College of Law in 2014. He joined The Florida Bar in 2016 and handles serious injury disputes across Florida. The National Trial Lawyers named him to the Top 40 Under 40 in 2021.",
  },
  {
    heading: "Personal Injury Experience Across Multiple Accident Claims",
    body: "Carter Injury Law handles motor vehicle crashes, trucking accidents, medical malpractice and wrongful death claims. That broad courtroom background prepares our team for severe physical trauma and tough insurance company defenses. We apply those proven investigative habits whenever a scooter crash involves multiple responsible parties.",
    links: [
      {
        text: "wrongful death claims",
        href: "/tampa-wrongful-death-car-accident-lawyer",
      },
    ],
  },
  {
    heading: "Attorney Communication That Keeps Clients Informed",
    body: "You receive direct updates about case progress, evidence findings and settlement options. We explain Florida legal steps and insurance company offers clearly without confusing legal terms. Responsive communication keeps you up to date from your first consultation through final resolution.",
  },
  {
    heading: "Contingency Fees Without Upfront Attorney Fees",
    body: "Carter Injury Law represents hurt scooter riders on a clear contingency fee agreement. You pay zero upfront attorney fees to hire a lawyer from our office. We explain exact fee percentages and case costs thoroughly before you sign any agreement.",
  },
  {
    heading: "Tampa and Largo Offices for Local Client Access",
    body: "Visit our Tampa office at 3114 N. Boulevard, Tampa, FL 33603 for convenient local consultations. We also meet clients by appointment at our Largo office, 801 W. Bay Drive, Suite 229, Largo, FL 33770. Both locations give Tampa Bay residents direct access to dedicated local legal representation.",
  },
];

export const faqs: readonly SectionItem[] = [
  {
    heading: "Can I File a Claim if My Scooter Crashed Without Another Vehicle Involved?",
    body: "Yes, you can pursue an injury claim even when no other vehicle strikes your scooter. Faulty brakes, snapping stems, deep potholes and neglected rental units regularly cause crashes involving one rider. Our legal team investigates the hardware and road surface to identify responsible companies or property owners.",
  },
  {
    heading: "Does a Rental Company's Digital Waiver Prevent Me From Filing an Injury Claim?",
    body: "No, tapping accept inside a rental app does not automatically block every injury lawsuit. Digital waivers cover ordinary riding risks rather than corporate negligence or dangerously faulty machines. Courts examine waiver clauses closely when an operator rents out an unsafe scooter or ignores complaints.",
  },
  {
    heading: "Can I Seek Compensation for a Scooter Accident on a Sidewalk or Private Property?",
    body: "Yes, you may recover damages through a premises liability claim when unsafe property causes your fall. Property owners must repair dangerous surface defects or warn lawful visitors about hazardous walkways and driveways. Local Tampa sidewalk rules can affect fault shares, so saving photos and witness contacts matters right away.",
  },
];

export const scooterAccidentsJsonLd = {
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
        url: `https://www.carterinjurylaw.com${scooterAccidentImages.hero.src}`,
        contentUrl: `https://www.carterinjurylaw.com${scooterAccidentImages.hero.src}`,
        width: scooterAccidentImages.hero.width,
        height: scooterAccidentImages.hero.height,
        name: scooterAccidentImages.hero.title,
        caption: scooterAccidentImages.hero.alt,
        description: scooterAccidentImages.hero.description,
      },
      image: Object.values(scooterAccidentImages).map((img) => ({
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
          name: "Scooter Accident Claims",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "LegalService",
      "@id": `${canonicalUrl}#legalservice`,
      name: "Carter Injury Law, PA — Scooter Accident Claims",
      url: canonicalUrl,
      description: pageMetadata.description,
      telephone: "+1-813-922-0228",
      priceRange: "Free Consultation / Contingency Fee",
      image: `https://www.carterinjurylaw.com${scooterAccidentImages.hero.src}`,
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
