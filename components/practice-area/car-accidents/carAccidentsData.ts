export const canonicalUrl =
  "https://www.carterinjurylaw.com/areas-of-practice/car-accidents";

export const pageMetadata = {
  title: "Car Accident Claims in Tampa| Free Consultation",
  description:
    "Carter Injury Law handles Tampa car accident claims involving serious injuries, medical expenses, lost income, liability disputes and insurance issues.",
};

export const carAccidentImages = {
  hero: {
    src: "/assets/areas-of-practice/car-accidents/car-accident-claims-tampa-florida-carter-injury-law.webp",
    width: 725,
    height: 438,
    alt: "Damaged sedan and SUV after a rear-end car accident in Tampa, Florida requiring a personal injury claim",
    title: "Car Accident Claims in Tampa, Florida - Carter Injury Law",
    description:
      "Front-end and rear-end collision damage between two passenger vehicles illustrating a Tampa car accident claim handled by Carter Injury Law.",
  },
  collisionTypes: {
    src: "/assets/areas-of-practice/car-accidents/tampa-car-accident-collision-types-highway-claims.webp",
    width: 960,
    height: 536,
    alt: "Vehicles traveling along Interstate 275 in Tampa, Florida where multi-vehicle and high-speed car accidents occur",
    title: "Common Types of Car Accidents on Tampa, Florida Roads",
    description:
      "High-speed traffic moving toward downtown Tampa on Interstate 275 showing road conditions where rear-end, T-bone, and chain-reaction crashes happen.",
  },
  investigation: {
    src: "/assets/areas-of-practice/car-accidents/tampa-car-accident-investigation-evidence-footage.webp",
    width: 960,
    height: 536,
    alt: "Distracted driver looking at a cell phone near Tampa traffic cameras and call log evidence for a crash investigation",
    title: "Car Accident Evidence Investigation in Tampa, Florida",
    description:
      "Illustration of car accident investigation evidence including traffic camera footage, phone call logs, and distracted driving proof in Tampa.",
  },
  whyChoose: {
    src: "/assets/areas-of-practice/car-accidents/david-carter-tampa-car-accident-lawyer-consultation.webp",
    width: 800,
    height: 800,
    alt: "Attorney David Carter speaking directly with car accident clients during a consultation at his Tampa law office",
    title: "David Carter Tampa Car Accident Lawyer Consultation",
    description:
      "Attorney David Carter providing direct, individual legal consultation to injured Florida clients at Carter Injury Law in Tampa.",
  },
} as const;

export interface SectionItem {
  heading: string;
  body: string;
  link?: {
    text: string;
    href: string;
  };
}

export const legalServicesItems: readonly SectionItem[] = [
  {
    heading: "Ways Insurance Companies Operate That Can Impact Your Claim",
    body: "Adjusters don't work for you and their agency does not work for you. Recorded statements are typically taken within a few hours of an auto accident and adjusters seem to be compassionate. They are trying to get a statement before an examining medical doctor evaluates your injuries which will hopefully get you to make statements that'll reduce your pain and possibly even help to place blame on you. All calls will be taken over to protect you from these practices. But after an attorney becomes involved, the insurance company can no longer find any reason to refuse your claim and must treat the injuries seriously.",
  },
  {
    heading: "Driver Negligence and Disputed Liability",
    body: "Even when our clients are at fault, negligent drivers and their insurance companies deny claims, blaming our clients for speeding or sudden breaking or for being inattentive. We use traffic camera footage, event data recorder (EDR) downloads and witness statements to learn the circumstances of the accident. We present strong evidence and help the defending adjuster not to besmirch our client’s character to lower the settlement.",
  },
  {
    heading: "Financial Pressure From Medical Bills and Lost Income",
    body: "Most people face hardship when they miss work. Insurance representatives know this and often offer quick low cash solutions. While this may help you cover your immediate outgoings, you may be left with further outgoings for future physical therapy or surgery. We list all of your previous expenses alongside an estimate of your future care costs to ensure your financial solution covers your actual long term needs.",
  },
  {
    heading: "Legal Support for Serious and Complex Car Accident Claims",
    body: "Wrecks involving commercial trucks, delivery vans or multiple vehicles require extensive legal work. These cases often involve issues addressed in truck accident claims, particularly when commercial carriers and multiple insurance policies are involved. A legal representative manages the heavy legal lifting by working with accident reconstruction experts, filing court motions and taking formal depositions to build a case strong enough to face corporate defense attorneys.",
    link: {
      text: "truck accident claims",
      href: "/best-truck-accident-lawyer-north-tampa",
    },
  },
];

