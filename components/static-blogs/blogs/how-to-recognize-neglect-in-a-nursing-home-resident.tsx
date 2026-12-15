import Link from "next/link";
import type { ReactNode } from "react";

const featuredImage =
  "/assets/static-blogs/carter-injury-law-recognize-nursing-home-neglect-guide.webp";

const canonicalUrl =
  "https://www.carterinjurylaw.com/blog/how-to-recognize-neglect-in-a-nursing-home-resident";

export const howToRecognizeNeglectInANursingHomeResident = {
  slug: "how-to-recognize-neglect-in-a-nursing-home-resident",
  title: "How to Recognize Neglect in a Nursing Home Resident",
  category: "Personal Injury",
  published: true,
  createdAt: "2026-12-15T12:00:00.000Z",
  updatedAt: "2026-12-15T12:00:00.000Z",
  shortDescription:
    "Spot physical and behavioral signs of nursing home neglect in Florida, report it, and learn the 2-year deadline and 75-day presuit rule.",
  metaTitle: "Signs of Nursing Home Neglect in Florida",
  metaDescription:
    "Spot physical and behavioral signs of nursing home neglect in Florida, report it, and learn the 2-year deadline and 75-day presuit rule.",
  canonicalUrl,
  featuredImage: {
    image: {
      url: featuredImage,
    },
    altText:
      "Carter Injury Law graphic of an elderly nursing home resident with a bruise and a gavel, titled How to Recognize Neglect.",
    title: "How to Recognize Neglect in a Nursing Home Resident",
    description:
      "Learn how to recognize the warning signs of neglect in a nursing home resident with this guide from Carter Injury Law. Featuring Florida legal advocacy, it helps families spot unexplained injuries, protect elder safety, and understand their legal rights.",
    caption:
      "Spot the warning signs of nursing home neglect and protect your loved ones with legal guidance from Carter Injury Law.",
  },
  body: "<p>Neglect is care that never happened, so look for what is missing. Unexplained weight loss, new bedsores, dehydration, repeated falls, soiled linens, missed medications and sudden withdrawal are the classic signs. Two together or one that returns after staff promises a fix means you should start documenting today.</p>",
};

const keyTakeaways = [
  "Neglect is an omission, so your evidence is the care that is missing.",
  "Florida's Section 400.022 protects residents from neglect, and records prove it.",
  "Staffing numbers expose a facility, and federal payroll data makes them public.",
  "Report by phone, keep the report number, and request the chart in writing.",
  "Florida's general deadline is 2 years, with a 4-year ceiling.",
] as const;

const physicalSignsRows = [
  {
    sign: "Stage 3 or 4 bedsores",
    skippedTask: "Repositioning",
    record: "Turning schedule",
  },
  {
    sign: "Weight loss over weeks",
    skippedTask: "Mealtime help",
    record: "Dietitian notes and weights",
  },
  {
    sign: "Dry mouth, dark urine",
    skippedTask: "Fluids offered",
    record: "Intake chart",
  },
  {
    sign: "Soiled linens, odor",
    skippedTask: "Prompt toileting",
    record: "Call light response times",
  },
  {
    sign: "Falls or fractures",
    skippedTask: "Fall precautions",
    record: "Incident report and risk plan",
  },
  {
    sign: "Missed or doubled doses",
    skippedTask: "Medication checks",
    record: "Medication administration record",
  },
] as const;

const careComparisonRows = [
  {
    area: "Call lights",
    attentive: "Answered within minutes",
    neglectful: "Ring for long stretches",
  },
  {
    area: "Meals",
    attentive: "Staff help residents eat",
    neglectful: "Trays return untouched",
  },
  {
    area: "Staff",
    attentive: "Aides know residents by name",
    neglectful: "Strangers rotate every shift",
  },
  {
    area: "Hygiene",
    attentive: "Clean, dressed, repositioned",
    neglectful: "Soiled linens, red skin, odor",
  },
  {
    area: "Answers",
    attentive: "Records offered freely",
    neglectful: "Vague replies and delays",
  },
] as const;

