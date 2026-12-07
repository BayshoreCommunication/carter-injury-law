import Link from "next/link";
import type { ReactNode } from "react";

const featuredImage =
  "/assets/static-blogs/what-if-a-driver-blames-a-pedestrian-for-the-accident-fl.webp";

const canonicalUrl =
  "https://www.carterinjurylaw.com/blog/what-if-a-driver-blames-a-pedestrian-for-the-accident";

export const whatIfADriverBlamesAPedestrianForTheAccident = {
  slug: "what-if-a-driver-blames-a-pedestrian-for-the-accident",
  title: "What If a Driver Blames a Pedestrian for the Accident?",
  category: "Personal Injury",
  published: true,
  createdAt: "2026-12-07T12:00:00.000Z",
  updatedAt: "2026-12-07T12:00:00.000Z",
  shortDescription:
    "A driver blames a pedestrian in Florida? Learn how the 51% rule, PIP and evidence decide who pays | Carter Injury Law, Tampa. Free case reviews.",
  metaTitle: "Driver Blames a Pedestrian in Florida? Know Your Rights",
  metaDescription:
    "A driver blames a pedestrian in Florida? Learn how the 51% rule, PIP and evidence decide who pays | Carter Injury Law, Tampa. Free case reviews.",
  canonicalUrl,
  featuredImage: {
    image: {
      url: featuredImage,
    },
    altText:
      "Driver arguing from a car window with a female pedestrian at a crosswalk beside a gavel, car keys, and an accident report.",
    title: "What If a Driver Blames a Pedestrian for the Accident?",
    description:
      "Learn what happens when a driver blames a pedestrian for a Florida car accident, including comparative negligence laws, gathering evidence, and protecting your injury claim.",
    caption:
      "Understand Florida comparative fault rules and how to protect your legal rights if a driver blames you for a pedestrian accident.",
  },
  body: "<p>If a driver claims that you were at fault then the court (jury or insurance company) will apportion liability as a percentage of fault. As long as you are 50% or less at fault, you will still receive compensation for your injuries. However, you will have to deduct your percentage of fault. It is based on factual evidence.</p>",
};

const keyTakeaways = [
  "Blame from a driver or Insurance company is a claim, not a finding. The police report is not final either.",
  "Since March 24, 2023, anyone found more than 50% at fault recovers nothing.",
  "Drivers must use due care around pedestrians under Fla. Stat. 316.130.",
  "PIP can pay medical bills regardless of blame, but only if treatment starts within 14 days.",
  "Video, vehicle data, and witnesses beat a driver's story. Most negligence suits have a two-year deadline.",
] as const;

const crashStats = [
  {
    value: "614",
    label: "Florida pedestrian deaths in 2025",
  },
  {
    value: "10,736",
    label: "pedestrian crashes statewide in 2025",
  },
  {
    value: "51%",
    label: "fault share that bars recovery",
  },
  {
    value: "14 days",
    label: "to begin treatment for PIP",
  },
] as const;

const faultRecoveryRows = [
  {
    fault: "0 %",
    recovery: "$200,000",
    result: "Full recovery",
    barred: false,
  },
  {
    fault: "20 %",
    recovery: "$160,000",
    result: "Reduced by one fifth",
    barred: false,
  },
  {
    fault: "40 %",
    recovery: "$120,000",
    result: "Reduced by two fifths",
    barred: false,
  },
  {
    fault: "50 %",
    recovery: "$100,000",
    result: "Last recoverable share",
    barred: false,
  },
  {
    fault: "51 %",
    recovery: "$0",
    result: "Barred entirely",
    barred: true,
  },
] as const;

const dutiesComparisonRows = [
  {
    location: "Marked crosswalk with a signal",
    driverMust: "Stop and stay stopped for a walker with the signal",
    pedestrianMust: "Obey the pedestrian signal",
  },
  {
    location: "Unmarked crosswalk at an intersection",
    driverMust: "Yield, slowing or stopping if needed",
    pedestrianMust: "Do not step into the path of a vehicle too close to yield",
  },
  {
    location: "Mid-block, outside a crosswalk",
    driverMust: "Still use due care to avoid a collision",
    pedestrianMust: "Yield to vehicles on the roadway",
  },
  {
    location: "Between two signaled intersections",
    driverMust: "Still use due care to avoid a collision",
    pedestrianMust: "Cross only at a marked crosswalk",
  },
] as const;