export const commonAccidentTypes: readonly SectionItem[] = [
  {
    heading: "Rear End Collisions",
    body: "Rear end collisions are frequently caused by a driver reading a text message, tailgating another vehicle or by the driver not stopping in time. It can cause an impact that pushes your head and neck backwards and forward in mere milliseconds. This abrupt movement can overstretch the ligaments in your neck and injure the disks in your spine. Some symptoms may occur right after the crash, or it may take some time after the crash to feel the pain in the neck or back.",
  },
  {
    heading: "Head On Collisions",
    body: "Head-on collisions happen when someone is going the wrong way in the vehicle or trying to pass one another in an unsafe manner. These are some of the most violent crashes on Florida roads as both vehicles are travelling at high speeds. Often the victims suffer broken bones, facial injuries caused by airbags and traumatic brain injuries requiring weeks in hospital.",
  },
  {
    heading: "T Bone and Side Impact Accidents",
    body: "The T-bone collision is common at Tampa intersections when someone runs a red light or fails to stop at a stop sign. Vehicles' sides are not as protective as the front and occupants are more vulnerable in case of a collision. Such collisions have the potential to result in severe injuries, such as broken ribs, pelvic fractures and internal organ damage.",
  },
  {
    heading: "Multi Vehicle and Chain Reaction Crashes",
    body: "A single driver that fails to stop on a highway can cause a multi-car collision. When determining legal fault, each insurance company will try to pass the responsibility on to the other. To help clear up the confusion we look at physical damage to the vehicles, check for paint transfer marks and analyse witness statements in order to work out who was involved in the first crash.",
  },
  {
    heading: "Distracted Driving Accidents",
    body: "A driver that takes their eyes off the road to look at a cell phone walks the length of a football field while blind. Distracted drivers generally don't brake for a collision. A full speed impact on a vehicle will result in more damage and the victim will suffer from more injuries.",
  },
  {
    heading: "Drunk and Drug-Impaired Driving Accidents",
    body: "Drivers who are drunk have delayed reactions and poor sense of space. If an impaired driver is responsible for an accident, your civil claim goes hand in hand with the process of his or her criminal case. We work closely with the law enforcement to obtain reports of breath tests, blood tests and law enforcement body camera video. In these situations, we also seek punitive damages to hold accountable for careless decisions.",
  },
  {
    heading: "Rollover and Single-Vehicle Accidents",
    body: "A vehicle may tip over when there is a blowout, high road camber or an unsafe vehicle design. However, if it is just the driver involved in the accident then they will not be assumed to be at fault. We consider the conditions of the vehicle and the road. This could be that a fault has been made by the auto manufacturer or the highway contractor.",
  },
  {
    heading: "Hit and Run Accidents",
    body: "If you have been involved in a car accident where the driver has hit and run, you may be left with the worry of paying your bills. We can help you pay whilst the police try to find the driver. If you have Uninsured Motorist coverage on your plan, we can make a claim on your insurance company to help pay your doctor bills and loss of earnings.",
  },
];