const firstWeekSteps = [
  {
    num: "1",
    label: "Notice a sign and write down the date and time",
    final: false,
  },
  {
    num: "2",
    label: "Photograph it and keep every message",
    final: false,
  },
  {
    num: "3",
    label: "Request the chart and ask for a care plan meeting",
    final: false,
  },
  {
    num: "4",
    label: "Report to the Abuse Hotline and the Ombudsman",
    final: false,
  },
  {
    num: "5",
    label: "Get an independent medical exam",
    final: false,
  },
  {
    num: "6",
    label: "Speak with a neglect attorney before the clock runs",
    final: true,
  },
] as const;

const nursingHomeStats = [
  {
    value: "49.1%",
    label:
      "of nursing home residents live with Alzheimer's or a related dementia",
  },
  {
    value: "3.48",
    label:
      "daily nursing hours per resident, the 2024 federal rule required before its repeal",
  },
  {
    value: "2 years",
    label: "is Florida's general deadline to sue under Section 400.0236.",
  },
] as const;

const faqs = [
  {
    q: "Can a facility require an arbitration agreement?",
    a: "Not as a condition of admission or continued care under the 2019 federal rule, and signers get 30 calendar days to rescind. Have a lawyer read it first.",
  },
  {
    q: "What can a facility charge for records?",
    a: "Up to $1 per page for the first 25 pages and 25 cents per page after, under Section 400.145.",
  },
  {
    q: "Who can request records after a resident dies?",
    a: "In order, the court-appointed personal representative, a person named in a self-proved will, then the surviving spouse, child, or parent.",
  },
] as const;