const actionSteps = [
  {
    num: "1",
    text: "Get medical care within 14 days. It protects your PIP benefits and proves your injuries.",
  },
  {
    num: "2",
    text: "Follow your doctor's advice. Skipped treatment gives Insurance companies another argument.",
  },
  {
    num: "3",
    text: "Save evidence. Photograph the scene and your injuries, and keep the clothes and shoes you wore.",
  },
  {
    num: "4",
    text: "Find witnesses and nearby cameras. Footage can be erased fast.",
  },
  {
    num: "5",
    text: "Say little to Insurance companies and nothing on social media.",
  },
  {
    num: "6",
    text: "Call a pedestrian accident lawyer early so evidence is preserved.",
  },
] as const;

const resolutionFlowSteps = [
  { num: "1", label: "Crash, 911 call and police report", final: false },
  { num: "2", label: "Medical care within 14 days", final: false },
  { num: "3", label: "PIP claim opened with your insurer", final: false },
  { num: "4", label: "Video, vehicle data and witnesses secured", final: false },
  { num: "5", label: "Demand sent to the driver's insurer", final: false },
  { num: "6", label: "Settlement, or suit within 2 years", final: true },
] as const;

const faqs = [
  {
    q: "Can I recover if I was cited for jaywalking?",
    a: "Yes, if a jury places your fault at 50% or less. A citation is evidence rather than a verdict, and PIP pays regardless of fault.",
  },
  {
    q: "What if the driver left the scene?",
    a: "Call the police immediately and get treatment. PIP and your uninsured motorist coverage may still respond. And the nearby video can identify the vehicle.",
  },
  {
    q: "Can family members file if a pedestrian dies?",
    a: "A personal representative can bring a Florida wrongful death claim for the family, and the filing deadline is also two years.",
  },
  {
    q: "How much does a pedestrian accident lawyer cost in Tampa?",
    a: "In Carter Injury Law you pay nothing upfront and the firm gets paid only if you win your case.",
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

function RecoveryByFaultChart() {
  const yTicks = [225, 200, 175, 150, 125, 100, 75, 50, 25, 0];
  const xTicks = [0, 20, 40, 60, 80, 100];
  const left = 64;
  const right = 680;
  const top = 20;
  const bottom = 250;
  const chartW = right - left;
  const chartH = bottom - top;

  const xPos = (pct: number) => left + (pct / 100) * chartW;
  const yPos = (k: number) => bottom - (k / 225) * chartH;

  const points = [
    { pct: 0, val: 200, label: "$200,000" },
    { pct: 20, val: 160, label: "$160,000" },
    { pct: 40, val: 120, label: "$120,000" },
    { pct: 50, val: 100, label: "$100,000" },
  ];

  const x50 = xPos(50);
  const x51 = xPos(51);

  return (
    <figure className="my-6 rounded-lg border border-[#DDD6C3] bg-white !p-4 md:!p-6 shadow-sm">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 720 305"
          className="h-auto w-full min-w-[520px]"
          role="img"
          aria-label="Range graph of recovery by pedestrian fault share showing $200,000 at 0 percent down to $100,000 at 50 percent, then dropping to $0 from 51 to 100 percent"
        >
          {/* Recoverable and barred background zones */}
          <rect
            x={left}
            y={top}
            width={x50 - left}
            height={chartH}
            fill="#E6F2EA"
            fillOpacity={0.65}
          />
          <rect
            x={x50}
            y={top}
            width={right - x50}
            height={chartH}
            fill="#FBEAE7"
            fillOpacity={0.7}
          />

          {/* Horizontal gridlines & Y-axis labels */}
          {yTicks.map((val) => {
            const y = yPos(val);
            return (
              <g key={val}>
                <line
                  x1={left}
                  y1={y}
                  x2={right}
                  y2={y}
                  stroke="#CBD5E1"
                  strokeWidth={val === 0 ? 1.5 : 0.75}
                />
                <text
                  x={left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill="#475569"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Y-axis border */}
          <line
            x1={left}
            y1={top}
            x2={left}
            y2={bottom}
            stroke="#94A3B8"
            strokeWidth={1.25}
          />

          {/* X-axis ticks & labels */}
          {xTicks.map((pct) => {
            const x = xPos(pct);
            return (
              <g key={pct}>
                <line
                  x1={x}
                  y1={bottom}
                  x2={x}
                  y2={bottom + 6}
                  stroke="#64748B"
                  strokeWidth={1.25}
                />
                <text
                  x={x}
                  y={bottom + 22}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#475569"
                >
                  {pct}
                </text>
              </g>
            );
          })}

          {/* Axis titles */}
          <text
            x={18}
            y={top + chartH / 2}
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            fill="#475569"
            transform={`rotate(-90 18 ${top + chartH / 2})`}
          >
            Recovery ($ thousands)
          </text>
          <text
            x={left + chartW / 2}
            y={296}
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            fill="#475569"
          >
            Pedestrian share of fault (percent)
          </text>

          {/* Zone callout labels */}
          <text
            x={left + (x50 - left) / 2}
            y={202}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="#1E6B5C"
          >
            Recoverable range
          </text>
          <text
            x={left + (x50 - left) / 2}
            y={220}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="#1E6B5C"
          >
            0 to 50 percent
          </text>

          <text
            x={x50 + (right - x50) / 2}
            y={128}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="#A63429"
          >
            Barred range
          </text>
          <text
            x={x50 + (right - x50) / 2}
            y={146}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="#A63429"
          >
            51 to 100 percent
          </text>

          {/* Recoverable solid line (0% to 50%) */}
          <polyline
            fill="none"
            stroke="#0F2A43"
            strokeWidth={3.25}
            points={points.map((p) => `${xPos(p.pct)},${yPos(p.val)}`).join(" ")}
          />

          {/* Cliff drop dashed line (50% to 51%) */}
          <line
            x1={x50}
            y1={yPos(100)}
            x2={x51}
            y2={yPos(0)}
            stroke="#0F2A43"
            strokeWidth={2.25}
            strokeDasharray="6 5"
          />

          {/* Barred flat zero line (51% to 100%) */}
          <line
            x1={x51}
            y1={yPos(0)}
            x2={right}
            y2={yPos(0)}
            stroke="#0F2A43"
            strokeWidth={2.5}
          />

          {/* Data point dots & labels */}
          {points.map((p) => (
            <g key={p.pct}>
              <circle
                cx={xPos(p.pct)}
                cy={yPos(p.val)}
                r={5.5}
                fill="#C8A24A"
                stroke="#FFFFFF"
                strokeWidth={2}
              />
              <text
                x={xPos(p.pct) + 10}
                y={yPos(p.val) - 10}
                fontSize="12"
                fontWeight="700"
                fill="#0F2A43"
              >
                {p.label}
              </text>
            </g>
          ))}
          <circle
            cx={x51}
            cy={yPos(0)}
            r={4.5}
            fill="#C8A24A"
            stroke="#FFFFFF"
            strokeWidth={1.75}
          />
        </svg>
      </div>
      <figcaption className="mt-2 text-center text-xs md:text-sm italic text-gray-600">
        Range graph of recovery by pedestrian fault share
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
          name: whatIfADriverBlamesAPedestrianForTheAccident.title,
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
      headline: whatIfADriverBlamesAPedestrianForTheAccident.title,
      name: whatIfADriverBlamesAPedestrianForTheAccident.metaTitle,
      description: whatIfADriverBlamesAPedestrianForTheAccident.metaDescription,
      url: canonicalUrl,
      image: {
        "@type": "ImageObject",
        url: `https://www.carterinjurylaw.com${featuredImage}`,
        contentUrl: `https://www.carterinjurylaw.com${featuredImage}`,
        width: 1000,
        height: 510,
        name: whatIfADriverBlamesAPedestrianForTheAccident.featuredImage.title,
        caption:
          whatIfADriverBlamesAPedestrianForTheAccident.featuredImage.caption,
        description:
          whatIfADriverBlamesAPedestrianForTheAccident.featuredImage
            .description,
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.carterinjurylaw.com/blog#blog",
        name: "Carter Injury Law Blog",
        url: "https://www.carterinjurylaw.com/blog",
      },
      about: {
        "@type": "Thing",
        name: "Florida Pedestrian Accident Comparative Negligence and Fault Disputes",
      },
      keywords: [
        "driver blames pedestrian Florida",
        "Florida comparative negligence pedestrian",
        "Florida 51 percent rule pedestrian accident",
        "Fla Stat 316.130 pedestrian right of way",
        "Florida PIP 14 day rule pedestrian",
        "pedestrian accident lawyer Tampa",
        "jaywalking comparative fault Florida",
        "pedestrian injury claim Tampa Bay",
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
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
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

export default function WhatIfADriverBlamesAPedestrianForTheAccident() {
  return (
    <article className="space-y-7">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Intro highlight paragraph matching Google Doc warm cream styling and justify alignment */}
      <div className="rounded-lg border-l-4 border-[#C8A24A] bg-[#F7F3EA] !p-5 md:!p-6 shadow-sm">
        <p className="!my-0 text-justify leading-relaxed text-[#0F2A43] text-base md:text-lg">
          If a driver claims that you were at fault then the court (jury or
          insurance company) will apportion liability as a percentage of fault.
          As long as you are 50% or less at fault, you will still receive
          compensation for your injuries. However, you will have to deduct your
          percentage of fault. It is based on factual evidence.
        </p>
      </div>

      {/* Key Takeaways Card - Deep Navy & Gold matching Google Doc */}
      <div className="overflow-hidden rounded-lg border-y-4 border-[#C8A24A] bg-[#0F2A43] !text-white shadow-md">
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
            KEY TAKEAWAYS
          </h2>
          <ul className="mt-4 space-y-3 !pl-0 !my-0 list-none">
            {keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 !text-base !text-white leading-relaxed"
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
        Does a Driver Blaming You Mean You Caused the Crash?
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        No. Blame is just a claim. Drivers repeat the same lines. The walker
        darted out. Wore dark clothes. It can be caused by looking at a phone.
        Crossed outside the crosswalk. Some of it may be true. However, much of
        it cannot be proven. The driver has a reason to blame, and the insurance
        company behind the driver has a financial reason.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        It&rsquo;s dark clothing, a phone in your hand, or a mid-block crossing
        can raise your share of fault. None of them erases the driver&apos;s
        duty to watch the road. A police report doesn&rsquo;t settle it either.
        Officers make quick calls at the scene, and insurance companies often
        disagree with them.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Most drivers think an insurance adjuster&rsquo;s job is to figure out
        what happened. In reality, their job is to find 51% of the blame to pin
        on you so they don&rsquo;t have to pay a dime.
      </p>

      <p className="text-justify !text-sm italic text-gray-600">
        Sources include{" "}
        <ExternalLink href="https://www.flhsmv.gov/traffic-crash-reports/crash-dashboard/">
          FLHSMV crash dashboard data
        </ExternalLink>{" "}
        and Florida statutes.
      </p>

      {/* 4 Key Stat Cards - Warm Cream & Gold Accent matching Google Doc */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 !my-6">
        {crashStats.map((stat) => (
          <div
            key={stat.value}
            className="rounded-lg border border-[#DDD6C3] bg-[#F7F3EA] !p-5 text-center shadow-sm"
          >
            <div
              className="!text-3xl font-bold leading-tight"
              style={{ color: "#9A7A22" }}
            >
              {stat.value}
            </div>
            <div className="!mt-2 !text-sm leading-snug text-[#0F2A43] font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Recorded Statement Callout */}
      <div className="rounded-lg border-l-4 border-[#EC1D21] bg-[#FBF3E1]/70 !p-5 md:!p-6 shadow-sm">
        <h3 className="!mt-0 text-xl font-bold text-[#1B2639]">
          About the recorded statement
        </h3>
        <p className="!mb-0 mt-2 text-justify leading-relaxed text-gray-700">
          Do not give the driver&apos;s Insurance company a recorded statement
          before you know your rights. A friendly question can turn one careless
          sentence, like I did not see the car, into a fault percentage.
          Politely decline and refer them to your lawyer.
        </p>
      </div>

      {/* Two Versions Of Same Crash - BEFORE / AFTER Comparison Card */}
      <div className="mt-8">
        <h3 className="text-xl font-bold text-[#1B2639] mb-4">
          Two Versions Of Same Crash
        </h3>
        <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
          <div className="grid md:grid-cols-2">
            <div className="border-b md:border-b-0 md:border-r border-gray-200 border-t-4 border-t-[#B5483A] bg-[#FBEAE7] !p-6">
              <div className="rounded-md bg-[#B5483A] !py-2 !px-4 text-center">
                <h4
                  className="text-sm font-bold uppercase tracking-wider !text-white !my-0"
                  style={{ color: "#FFFFFF" }}
                >
                  BEFORE
                </h4>
              </div>
              <p className="!mb-0 mt-4 text-justify text-base leading-relaxed text-gray-800">
                The driver tells the adjuster the pedestrian ran into traffic.
                Adjuster assigns 60 % fault to the walker. Offer on the table,
                zero.
              </p>
            </div>
            <div className="border-t-4 border-t-[#2F7F79] bg-[#E6F2EA] !p-6">
              <div className="rounded-md bg-[#2F7F79] !py-2 !px-4 text-center">
                <h4
                  className="text-sm font-bold uppercase tracking-wider !text-white !my-0"
                  style={{ color: "#FFFFFF" }}
                >
                  AFTER
                </h4>
              </div>
              <p className="!mb-0 mt-4 text-justify text-base leading-relaxed text-gray-800">
                The corner camera shows a walk signal. Vehicle data shows a late
                brake. Fault shifts to the driver and the claim moves at full
                value.
              </p>
            </div>
          </div>
        </div>
        <p className="!mt-2 !text-xs md:!text-sm italic text-gray-600 text-justify">
          Illustrative scenario.
        </p>
      </div>

      {/* Section 2 */}
      <SectionTitle number="2">
        Florida&apos;s 51% Rule Explained in Plain English
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        Florida calls it modified comparative negligence. It means a jury gives
        everyone a share of fault. Before March 24, 2023, you could recover even
        if you were mostly to blame. HB 837 changed that, as the{" "}
        <ExternalLink href="https://www.americanbar.org/groups/litigation/resources/newsletters/products-liability/summer2023-big-changes-in-florida-tort-law">
          American Bar Association&apos;s litigation section
        </ExternalLink>{" "}
        noted. Now more than 50% fault means no recovery. Our guide to{" "}
        <Link
          href="/blog/florida-comparative-fault-accident-compensation"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          Florida comparative fault
        </Link>{" "}
        covers the details.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Say your damages are $200,000. Every ten points of blame costs you
        $20,000, until the 51% rule costs you everything.
      </p>

      {/* Fault Recovery Math Table */}
      <div className="overflow-x-auto rounded-lg border border-[#DDD6C3] mt-6 shadow-sm">
        <table className="min-w-[540px] w-full border-collapse bg-white text-left text-sm md:text-base">
          <thead className="bg-[#0F2A43] text-white">
            <tr>
              <th
                className="!px-5 !py-3.5 font-bold !text-white border border-[#DDD6C3]/30"
                style={{ color: "#FFFFFF" }}
              >
                Your share of fault
              </th>
              <th
                className="!px-5 !py-3.5 font-bold !text-white border border-[#DDD6C3]/30"
                style={{ color: "#FFFFFF" }}
              >
                Recovery on a $200,000 claim
              </th>
              <th
                className="!px-5 !py-3.5 font-bold !text-white border border-[#DDD6C3]/30"
                style={{ color: "#FFFFFF" }}
              >
                Result
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDD6C3]">
            {faultRecoveryRows.map((row, idx) => (
              <tr
                key={row.fault}
                className={
                  row.barred
                    ? "bg-[#FBEAE7]"
                    : idx % 2 === 1
                      ? "bg-[#F7F3EA]"
                      : "bg-white"
                }
              >
                <td
                  className={`!px-5 !py-3.5 border border-[#DDD6C3] ${
                    row.barred
                      ? "font-bold text-[#B5483A]"
                      : "font-medium text-gray-800"
                  }`}
                >
                  {row.fault}
                </td>
                <td
                  className={`!px-5 !py-3.5 font-bold border border-[#DDD6C3] ${
                    row.barred ? "text-[#B5483A]" : "text-[#0F2A43]"
                  }`}
                >
                  {row.recovery}
                </td>
                <td
                  className={`!px-5 !py-3.5 border border-[#DDD6C3] ${
                    row.barred
                      ? "font-bold text-[#B5483A]"
                      : "text-gray-700"
                  }`}
                >
                  {row.result}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="!text-xs md:!text-sm italic text-gray-600 text-justify !mt-2">
        Illustrative math under Fla. Stat. 768.81(6).
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Partial blame is not the end of a claim. A walker found 30% at fault
        still recovered 70% of the damages. Insurance companies plan around it.
        Know your number before any negotiation really starts.
      </p>

      {/* Visual Chart 1: Range Graph of Recovery by Pedestrian Fault Share */}
      <RecoveryByFaultChart />

      {/* Section 3 */}
      <SectionTitle number="3">
        What Do Florida Laws Say Drivers and Walkers Must Do?
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        <ExternalLink href="https://flsenate.gov/Laws/Statutes/2025/0316.130">
          Under Fla. Stat. 316.130
        </ExternalLink>{" "}
        drivers must take all reasonable precautions to avoid hitting
        pedestrians, give appropriate horn signals and exercise additional
        caution when near children and confused pedestrians. They must also give
        way to pedestrians in both marked and unmarked crosswalks. Pedestrians
        have a duty to obey signals. If there are particular dangers such as
        crowds, schools or poor lighting drivers must reduce their speed.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        In our view, a walker&apos;s mistake does not cancel the driver&apos;s
        duty to avoid a crash. Many Tampa Bay roads have long gaps between
        crosswalks. So, people cross where they can. The real question is
        whether the driver was paying attention.
      </p>

      {/* Visual Chart 2: Comparison Chart of Driver and Pedestrian Duties */}
      <figure className="my-6">
        <div className="overflow-x-auto rounded-lg border border-[#DDD6C3] shadow-sm">
          <table className="min-w-[600px] w-full border-collapse text-center text-sm md:text-base">
            <thead className="bg-[#0F2A43] text-white">
              <tr>
                <th
                  className="!px-4 !py-3.5 font-bold !text-white border-r-4 border-white"
                  style={{ color: "#FFFFFF" }}
                >
                  Where the crash happens
                </th>
                <th
                  className="!px-4 !py-3.5 font-bold !text-white border-r-4 border-white"
                  style={{ color: "#FFFFFF" }}
                >
                  The driver must
                </th>
                <th
                  className="!px-4 !py-3.5 font-bold !text-white"
                  style={{ color: "#FFFFFF" }}
                >
                  The pedestrian must
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-4 divide-white">
              {dutiesComparisonRows.map((row) => (
                <tr key={row.location}>
                  <td className="!px-4 !py-4 bg-[#F7F3EA] font-bold text-[#0F2A43] border-r-4 border-white">
                    {row.location}
                  </td>
                  <td className="!px-4 !py-4 bg-[#E8EFF7] text-gray-800 border-r-4 border-white">
                    {row.driverMust}
                  </td>
                  <td className="!px-4 !py-4 bg-[#F5E9CE] text-gray-800">
                    {row.pedestrianMust}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figcaption className="mt-2 text-center text-xs md:text-sm italic text-gray-600">
          Comparison chart of driver and pedestrian duties
        </figcaption>
      </figure>

      {/* Section 4 */}
      <SectionTitle number="4">
        What Should You Do Right Now If You Are Being Blamed?
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        Act fast because evidence disappears quickly. The order we would follow.
      </p>

      <div className="space-y-3 mt-4">
        {actionSteps.map((step) => (
          <div
            key={step.num}
            className="flex items-start sm:items-center rounded-lg border border-gray-200 bg-[#EEF1F7]/70 !p-4 shadow-sm gap-4 transition hover:bg-[#EEF1F7]"
          >
            <div
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#0F2A43] text-lg font-bold !text-[#C8A24A] shadow-inner"
              style={{ color: "#C8A24A" }}
            >
              {step.num}
            </div>
            <p className="!my-0 text-left text-base text-gray-800 leading-relaxed">
              {step.text}
            </p>
          </div>
        ))}
      </div>

      <p className="text-justify leading-relaxed text-gray-700 mt-4">
        Our guide to{" "}
        <Link
          href="/blog/what-evidence-is-most-important-in-a-florida-car-accident-case"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          the most important evidence in a Florida car accident case
        </Link>{" "}
        tells you what matters most. Carter Injury Law builds pedestrian claims
        from police reports, witness statements and expert testimony.
      </p>

      {/* Visual Chart 3: Flow Chart From Crash to Resolution */}
      <figure className="!my-6 rounded-lg border border-[#DDD6C3] bg-white !p-5 md:!p-6 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 !pt-2">
          {resolutionFlowSteps.map((step) => (
            <div
              key={step.num}
              className={`relative rounded-xl !px-5 !pb-5 !pt-8 text-center shadow-sm flex flex-col items-center justify-center min-h-[116px] ${
                step.final
                  ? "bg-[#C8A24A] text-[#0F2A43]"
                  : "bg-[#0F2A43] !text-white"
              }`}
            >
              <span
                className={`absolute -top-3 left-3 inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-full border-2 border-[#C8A24A] !px-2 text-sm font-bold ${
                  step.final
                    ? "bg-[#0F2A43] !text-white"
                    : "bg-white text-[#0F2A43]"
                }`}
                style={step.final ? { color: "#FFFFFF" } : undefined}
              >
                {step.num}
              </span>
              <p
                className={`!my-0 !text-sm md:!text-base font-bold leading-snug ${
                  step.final ? "!text-[#0F2A43]" : "!text-white"
                }`}
                style={{ color: step.final ? "#0F2A43" : "#FFFFFF" }}
              >
                {step.label}
              </p>
            </div>
          ))}
        </div>
        <figcaption className="!mt-4 text-center !text-xs md:!text-sm italic text-gray-600">
          From crash to resolution.
        </figcaption>
      </figure>

      {/* Section 5 */}
      <SectionTitle number="5">
        Will PIP and Other Insurance Still Pay When Blame Is Disputed?
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        Usually yes.{" "}
        <ExternalLink href="https://www.flsenate.gov/Laws/Statutes/2024/627.736">
          Florida&apos;s no-fault law
        </ExternalLink>{" "}
        extends PIP, or personal injury protection, to people hit by a car while
        on foot. PIP pays 80 % of medical bills and 60 % of lost income, up to
        $10,000, if you get care within 14 days. Without an emergency medical
        condition finding, medical benefits stop at $2,500. Blame does not
        affect PIP. It affects everything above it. Your health insurance can
        also cover bills while the claim is pending.
      </p>

      <p className="text-justify leading-relaxed text-gray-700">
        Florida requires drivers to carry only PIP and property damage coverage,
        so many carry no bodily injury liability. Your uninsured motorist
        coverage is often the real source of recovery. Watch the clock too. Most
        negligence suits now have a two-year deadline, down from four. Ask your
        insurance company which coverage applies to you before you accept any
        offer. Our guide explains{" "}
        <Link
          href="/blog/how-long-to-take-action-after-florida-car-injury"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          how long you have after a Florida auto injury
        </Link>
        .
      </p>

      {/* Section 6 */}
      <SectionTitle number="6">
        Why Tampa Bay Pedestrians Choose Carter Injury Law
      </SectionTitle>

      <p className="text-justify leading-relaxed text-gray-700">
        According to the most recent data available from the federal government,
        Florida had 668 pedestrian deaths in 2024, making it sixth highest in
        the country. David Carter has been offering personal injury legal
        services from the firm&rsquo;s Tampa office for over 10 years. He also
        offers a satellite service in Largo for clients in Pinellas. His
        practice includes cases where there has been a fight between the driver
        and victim.
      </p>

      {/* Attorney Quote Card */}
      <blockquote
        className="!my-8 !border-l-4 !border-[#C8A24A] !bg-[#F7F3EA] !p-6 md:!p-8 shadow-sm rounded-r-lg"
        style={{ backgroundColor: "#F7F3EA", borderLeftColor: "#C8A24A" }}
      >
        <p
          className="text-justify !text-lg md:!text-xl italic !text-[#0F2A43] leading-relaxed !mb-4"
          style={{ color: "#0F2A43" }}
        >
          &ldquo;If a driver points at the pedestrian, we get the video first
          and make the insurance company prove every percentage point.&rdquo;
        </p>
        <cite className="block !text-sm font-bold text-[#6B7785] italic">
          David Carter, Attorney, Carter Injury Law, PA
        </cite>
      </blockquote>

      <p className="text-justify leading-relaxed text-gray-700">
        When a driver blames a pedestrian in an accident in Hillsborough or
        Pinellas County, we provide expert{" "}
        <Link
          href="/pedestrian-accident-lawyer-in-tampa"
          className="font-semibold text-[#EC1D21] hover:underline"
        >
          pedestrian accident lawyers in Tampa
        </Link>{" "}
        who will investigate your case from day one and fight to take it to
        trial with the insurance company. Our consultation is free of charge and
        we are only paid if we win your case.
      </p>

      {/* Call to Action Box - Deep Navy & Gold Accents matching Google Doc */}
      <div className="my-10 rounded-xl border-y-4 border-[#C8A24A] bg-[#0F2A43] !p-8 text-center !text-white shadow-lg">
        <h2
          className="!mt-0 text-2xl font-bold !text-white md:text-3xl"
          style={{ color: "#FFFFFF" }}
        >
          Do not let a driver&apos;s story become your injury.
        </h2>
        <p
          className="mx-auto mt-3 max-w-2xl text-base !text-gray-200 leading-relaxed"
          style={{ color: "#E5E7EB" }}
        >
          Talk to Carter Injury Law today. Call (813) 922-0228 for a free,
          confidential case evaluation in Tampa or Largo.
        </p>
        <div className="mt-5 flex flex-wrap justify-center items-center gap-4 text-lg font-bold !text-[#C8A24A]">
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
          className="mt-3 text-sm !text-gray-300"
          style={{ color: "#D1D5DB" }}
        >
          3114 N. Boulevard, Tampa, FL 33603 &nbsp;|&nbsp; carterinjurylaw.com
        </p>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-block rounded-md bg-[#EC1D21] !px-8 !py-3.5 text-base font-bold !text-white shadow-md hover:bg-[#B91C1C] !no-underline transition duration-200"
          >
            Get Your Free Case Review
          </Link>
        </div>
      </div>

      {/* Section 7: FAQs */}
      <SectionTitle number="7">Frequently Asked Questions</SectionTitle>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.q}
            className="rounded-md border border-gray-200 bg-white !p-5 shadow-sm"
          >
            <h3 className="!mt-0 text-lg font-bold text-[#1B2639]">{faq.q}</h3>
            <p className="!mb-0 text-justify text-base text-gray-700 leading-7 mt-2">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      {/* Legal Disclaimer */}
      <p className="rounded-md bg-gray-50 !p-4 !text-sm text-gray-600 text-justify !mt-6">
        Disclaimer: This article is for general information only and is not
        legal advice. Laws change, and every case depends on its own facts.
        Speak with Carter Injury Law about your specific situation.
      </p>
    </article>
  );
}