export const commonInjuries: readonly SectionItem[] = [
  {
    heading: "Traumatic Brain Injuries and Concussion",
    body: "The head can suffer a hard blow causing the brain to hit the inner lining of the skull. While you may be fine straight after the accident you may experience increasing levels of headaches, dizziness, memory issues or mood changes. Early scans can help doctors detect swelling in your brain so you do not have long-term effects on your cognition.",
  },
  {
    heading: "Whiplash and Other Neck Injuries",
    body: "The sudden stop in speed can cause your neck muscles and tendons to be stretched beyond their natural range. This causes microscopic tears to your soft tissues and can cause constant stiffness, pain and limited movement in your neck. Severe cases of whiplash can become long term injuries and can cause pain during simple daily activities.",
  },
  {
    heading: "Spinal Injury and Herniated Disc",
    body: "The force of the impact during a Car Crash can cause a great deal of pressure on your spine. This can cause the soft rubbery padding between your vertebrae to bulge or tear. This can cause herniated discs which can press on your spinal nerves causing sharp pain or numbness running down your arms or legs. Severe damage to your spine can cause permanent loss of feeling and movement.",
  },
  {
    heading: "Broken Bones and Orthopaedic Injuries",
    body: "Drivers or passengers who brace themselves during an impact often suffer broken bones to their hands, wrists and forearms. Your knees and legs often smash into the lower dashboard causing complex fractures requiring surgical plates and screws. This can often cause arthritis to your joints later in life.",
  },
  {
    heading: "Internal Injuries",
    body: "While seatbelts can save lives, the large force of the impact can cause great pressure to your body causing bruising to your heart muscles, lung punctures or tears to your spleen and liver. Internal bleeding is rarely visible so it is important to receive immediate emergency medical attention after any high speed wreck.",
  },
  {
    heading: "Cuts, Burns and Scarring",
    body: "Shattered glass from your windscreen can cause deep cuts to your face and arms. Airbags can also cause severe friction burns. In extreme cases fuel can leak causing thermal fires. Deep scarring often requires plastic surgery and can cause emotional issues.",
  },
  {
    heading: "Emotional Trauma and Psychological Injuries",
    body: "Emotional trauma can also form part of personal injury claims, arising from other serious accidents. Many car accident victims develop post-traumatic stress disorder, coping with panic attacks, nightmares, or intense anxiety about driving. Mental health therapy helps process this trauma so you can get back to your routine.",
    link: {
      text: "personal injury claims",
      href: "/tampa-personal-injury-lawyers-firm",
    },
  },
  {
    heading: "Permanent Disabilities and Catastrophic Injuries",
    body: "Amputations, severe burns, or permanent paralysis reshape daily life completely. We work with medical professionals and life-care planners to calculate the overall lifetime costs of these injuries, accounting for home ramps, specialized wheelchairs and home nursing help across decades.",
  },
];

export const whatToDoSteps: readonly SectionItem[] = [
  {
    heading: "Call 911",
    body: "Always call for assistance from the police. A Tampa Police Officer, Hillsborough County Sheriff’s Deputy, or Florida Highway Patrol Officer will come to the scene of your accident to evaluate the damage to vehicles, speak with the drivers and prepare an official accident report. This will prevent the other driver from changing their story.",
  },
  {
    heading: "Get Medical Attention Within 14 Days",
    body: "Under Florida law, you must receive medical attention within 14 days of an automotive accident. If you fail to see a doctor or go to an urgent care/emergency room within two weeks you will lose all of your Personal Injury Protection. Don’t wait for your pain to subside.",
  },
  {
    heading: "Get Contact Info from All Drivers Involved",
    body: "Get all of the contact information from all drivers involved. This should include their name, phone number, license number and insurance policy. If there were any bystanders who came to help, get their contact info too. An unbiased third party account can be very helpful if the drivers are giving conflicting stories.",
  },
  {
    heading: "Take Pictures or Videos of the Scene",
    body: "Take photographs of the scene using a cell phone. Take photographs from various perspectives including damage to vehicles, skid marks, traffic lights, weather and visible injuries. This will be a clear help to the reconstruction experts.",
  },
  {
    heading: "Get the Official Florida Traffic Crash Report",
    body: "The accident will be reported back to the Florida Department of Highway Safety and Motor Vehicles. This will contain details from police such as who was at fault initially, Officer's notes, diagrams etc.",
  },
  {
    heading: "Keep All Medical Documents and Expenses",
    body: "Make sure you have a folder to store all documents pertaining to your accident. Attach hospital discharge notes, doctor's notes, physio notes, prescriptions and car repair notes. Detailing what happens will aid in the case of compensation.",
  },
  {
    heading: "Be Cautious When Speaking to Adjusters",
    body: "The insurance adjuster from the at fault party will be likely to call you to record a statement. Politely decline. Adjusters are extremely cunning and will ask you questions to try to get you to minimize your agony or concede that you were somewhat at fault. Your solicitor will deal with all contact from insurance companies.",
  },
  {
    heading: "Consult a Tampa Car Accident Lawyer",
    body: "Contact a lawyer immediately to prevent evidence from being lost. Overwriting security footage around the business and the general lapse of memory by witnesses. We respond to the facts right away and deal with insurance adjusters for you.",
  },
];