const SectionTitle = ({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) => (
  <h2 className="mt-10 flex items-start gap-3 text-2xl font-bold text-[#1B2639] md:text-3xl">
    <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-[#EC1D21] text-base text-white">
      {number}
    </span>
    <span className="self-center">{children}</span>
  </h2>
);

const ExternalLink = ({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) => (
  <a
    href={href}
    rel="nofollow noopener noreferrer"
    target="_blank"
    className={className || "font-semibold text-[#EC1D21] hover:underline"}
  >
    {children}
  </a>
);

function PressureUlcerRangeChart() {
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const left = 36;
  const right = 684;
  const axisY = 205;
  const span = right - left;

  const xPos = (pct: number) => left + (pct / 9) * span;
  const xLow = xPos(3.2);
  const xMid = xPos(5.0);
  const xHigh = xPos(7.6);

  return (
    <figure className="!my-6 rounded-lg border border-[#DDD6C3] bg-white !p-4 md:!p-6 shadow-sm">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 720 245"
          className="h-auto w-full min-w-[480px]"
          role="img"
          aria-label="Range graph of nursing home pressure ulcer rates across states from 3.2 percent in Idaho to 7.6 percent in Washington D.C., with the national figure at almost 5 percent"
        >
          {/* Endpoint top labels */}
          <text
            x={xLow}
            y={30}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#0B2545"
          >
            Idaho
          </text>
          <text
            x={xLow}
            y={50}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#0B2545"
          >
            3.2%
          </text>

          <text
            x={xHigh}
            y={30}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#0B2545"
          >
            Washington D.C.
          </text>
          <text
            x={xHigh}
            y={50}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#0B2545"
          >
            7.6%
          </text>

          {/* Range bar */}
          <rect
            x={xLow}
            y={82}
            width={xHigh - xLow}
            height={44}
            fill="#C8A24A"
            rx={2}
          />

          {/* Endpoint vertical caps */}
          <line
            x1={xLow}
            y1={72}
            x2={xLow}
            y2={136}
            stroke="#0B2545"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={xHigh}
            y1={72}
            x2={xHigh}
            y2={136}
            stroke="#0B2545"
            strokeWidth={4}
            strokeLinecap="round"
          />

          {/* National marker */}
          <circle
            cx={xMid}
            cy={104}
            r={11}
            fill="#0B2545"
            stroke="#FFFFFF"
            strokeWidth={3}
          />

          {/* National label */}
          <text
            x={xMid}
            y={174}
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            fill="#4B5563"
          >
            National figure, almost 5%
          </text>

          {/* Horizontal baseline axis */}
          <line
            x1={left}
            y1={axisY}
            x2={right}
            y2={axisY}
            stroke="#CBD5E1"
            strokeWidth={1.5}
          />
          {ticks.map((pct) => {
            const x = xPos(pct);
            return (
              <g key={pct}>
                <line
                  x1={x}
                  y1={axisY}
                  x2={x}
                  y2={axisY + 6}
                  stroke="#94A3B8"
                  strokeWidth={1.25}
                />
                <text
                  x={x}
                  y={axisY + 24}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#475569"
                >
                  {pct}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="!mt-2 text-center !text-xs md:!text-sm italic text-gray-600">
        Pressure ulcer rates run from 3.2% in Idaho to 7.6% in Washington D.C.,
        per AARP.
      </figcaption>
    </figure>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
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
          name: "Blog",
          item: "https://www.carterinjurylaw.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: howToRecognizeNeglectInANursingHomeResident.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#blogposting`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      headline: howToRecognizeNeglectInANursingHomeResident.title,
      name: howToRecognizeNeglectInANursingHomeResident.metaTitle,
      description: howToRecognizeNeglectInANursingHomeResident.metaDescription,
      url: canonicalUrl,
      image: {
        "@type": "ImageObject",
        url: `https://www.carterinjurylaw.com${featuredImage}`,
        contentUrl: `https://www.carterinjurylaw.com${featuredImage}`,
        width: 1000,
        height: 510,
        name: howToRecognizeNeglectInANursingHomeResident.featuredImage.title,
        caption:
          howToRecognizeNeglectInANursingHomeResident.featuredImage.caption,
        description:
          howToRecognizeNeglectInANursingHomeResident.featuredImage.description,
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.carterinjurylaw.com/blog#blog",
        name: "Carter Injury Law Blog",
        url: "https://www.carterinjurylaw.com/blog",
      },
      about: {
        "@type": "Thing",
        name: "Nursing Home Neglect Warning Signs and Florida Chapter 400 Resident Rights",
      },
      keywords: [
        "nursing home neglect Florida",
        "signs of nursing home neglect",
        "Florida Section 400.022 residents rights",
        "nursing home bedsores neglect",
        "Florida Abuse Hotline elderly",
        "Section 400.0236 nursing home statute of limitations",
        "nursing home presuit notice Florida",
        "nursing home neglect attorney Tampa",
      ],
      author: {
        "@type": "Person",
        name: "David Carter",
        url: "https://www.carterinjurylaw.com/david-j-carter",
      },
      publisher: {
        "@type": "Organization",
        name: "Carter Injury Law, P.A.",
        url: "https://www.carterinjurylaw.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.carterinjurylaw.com/assets/site-logo/logo.png",
        },
      },
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      url: canonicalUrl,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function HowToRecognizeNeglectInANursingHomeResident() {
  return (
    <article className="space-y-7">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Intro highlight callout matching Google Doc #faf6ec warm cream styling */}
      <div className="rounded-lg border-l-4 border-[#C8A24A] bg-[#FAF6EC] !p-5 md:!p-6 shadow-sm">
        <p className="!my-0 text-justify leading-relaxed !text-[#0B2545] !text-base md:!text-lg">
          Neglect is care that never happened, so look for what is missing.
          Unexplained weight loss, new bedsores, dehydration, repeated falls,
          soiled linens, missed medications and sudden withdrawal are the
          classic signs. Two together or one that returns after staff promises a
          fix means you should start documenting today.
        </p>
      </div>

      {/* Key Takeaways Card - Deep Navy & Gold matching Google Doc */}
      <div className="overflow-hidden rounded-lg border-y-4 border-[#C8A24A] bg-[#0B2545] !text-white shadow-md">
        <div className="!p-6 md:!p-8">
          <h2
            className="!my-0 !text-sm font-bold uppercase tracking-[0.18em] !text-[#C8A24A] flex items-center gap-2"
            style={{ color: "#C8A24A" }}
          >
            <svg
              className="h-5 w-5 text-[#C8A24A] flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            Key Takeaways
          </h2>
          <ul className="!mt-4 space-y-3 !pl-0 !my-0 !list-none">
            {keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 !text-base !text-white leading-relaxed text-justify"
                style={{ color: "#FFFFFF" }}
              >
                <span className="!mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#C8A24A]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Section 1 */}
      <SectionTitle number="1">
        What Physical Signs of Nursing Home Neglect Should You Look For?
      </SectionTitle>

      <p className="text-justify leading-relaxed font-semibold text-[#1B2639]">
        Check skin, weight, fluids, hygiene, and injuries on every visit. Each
        one traces back to a task staff skipped, and each task leaves a record.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Anyone trying to recognize neglect in a nursing home resident should
        inspect skin, weight, hydration, and hygiene at different hours, since
        night shifts are where staffing gaps hide. Federal regulations define
        neglect as failing to provide the goods and services a resident needs to
        avoid harm, according to the{" "}
        <ExternalLink href="https://elderjustice.usc.edu/wp-content/uploads/2025/09/NCEA-RB-NCEA-Elder-Mistreatment-in-Long-Term-Care-Research-Brief.pdf">
          National Center on Elder Abuse
        </ExternalLink>
        .
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Florida goes further, because{" "}
        <ExternalLink href="https://m.flsenate.gov/Statutes/400.022">
          Section 400.022
        </ExternalLink>{" "}
        protects residents from neglect outright. Bedsores are the clearest
        test.{" "}
        <ExternalLink href="https://www.aarp.org/pri/initiatives/aarp-nursing-home-quality-safety-dashboard/">
          AARP&apos;s third-quarter 2026 dashboard
        </ExternalLink>{" "}
        shows almost 5% of residents nationally with pressure ulcers, yet the
        state range is wide.
      </p>

      {/* Visual Chart 1: Pressure Ulcer Range Graph */}
      <PressureUlcerRangeChart />

      <p className="text-justify leading-relaxed text-gray-700">
        That spread is why a bedsore at your parent&apos;s facility is not bad
        luck. Somebody missed a turn, then a skin check, then a call to the
        nurse.
      </p>

      {/* Physical Signs Table */}
      <div className="overflow-x-auto rounded-lg border border-[#DDD6C3] !mt-6 shadow-sm">
        <table className="min-w-[560px] w-full border-collapse bg-white text-left text-sm md:text-base">
          <thead className="bg-[#0B2545] text-white">
            <tr>
              <th
                className="!px-5 !py-3.5 font-bold !text-white border border-[#DDD6C3]/30"
                style={{ color: "#FFFFFF" }}
              >
                What you see
              </th>
              <th
                className="!px-5 !py-3.5 font-bold !text-white border border-[#DDD6C3]/30"
                style={{ color: "#FFFFFF" }}
              >
                Skipped task
              </th>
              <th
                className="!px-5 !py-3.5 font-bold !text-white border border-[#DDD6C3]/30"
                style={{ color: "#FFFFFF" }}
              >
                Record to request
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDD6C3]">
            {physicalSignsRows.map((row, idx) => (
              <tr
                key={row.sign}
                className={idx % 2 === 0 ? "bg-[#FAF6EC]" : "bg-white"}
              >
                <td className="!px-5 !py-3.5 font-bold text-[#0B2545] border border-[#DDD6C3]">
                  {row.sign}
                </td>
                <td className="!px-5 !py-3.5 text-gray-700 border border-[#DDD6C3]">
                  {row.skippedTask}
                </td>
                <td className="!px-5 !py-3.5 text-gray-700 border border-[#DDD6C3]">
                  {row.record}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-justify !text-sm italic text-gray-600 !mt-2">
        Bring the third column to your next care plan meeting.
      </p>

      {/* Section 2 */}
      <SectionTitle number="2">
        What Behavioral Changes Point to Neglect When a Resident Cannot Tell
        You?
      </SectionTitle>

      <p className="text-justify leading-relaxed font-semibold text-[#1B2639]">
        Withdrawal, fear of one aide, new agitation, and refusing food are
        behavioral signs of neglect. With dementia present in nearly half of
        residents, behavior is the testimony.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Try the three-visit rule. If the same problem appears on three visits,
        whether a dry water pitcher or a call light out of reach, it is a
        pattern, and patterns are far easier to prove. Then read the room. Do
        aides know your parent by name? Does anyone answer the button? Abuse is
        something done to a resident, while neglect is something left undone. It
        hides in plain sight.
      </p>

      {/* Visual Chart 2: Attentive vs Neglectful Facility Comparison */}
      <figure className="!my-6">
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white !p-4 shadow-sm">
          <div className="min-w-[540px] space-y-2.5">
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-3" />
              <div
                className="col-span-4 rounded-lg bg-[#247350] !py-2.5 !px-3 text-center text-xs sm:text-sm font-bold uppercase tracking-wider"
                style={{ color: "#FFFFFF" }}
              >
                ATTENTIVE FACILITY
              </div>
              <div
                className="col-span-5 rounded-lg bg-[#9E3436] !py-2.5 !px-3 text-center text-xs sm:text-sm font-bold uppercase tracking-wider"
                style={{ color: "#FFFFFF" }}
              >
                NEGLECTFUL FACILITY
              </div>
            </div>
            {careComparisonRows.map((row) => (
              <div
                key={row.area}
                className="grid grid-cols-12 gap-2.5 items-stretch"
              >
                <div
                  className="col-span-3 flex items-center justify-center rounded-lg bg-[#0B2545] !py-3 !px-3 text-center text-sm font-bold"
                  style={{ color: "#FFFFFF" }}
                >
                  {row.area}
                </div>
                <div className="col-span-4 flex items-center justify-center rounded-lg bg-[#E3F1EA] !py-3 !px-3 text-center text-sm font-medium text-[#1E563B]">
                  {row.attentive}
                </div>
                <div className="col-span-5 flex items-center justify-center rounded-lg bg-[#F6E4E4] !py-3 !px-3 text-center text-sm font-medium text-[#8B2E2E]">
                  {row.neglectful}
                </div>
              </div>
            ))}
          </div>
        </div>
        <figcaption className="!mt-2 text-center !text-xs md:!text-sm italic text-gray-600">
          Attentive care versus neglectful care.
        </figcaption>
      </figure>

      {/* Section 3 */}
      <SectionTitle number="3">
        Why Neglect Happens in Florida Nursing Homes and How to Test for It
      </SectionTitle>

      <p className="text-justify leading-relaxed font-semibold text-[#1B2639]">
        Neglect is usually a staffing problem, not a character flaw. Test
        staffing with data, because data does not flatter.
      </p>

      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 bg-white !p-5 shadow-sm">
          <h3 className="!mt-0 text-lg md:text-xl font-bold text-[#1B2639]">
            What Research Says
          </h3>
          <p className="text-justify leading-relaxed text-gray-700 !mt-2">
            Privately owned facilities deliver lower quality care than
            not-for-profits, partly through thin staffing. Federal regulators
            then removed a guardrail. A December 2025 rule repealed{" "}
            <ExternalLink href="https://www.federalregister.gov/documents/2025/12/03/2025-21792/medicare-and-medicaid-programs-repeal-of-minimum-staffing-standards-for-long-term-care-facilities">
              the 2024 mandate
            </ExternalLink>{" "}
            of 3.48 nursing hours per resident daily and a registered nurse
            around the clock. What survived is the duty to keep sufficient
            nursing staff, which is exactly what a neglect claim tests.
          </p>
          <p className="!mb-0 text-justify leading-relaxed text-gray-700 !mt-2">
            Nursing homes are no longer required to keep a nurse on-site 24/7 or
            meet strict daily care-hour minimums. Instead, facilities only need
            to provide enough staff to meet residents&apos; basic needs with a
            registered nurse required for just eight hours a day.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-gray-200 bg-white !p-5 shadow-sm">
            <h3 className="!mt-0 text-lg font-bold text-[#1B2639]">
              Payroll-based staffing
            </h3>
            <p className="!mb-0 text-justify leading-relaxed text-gray-700 !mt-2">
              CMS publishes payroll-based staffing data behind Care
              Compare&apos;s star ratings, so compare it with what the
              administrator says about your parent&apos;s hall. Large gaps
              between posted and observed staffing deserve a written question.
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white !p-5 shadow-sm">
            <h3 className="!mt-0 text-lg font-bold text-[#1B2639]">
              Agency for Health Care Administration
            </h3>
            <p className="!mb-0 text-justify leading-relaxed text-gray-700 !mt-2">
              In Florida, the Agency for Health Care Administration&apos;s Find
              Inspection Reports tool shows each home&apos;s Statement of
              Deficiencies. Read it for scope and severity ratings and for
              repeat citations, because repeat findings show a pattern.
            </p>
          </div>
        </div>
      </div>

      {/* Mid-Article CTA Box matching Google Doc Table [24] */}
      <div className="!my-8 rounded-xl border-y-4 border-[#C8A24A] bg-[#0B2545] !p-6 md:!p-8 text-center !text-white shadow-md">
        <h3
          className="!mt-0 !text-xl md:!text-2xl font-bold !text-white"
          style={{ color: "#FFFFFF" }}
        >
          Seeing these signs right now?
        </h3>
        <p
          className="!mx-auto !mt-2 max-w-2xl text-base !text-gray-200 leading-relaxed text-center"
          style={{ color: "#E5E7EB" }}
        >
          Speak with a Tampa Bay nursing home neglect attorney today. Free,
          confidential, and no fee unless we win.
        </p>
        <div className="!mt-4 flex flex-wrap items-center justify-center gap-4 text-base md:text-lg font-bold">
          <a
            href="tel:+18139220228"
            className="hover:underline !text-[#C8A24A]"
            style={{ color: "#C8A24A" }}
          >
            (813) 922-0228
          </a>
          <span className="text-gray-400">|</span>
          <Link
            href="/contact"
            className="inline-block rounded-md bg-[#EC1D21] !px-5 !py-2.5 text-sm md:text-base font-bold !text-white !no-underline shadow hover:bg-[#B91C1C] transition"
            style={{ color: "#FFFFFF" }}
          >
            Request a case review
          </Link>
        </div>
      </div>

      {/* Section 4 */}
      <SectionTitle number="4">
        What to Do the Day You Suspect Neglect
      </SectionTitle>

      <p className="text-justify leading-relaxed font-semibold text-[#1B2639]">
        Document first, report second, and never wait for certainty. Call 911 if
        there is immediate danger.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Photograph injuries and date everything. Report to the Florida Abuse
        Hotline at{" "}
        <a
          href="tel:+18009622873"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          1-800-962-2873
        </a>{" "}
        and press 2 for elderly or vulnerable adults, or{" "}
        <ExternalLink href="https://myflfamilies.com/services/abuse/adult-protective-services/how-report-adult-abuse">
          file online through the Department of Children and Families
        </ExternalLink>
        . The Long-Term Care Ombudsman, at{" "}
        <a
          href="tel:+18888310404"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          1-888-831-0404
        </a>
        , investigates confidentially and at no charge. Then request the chart
        in writing and be specific, such as the sore&apos;s location and the
        date you noticed it.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Skip accusations at the bedside. Ask a physician for an independent exam
        and have it noted in the medical record. Under Section 400.145, the
        facility must furnish a current resident&apos;s records within 14
        working days.
      </p>

      {/* Visual Chart 3: First-Week Sequence 6-Step Flow Chart */}
      <figure className="!my-6 rounded-lg border border-[#DDD6C3] bg-white !p-5 md:!p-6 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 !pt-2">
          {firstWeekSteps.map((step) => (
            <div
              key={step.num}
              className={`relative rounded-xl !px-5 !pb-5 !pt-8 text-center shadow-sm flex flex-col items-center justify-center min-h-[120px] ${
                step.final
                  ? "bg-[#C8A24A] text-[#0B2545]"
                  : "bg-[#0B2545] !text-white"
              }`}
            >
              <span
                className={`absolute -top-3 left-3 inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-full border-2 border-[#C8A24A] !px-2 text-sm font-bold ${
                  step.final
                    ? "bg-[#0B2545] !text-white"
                    : "bg-[#C8A24A] text-[#0B2545]"
                }`}
                style={{ color: step.final ? "#FFFFFF" : "#0B2545" }}
              >
                {step.num}
              </span>
              <div
                className="text-sm md:text-base font-bold leading-snug"
                style={{ color: step.final ? "#0B2545" : "#FFFFFF" }}
              >
                {step.label}
              </div>
            </div>
          ))}
        </div>
        <figcaption className="!mt-4 text-center !text-xs md:!text-sm italic text-gray-600">
          Your first-week sequence.
        </figcaption>
      </figure>

      {/* Before / After Documentation Comparison Card */}
      <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm !my-6">
        <div className="grid md:grid-cols-2">
          <div className="border-b md:border-b-0 md:border-r border-gray-200 border-t-4 border-t-[#9E3436] bg-[#F6E4E4] !p-6">
            <div className="rounded-md bg-[#9E3436] !py-2 !px-4 text-center">
              <h3
                className="!text-sm font-bold uppercase tracking-wider !text-white !my-0"
                style={{ color: "#FFFFFF" }}
              >
                Before you document
              </h3>
            </div>
            <p className="!mb-0 !mt-4 text-justify text-base leading-relaxed text-gray-800">
              You tell an aide the room smelled. You text a vague complaint.
              Someone promises to look into it. Nothing exists on paper.
            </p>
          </div>
          <div className="border-t-4 border-t-[#247350] bg-[#E3F1EA] !p-6">
            <div className="rounded-md bg-[#247350] !py-2 !px-4 text-center">
              <h3
                className="!text-sm font-bold uppercase tracking-wider !text-white !my-0"
                style={{ color: "#FFFFFF" }}
              >
                After you document
              </h3>
            </div>
            <p className="!mb-0 !mt-4 text-justify text-base leading-relaxed text-gray-800">
              Dated photos. A written records request. A Hotline report number.
              An independent nurse&apos;s exam. A paper trail the facility
              cannot rewrite.
            </p>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <SectionTitle number="5">
        How Long Do You Have to Act and What Happens Before You Can Sue?
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        <strong className="text-[#1B2639]">
          Generally two years from the incident or its discovery, with a
          four-year ceiling under{" "}
          <ExternalLink href="https://www.flsenate.gov/Laws/Statutes/2025/400.0236">
            Section 400.0236
          </ExternalLink>
          .
        </strong>{" "}
        Proof of fraudulent concealment adds two years from discovery, limited
        at six years total. The section itself offers no tolling for a
        resident&apos;s incapacity, so assume the clock is running.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Before filing, Section 400.0233 requires a certified-mail notice backed
        by counsel&apos;s good-faith certificate, then a 75-day evaluation
        period that tolls the limitations clock, then mediation, which must
        occur within 30 days after the facility responds unless extended. Only a
        lawyer can certify that notice, so call early. That notice is also your
        first leverage, because the facility must evaluate the claim in good
        faith.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Chapter 400 gives families punitive damages and faces special pleading
        rules under Section 400.0237. Our surveys say families who call for
        legal help first noticed warning signs months earlier. Expect the
        defense to blame age and illness, and expect an arbitration clause in
        the admission papers. If your loved one died, the estate may bring a{" "}
        <Link
          href="/tampa-wrongful-death-car-accident-lawyer"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          wrongful death claim
        </Link>
        , which is different from ordinary{" "}
        <Link
          href="/areas-of-practice/medical-malpractice"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          medical malpractice
        </Link>
        .
      </p>

      {/* Section 6 */}
      <SectionTitle number="6">
        Carter Injury Law Is Built for These Cases
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        Neglect cases are won in records, not outrage. David Carter has spent
        more than ten years representing injured people in accident, medical
        malpractice and wrongful death cases. The same disciplines a neglect
        claim blends and Carter Injury Law lists nursing home abuse among its
        practice areas.
      </p>

      {/* Arbitration Highlight Callout matching Google Doc #efefef box */}
      <div className="rounded-lg border-l-4 border-[#0B2545] bg-[#EFEFEF] !p-5 md:!p-6 shadow-sm">
        <p className="!my-0 text-justify leading-relaxed text-gray-800">
          Even if you signed an arbitration clause during a stressful hospital
          discharge, it may not hold up in a Florida court. Judges can throw out
          agreements signed by a family member who lacked legal power of
          attorney. That illegally limits statutory damages under Chapter 400.{" "}
          <strong className="text-[#0B2545]">
            Never assume an arbitration form blocks your right to sue.
          </strong>
        </p>
      </div>

      <p className="text-justify leading-relaxed text-gray-700">
        Clients praise his communication and trial preparation. The firm is paid
        only if you win, with no upfront fees. Offices sit at 3114 N. Boulevard
        in Tampa and, by appointment, at 801 W. Bay Drive in Largo.{" "}
        <Link
          href="/tampa-personal-injury-lawyers-firm"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          Learn more about the firm
        </Link>
        .
      </p>

      {/* 3 Deep Navy Stat Cards matching Google Doc Table [39] */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 !my-6">
        {nursingHomeStats.map((stat) => (
          <div
            key={stat.value}
            className="rounded-lg border-t-4 border-[#C8A24A] bg-[#0B2545] !p-6 shadow-md"
          >
            <div
              className="!text-3xl font-bold leading-tight"
              style={{ color: "#C8A24A" }}
            >
              {stat.value}
            </div>
            <div
              className="!mt-2 !text-sm leading-relaxed text-justify"
              style={{ color: "#FFFFFF" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <p className="text-justify !text-sm italic text-gray-600">
        Sources include the National Center on Elder Abuse, CMS, and the Florida
        Statutes.
      </p>

      {/* Section 7: FAQs */}
      <SectionTitle number="7">Frequently Asked Questions</SectionTitle>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.q}
            className="rounded-md border border-gray-200 bg-white !p-5 shadow-sm"
          >
            <h3 className="!mt-0 !text-lg font-bold text-[#1B2639]">{faq.q}</h3>
            <p className="!mb-0 text-justify text-base text-gray-700 leading-7 !mt-2">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      {/* Final Call to Action Box matching Google Doc Table [48] & template */}
      <div className="!my-10 rounded-xl border-y-4 border-[#C8A24A] bg-[#0B2545] !p-8 text-center !text-white shadow-lg">
        <h2
          className="!mt-0 text-2xl font-bold !text-white md:text-3xl"
          style={{ color: "#FFFFFF" }}
        >
          Your loved one deserves better care.
        </h2>
        <p
          className="!mx-auto !mt-3 max-w-2xl text-base !text-gray-200 leading-relaxed text-center"
          style={{ color: "#E5E7EB" }}
        >
          Call Carter Injury Law for a free, confidential case evaluation, any
          hour.
        </p>
        <div className="!mt-5 flex flex-wrap justify-center items-center gap-4 text-lg font-bold !text-[#C8A24A]">
          <a
            href="tel:+18139220228"
            className="hover:underline flex items-center gap-2 !text-[#C8A24A]"
            style={{ color: "#C8A24A" }}
          >
            <svg
              className="w-5 h-5 !text-[#C8A24A]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
            </svg>
            (813) 922-0228
          </a>
          <span className="text-gray-400">|</span>
          <a
            href="tel:+17279551922"
            className="hover:underline flex items-center gap-2 !text-[#C8A24A]"
            style={{ color: "#C8A24A" }}
          >
            <svg
              className="w-5 h-5 !text-[#C8A24A]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
            </svg>
            (727) 955-1922
          </a>
        </div>
        <p
          className="!mt-3 !text-sm !text-gray-300 text-center"
          style={{ color: "#D1D5DB" }}
        >
          3114 N. Boulevard, Tampa, FL 33603 &nbsp;|&nbsp; carterinjurylaw.com
        </p>
        <div className="!mt-6">
          <Link
            href="/contact"
            className="inline-block rounded-md bg-[#EC1D21] !px-8 !py-3.5 text-base font-bold !text-white shadow-md hover:bg-[#B91C1C] !no-underline transition duration-200"
            style={{ color: "#FFFFFF" }}
          >
            Message us
          </Link>
        </div>
      </div>

      {/* Legal Disclaimer */}
      <p className="rounded-md bg-gray-50 !p-4 !text-sm text-gray-600 text-justify !mt-6">
        <strong className="text-[#1B2639]">Disclaimer:</strong> This article is
        general information, not legal advice. Testimonials and prior results do
        not guarantee a similar outcome. Contact Carter Injury Law for your
        specific situation.
      </p>
    </article>
  );
}