export const noFaultItems: readonly SectionItem[] = [
  {
    heading: "Personal Injury Protection (PIP) in Florida",
    body: "Every registered vehicle owner must have Personal Injury Protection insurance (PIP). This will enable your PIP to cover any immediate medical expenses and loss of income, up to the PIP limit for your policy, after an accident.",
  },
  {
    heading: "$10,000 PIP Insurance",
    body: "PIP insurance policies will only cover a maximum of $10,000. You must be medically diagnosed to collect the entire $10,000 award of your PIP. This must be done by a licensed doctor or nurse practitioner who must diagnose you with an ‘Emergency Medical Condition’ based on your symptoms and examination.",
  },
  {
    heading: "14 Day Medical Evaluation",
    body: "A medical exam is required within 14 days of the accident. Otherwise, your auto insurance will be allowed to deny your entire PIP claim. You will then have to pay for all hospital costs.",
  },
  {
    heading: "PIP Covers 80% of Medical Costs and 60% of Income Loss",
    body: "PIP will be paying 80% of the necessary medical expenses and 60% of the income lost because of injuries sustained during the accident. This will be up to the limit of your policy. 20% of medical costs will still be your responsibility to pay.",
  },
  {
    heading:
      "PIP Covers Up To $2,500 If You Don’t Have An Emergency Medical Condition",
    body: "If your injuries are assessed by a Doctor and they decide they do not meet the legal requirements of an Emergency Medical Condition, you will only receive up to $2,500 in medical costs from your PIP.",
  },
  {
    heading: "Claiming Against The At-Fault Driver",
    body: "PIP does not cover any physical pain, emotional distress or loss of enjoyment of life. To claim compensation for these, your injuries must meet the serious injury criteria in Florida. (Statute 627.737). If you have suffered permanent damage, severe scarring or loss of bodily function you can sue the negligent driver.",
  },
];

export const compensationItems: readonly SectionItem[] = [
  {
    heading: "Medical Expenses and Future Treatment Costs",
    body: "Your claim should cover ambulance charges, emergency room visits, surgeries, diagnostic scans and prescription medications. We work with medical experts to project future surgery, therapy and care costs if your injuries need ongoing treatment.",
  },
  {
    heading: "Lost Wages and Reduced Earning Capacity",
    body: "You can claim every paycheck missed while recovering from your injuries. We calculate the long-term difference between your past earnings and your new earning potential if a lasting disability prevents you from returning to your old job.",
  },
  {
    heading: "Physical Pain and Emotional Suffering",
    body: "Financial recovery addresses more than stackable bills. We seek financial compensation for physical pain, stress and anxiety caused by the crash. This includes lost ability to enjoy life and the daily frustrations of living with physical restrictions.",
  },
  {
    heading: "Rehabilitation and Long Term Care Expenses",
    body: "Severe injuries often call for months of physical therapy, occupational rehab or home nursing assistance. We build these expenses into your claim alongside the cost of medical devices or home accessibility modifications.",
  },
  {
    heading: "Permanent Disability and Physical Impairment",
    body: "Permanent scars, physical disfigurement or reduced mobility alter your daily life. Financial awards must reflect these permanent consequences. We present clear medical testimony to show insurance adjusters how your injury limits your daily independence.",
  },
  {
    heading: "Vehicle Repair and Property Damage",
    body: "The negligent driver's property damage liability coverage should cover fixing your car at your preferred repair shop. We seek fair market value replacement along with payment for personal items damaged inside the car if the vehicle is written off as a total loss.",
  },
  {
    heading: "Wrongful Death Compensation for Eligible Family Members",
    body: "Surviving family members can bring a wrongful death lawsuit when a car crash results in a loss of life. This legal process helps cover funeral expenses, lost financial support and compensation for lost companionship and guidance.",
    link: {
      text: "wrongful death lawsuit",
      href: "/tampa-wrongful-death-car-accident-lawyer",
    },
  },
];

export const floridaLawItems: readonly SectionItem[] = [
  {
    heading: "Florida's Two-Year Statute of Limitations",
    body: "Under Florida Statute § 95.11, most personal injury lawsuits stemming from auto crashes occurring after March 24, 2023, must be filed within two years of the crash date. A missed deadline means the court will dismiss your case, ending your legal right to recover money.",
  },
  {
    heading: "Modified Comparative Negligence and the 51% Fault Rule",
    body: "Florida uses a modified comparative fault system governed by Statute § 768.81. Your final financial award gets reduced by your assigned percentage of fault. Florida law prevents you from receiving any money from the other driver if a jury finds you more than 50% responsible for the accident.",
  },
  {
    heading: "Serious Injury Threshold for Claims Against At-Fault Drivers",
    body: "Under Florida Statute § 627.737, you cannot sue an at-fault driver for pain and suffering damages unless your injuries meet specific legal severity requirements. You must prove permanent loss of a bodily function, significant scarring or a permanent injury supported by medical evidence.",
  },
  {
    heading: "Florida's Minimum Auto Insurance Requirements",
    body: "Florida Statute § 324.022 requires drivers to carry just $10,000 in PIP and $10,000 in Property Damage Liability. State law does not require drivers to buy Bodily Injury liability insurance, leaving many crash victims dealing with uninsured motorists.",
  },
  {
    heading: "Uninsured and Underinsured Motorist Coverage",
    body: "Adding Uninsured or underinsured Motorist (UM) coverage to your policy is a practical precaution because many Florida drivers hold little or no bodily injury insurance. UM coverage pays for your medical bills and pain if the at-fault driver lacks adequate insurance.",
  },
  {
    heading: "Special Rules for Accidents Involving Government Entities",
    body: "Sovereign immunity rules apply if your crash involved a city bus, county vehicle or state employee. You must submit formal written notice to the government agency before filing a lawsuit and the legal deadlines are much shorter than standard crash claims.",
  },
];

export const investigationItems: readonly SectionItem[] = [
  {
    heading: "Review of the Collision and Identification of Responsible Parties",
    body: "We dig into the specifics of the crash to find every party that holds fault. In collisions with commercial vehicles, liability frequently goes beyond the person behind the wheel to include freight loaders, fleet maintenance mechanics, or the trucking business itself.",
  },
  {
    heading: "Collection of Police Reports and Witness Statements",
    body: "Our staff pulls official crash reports right away and reaches out to onlookers recorded by responding officers. Speaking with witnesses early catches accurate statements before details slip away or memories shift over time.",
  },
  {
    heading:
      "Examination of Vehicle Damage and Accident Reconstruction Evidence",
    body: "Crushed metal and road marks provide physical proof of what happened. We work alongside accident reconstruction specialists who evaluate vehicle crush depths, impact trajectories, skid distances and onboard event data to prove how the crash occurred.",
  },
  {
    heading: "Compilation of Medical Records and Expert Opinions",
    body: "We obtain all of your medical records, scans, and physical therapy files. We make sure to discuss your long-term medical prognosis directly with your treating doctors and will also include independent medical experts when an insurance adjuster minimizes your situation.",
  },
  {
    heading: "Proof of Liability and Documentation of Financial Losses",
    body: "We collect all the details that connect the negligent driver's actions with your financial damages. Our office can compare the previous pay stubs and tax returns to an itemized record of all hospital expenses, pharmacy bills and rehab expenses stemming from the accident.",
  },
  {
    heading: "Evaluation of Insurance Policies and Available Coverage",
    body: "Part of our strategy involves tracking down every possible dollar of insurance coverage. We run policy checks to locate secondary plans, employer policies, or umbrella coverage that can help pay for serious injuries.",
  },
  {
    heading: "Negotiation With the Insurance Company",
    body: "Our firm submits a comprehensive demand package to the claims adjuster. If the insurance company comes back with an inadequate offer, we use eyewitness accounts, medical records and expert findings to push back and demand fair compensation.",
  },
  {
    heading: "Preparation for Litigation When Necessary",
    body: "Every file gets built as if it will end up before a judge. If an insurance company refuses a reasonable settlement, we file a formal complaint, manage depositions and take your case to trial before a jury.",
  },
];

export const claimValueFactors: readonly SectionItem[] = [
  {
    heading: "Severity of Your Injuries and Medical Prognosis",
    body: "Severe injuries requiring long-term care lead to larger settlement demands than minor injuries that heal within a few weeks. The permanency of your medical condition plays a massive role in overall case value.",
  },
  {
    heading: "Current and Future Medical Expenses",
    body: "We combine your current hospital bills, prescription fees and therapy costs to establish baseline losses. We then add projected expenses for future medical needs so you are not forced to pay for ongoing care later on.",
  },
  {
    heading: "Lost Income and Long-Term Earning Capacity",
    body: "Your claim accounts for missed paychecks while away from your job. Your settlement should cover that lost lifetime earning capacity if an injury forces you to take a lower-paying position or stop working altogether.",
  },
  {
    heading: "Your Percentage of Fault in the Accident",
    body: "Florida's modified comparative fault rules mean your financial recovery shrinks by your assigned percentage of fault. We work hard to fight off unfair claims of fault to preserve the value of your case.",
  },
  {
    heading: "Available Insurance Coverage and Policy Limits",
    body: "Case values are often limited by available insurance policy caps. We must explore UM coverage or third-party claims to seek full recovery if your damages total $100,000 but the driver only carries a $25,000 policy.",
  },
  {
    heading: "Evidence to back up your damages",
    body: "A strong evidence base will lead to a better settlement offer. If you have a complete medical record, clear witness statements and actual financial evidence then the insurance adjuster will take your claim seriously. However, no lawyer can guarantee the amount of compensation you will receive.",
  },
];

export const whyChooseItems: readonly SectionItem[] = [
  {
    heading: "David Carter's Personal Injury Experience and Legal Credentials",
    body: "David Carter has dedicated more than 10 years to Florida personal injury law. He earned his Juris Doctor from Florida State University College of Law. He was admitted to the Florida Bar in 2016 with Bar Number 120889. Over the years he has built a reputation in Tampa for standing up firmly for his clients and fighting for the results they need.",
  },
  {
    heading: "Direct Communication With Your Attorney",
    body: "You will not be passed from one staff member to another during your case. We make sure you speak directly with your attorney at every step. We believe open honest communication is important for building trust and achieving the possible outcome.",
  },
  {
    heading: "Individual Attention Throughout Your Claim",
    body: "We keep our case load small so each client gets the attention they deserve. This hands on approach means your file is never rushed or overlooked. We take the time to review every detail, ask the questions and ensure your claim is as strong as it can be.",
  },
  {
    heading: "No Upfront Attorney Fees Under a Contingency Fee Arrangement",
    body: "We work on a contingency fee basis. That means you pay nothing before or during your case. We cover all the costs such as investigators, medical records and expert witnesses. We only take a fee if we recover money for you. This way you are not burdened with fees while you heal.",
  },
  {
    heading: "Thorough Case Investigation and Insurance Negotiations",
    body: "We do not cut corners when gathering evidence. Our team investigates every detail. We obtain cell phone records, secure video footage and bring in accident experts. This careful thorough approach creates claims that insurance companies find hard to deny.",
  },
  {
    heading: "Local Knowledge of Tampa Bay Roads and Courts",
    body: "We handle cases in Hillsborough County. That means we know the area well. We understand how local judges rule on matters. We also know the intersections and high-risk areas, across Tampa, Brandon and Clearwater. This local knowledge helps us build cases and protect our clients.",
  },
  {
    heading: "A Client-Focused Approach to Your Financial Recovery",
    body: "Our main goal is to help you recover the support you need for long-term stability. We do not pressure clients into accepting low offers. We focus on what's best for you, not what is easiest for insurance companies. We fight for the value of your claim.",
  },
];

export const faqs: readonly SectionItem[] = [
  {
    heading:
      "What Happens if the Other Driver Has No Insurance After a Tampa Car Accident?",
    body: "Your own PIP coverage pays initial medical costs if an uninsured driver hits you. We file a claim under your uninsured motorist coverage if you carry that option on your policy to cover remaining losses like pain and lost income.",
  },
  {
    heading:
      "Can I File a Car Accident Claim if I Did Not Feel Injured Until Days Later?",
    body: "Yes. Adrenaline often hides soft tissue injuries and concussions right after a crash. However, Florida law requires you to see a doctor within 14 days of the crash to use your PIP benefits. Get checked out promptly to protect your health and your legal rights.",
  },
  {
    heading:
      "Should I Accept the Insurance Company's First Settlement Offer After a Car Accident?",
    body: "No. Initial insurance offers are almost always low offers designed to close your file quickly before you realize the true cost of your injuries. You give up the right to ask for more money down the road once you sign a release.",
  },
];

export const carAccidentsJsonLd = {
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
        name: "Carter Injury Law",
        url: "https://www.carterinjurylaw.com/",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `https://www.carterinjurylaw.com${carAccidentImages.hero.src}`,
        contentUrl: `https://www.carterinjurylaw.com${carAccidentImages.hero.src}`,
        name: carAccidentImages.hero.title,
        caption: carAccidentImages.hero.alt,
        description: carAccidentImages.hero.description,
        width: carAccidentImages.hero.width,
        height: carAccidentImages.hero.height,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.carterinjurylaw.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Car Accident Claims",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "LegalService",
      "@id": `${canonicalUrl}#legalservice`,
      name: "Carter Injury Law, PA - Car Accident Claims",
      url: canonicalUrl,
      description: pageMetadata.description,
      telephone: "+1-813-922-0228",
      priceRange: "Free Consultation / Contingency Fee",
      image: Object.values(carAccidentImages).map((img) => ({
        "@type": "ImageObject",
        url: `https://www.carterinjurylaw.com${img.src}`,
        contentUrl: `https://www.carterinjurylaw.com${img.src}`,
        name: img.title,
        caption: img.alt,
        description: img.description,
        width: img.width,
        height: img.height,
      })),
      areaServed: [
        { "@type": "City", name: "Tampa" },
        { "@type": "City", name: "Brandon" },
        { "@type": "City", name: "Clearwater" },
        { "@type": "City", name: "Largo" },
        { "@type": "AdministrativeArea", name: "Hillsborough County" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "3114 N. Boulevard",
        addressLocality: "Tampa",
        addressRegion: "FL",
        postalCode: "33603",
        addressCountry: "US",
      },
      openingHoursSpecification: {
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
      founder: {
        "@type": "Person",
        name: "David Carter",
        jobTitle: "Personal Injury Attorney",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      url: canonicalUrl,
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
