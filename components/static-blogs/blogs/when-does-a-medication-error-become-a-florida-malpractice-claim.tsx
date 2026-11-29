/**
 * Self-contained static blog module matching the repository's single-file
 * static blog convention in `components/static-blogs/blogs/*.tsx` (exports
 * post metadata + JSON-LD + responsive article & chart components).
 */
import Link from "next/link";
import type { ReactNode } from "react";

const featuredImage =
  "/assets/static-blogs/when-does-a-medication-error-become-malpractice-fl.webp";

const canonicalUrl =
  "https://www.carterinjurylaw.com/blog/when-does-a-medication-error-become-a-florida-malpractice-claim";

export const whenDoesAMedicationErrorBecomeAFloridaMalpracticeClaim = {
  slug: "when-does-a-medication-error-become-a-florida-malpractice-claim",
  title: "When Does a Medication Error Become a Florida Malpractice Claim?",
  category: "Medical Malpractice",
  published: true,
  createdAt: "2026-11-29T12:00:00.000Z",
  updatedAt: "2026-11-29T12:00:00.000Z",
  shortDescription:
    "You mostly have 2 years from discovery to file a medication error malpractice claim in Florida. Wait one day too long and you may lose everything.",
  metaTitle: "Florida Medication Error Malpractice: Do You Have a Case?",
  metaDescription:
    "You mostly have 2 years from discovery to file a medication error malpractice claim in Florida. Wait one day too long and you may lose everything.",
  canonicalUrl,
  featuredImage: {
    image: {
      url: featuredImage,
    },
    altText:
      "Spilled prescription bottle labeled medication error next to a Florida malpractice claim checklist, gavel, and hospital patient.",
    title: "When Does a Medication Error Become a Malpractice Claim?",
    description:
      "Learn when a medication error qualifies as a medical malpractice claim in Florida, including types of prescription errors, proving negligence, and legal compensation.",
    caption:
      "Understand your legal rights and options when a medication error causes patient harm in Florida.",
  },
  body: "<p>A medication error becomes a Florida malpractice claim when a provider’s care falls below the prevailing professional standard and that lapse, not the drug or illness, causes real harm. You need a qualified expert, your deadline is about two years, and the defendant’s profession changes the rules.</p>",
};

const keyPoints = [
  "Florida is a place where you can’t assume negligence, and merely having an adverse reaction doesn’t prove anything.",
  "Doctors, Nurses and Hospitals are covered by Chapter 766. This means they will require a confirmed expert opinion and a 90 day pre-suit period.",
  "Pharmacies are normally not covered by Chapter 766, meaning different documentation, time periods and fault calculations.",
  "Nursing home medication errors can travel on a separate statutory track.",
  "Florida’s regulator cannot say how many closed claims were medication errors, so distrust anyone quoting you a tidy number.",
] as const;

const statCards = [
  {
    num: "01",
    value: "3,619",
    label: "Florida medical malpractice claims closed in 2025",
    source: "Florida Office of Insurance Regulation",
  },
  {
    num: "02",
    value: "$1.64B",
    label: "Indemnity paid on those closed claims",
    source: "Florida Office of Insurance Regulation",
  },
  {
    num: "03",
    value: "1.3M",
    label:
      "Americans injured by medication errors each year, with at least one death a day",
    source: "World Health Organization, 2017",
  },
  {
    num: "04",
    value: "15.5%",
    label:
      "Share of those closed claims that came from Hillsborough, Pinellas, and Pasco counties",
    source: "Our calculation from county data",
  },
] as const;

const trackRows = [
  {
    where: "Prescribing doctor",
    track: "Chapter 766 Medical negligence",
    changes:
      "Presuit investigation and verified expert opinions. The 90 day notice period and fault is shared under the older, gentler rule.",
    tinted: false,
  },
  {
    where: "Hospital or hospital nurse",
    track: "Medical negligence under Chapter 766",
    changes: "The same gauntlet. A hospital answers for its own staff.",
    tinted: true,
  },
  {
    where: "Retail pharmacy",
    track:
      "Ordinary professional negligence, as Florida courts have treated pharmacists",
    changes:
      "No Chapter 766 presuit. Expect the defense to argue that more than 50 percent fault on your side ends the case.",
    tinted: false,
  },
  {
    where: "Nursing home",
    track:
      "Chapter 400 resident rights claim, which the statute says is not medical malpractice",
    changes:
      "The bar on adult children recovering for a resident’s death does not apply.",
    tinted: true,
  },
] as const;

const countyBars = [
  { county: "Broward", count: 465, tampaBay: false },
  { county: "Palm Beach", count: 402, tampaBay: false },
  { county: "Miami Dade", count: 346, tampaBay: false },
  { county: "Hillsborough", count: 301, tampaBay: true },
  { county: "Orange", count: 224, tampaBay: false },
  { county: "Duval", count: 193, tampaBay: false },
  { county: "Pinellas", count: 164, tampaBay: true },
  { county: "Brevard", count: 102, tampaBay: false },
  { county: "Pasco", count: 96, tampaBay: true },
] as const;

const locationRows = [
  { location: "Hospital inpatient facility", count: "1,639", share: "45.3%", tinted: false },
  { location: "Physician’s office", count: "463", share: "12.8%", tinted: true },
  { location: "Emergency room", count: "408", share: "11.3%", tinted: false },
  { location: "Nursing home", count: "76", share: "2.1%", tinted: true },
  { location: "Patient’s home", count: "25", share: "0.7%", tinted: false },
] as const;

const firstWeekSteps = [
  {
    lead: "Get care.",
    detail:
      "If you aren’t feeling okay then contact your prescriber or pharmacist. Best if you visit an emergency department. And don’t stop taking your medication.",
  },
  {
    lead: "Save evidence.",
    detail:
      "Keep the bottle, label, leaflet and bag. Take a photo of them next to what you were supposed to be given.",
  },
  {
    lead: "Request the chart.",
    detail:
      "Ask for your complete record, including the medication administration record and the pharmacy’s dispensing history.",
  },
  {
    lead: "Write your own timeline today.",
    detail: "Memory fades faster than records do.",
  },
  {
    lead: "Be brief and courteous.",
    detail: "Don’t be tempted by friendly adjusters and signing forms.",
  },
] as const;

const faqs = [
  {
    q: "Is there any difference between a faulty drug and medication error?",
    a: "Yes. A medication error refers to errors made when prescribing, supplying or administering drugs. If you have a faulty drug or insufficient warning then this would indicate a claim for product liability against the manufacturer.",
  },
  {
    q: "Can I sue a hospital for a doctor’s prescribing mistake?",
    a: "Sometimes. A hospital answers for its own employees, including nurses and staff pharmacists, and can answer for a physician in some circumstances, so how the doctor was engaged matters.",
  },
  {
    q: "Does a complaint to the Florida Department of Health stop my filing deadline?",
    a: "No. A complaint can prompt a review of a provider’s license, but it does not pause your deadline to take legal action.",
  },
  {
    q: "How much does a medication error lawyer cost in Florida?",
    a: "Nothing upfront if you call Carter Injury Law. The firm is paid only if you win. The case evaluation is free and confidential.",
  },
] as const;

const SectionHeading = ({ children }: { children: ReactNode }) => (
  <h2
    className="!mt-10 !mb-3 border-b !border-[#C9A227] !pb-2 text-left !text-2xl font-bold !text-[#0B2545] md:!text-3xl"
    style={{ color: "#0B2545", borderBottomColor: "#C9A227" }}
  >
    {children}
  </h2>
);

const GoldLeadCallout = ({ children }: { children: ReactNode }) => (
  <p
    className="!mt-2 !mb-4 !border-l-[3px] !border-[#C9A227] !pl-3.5 !py-1 text-left !text-base font-bold leading-relaxed !text-[#0B2545] md:!text-lg"
    style={{ color: "#0B2545", borderLeftColor: "#C9A227" }}
  >
    {children}
  </p>
);

const QuoteBox = ({ quote, credit }: { quote: string; credit: string }) => (
  <blockquote
    className="!my-6 rounded-r-lg !border-l-[5px] !border-[#C9A227] !bg-[#FBF6E4] !p-5 md:!p-6 shadow-sm !not-italic"
    style={{ backgroundColor: "#FBF6E4", borderLeft: "5px solid #C9A227" }}
  >
    <p
      className="!mt-0 !mb-2 text-left !text-base italic leading-relaxed !text-[#0B2545] md:!text-lg"
      style={{ color: "#0B2545" }}
    >
      &ldquo;{quote}&rdquo;
    </p>
    <cite
      className="block text-left !text-xs font-bold !not-italic !text-[#5A6775] md:!text-sm"
      style={{ color: "#5A6775" }}
    >
      {credit}
    </cite>
  </blockquote>
);

const ExternalLink = ({
  href,
  children,
  teal = false,
}: {
  href: string;
  children: ReactNode;
  teal?: boolean;
}) => (
  <a
    href={href}
    rel="nofollow noopener noreferrer"
    target="_blank"
    className={`font-medium !underline transition-colors ${
      teal
        ? "!text-[#1B7F8C] hover:!text-[#0B2545]"
        : "!text-[#1155CC] hover:!text-[#0B2545]"
    }`}
    style={{ color: teal ? "#1B7F8C" : "#1155CC" }}
  >
    {children}
  </a>
);

const InternalLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <Link
    href={href}
    className="font-medium !text-[#1B7F8C] !underline hover:!text-[#0B2545] transition-colors"
    style={{ color: "#1B7F8C" }}
  >
    {children}
  </Link>
);

/** Horizontal range graph comparing statutory windows vs closed claim duration. */
const FilingDeadlineRangeChart = () => {
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const pct = (yr: number) => (yr / 8.4) * 100;

  return (
    <figure
      className="!my-6 rounded-xl border border-[#D5DBE2] bg-white !p-4 sm:!p-6 shadow-sm"
      aria-label="Horizontal range graph comparing the two year filing window and four year outer limit with the average 3.6 year and longest 8.0 year resolution time for Florida claims closed in 2025."
    >
      {/* Mobile stacked view */}
      <div className="flex flex-col gap-4 md:hidden">
        <div className="rounded-lg border border-[#D5DBE2] bg-[#F4F6F9] !p-3.5">
          <div className="flex items-center justify-between gap-2 !text-xs font-bold text-[#0B2545]">
            <span>Filing window from discovery</span>
            <span>2 years</span>
          </div>
          <div className="relative !mt-2 h-4 w-full rounded bg-white border border-[#D5DBE2] overflow-hidden">
            <div className="h-full bg-[#0B2545]" style={{ width: "25%" }} />
            <div
              className="absolute top-0 bottom-0 border-l-2 border-dashed border-[#B92B27]"
              style={{ left: "50%" }}
            />
          </div>
        </div>

        <div className="rounded-lg border border-[#D5DBE2] bg-[#F4F6F9] !p-3.5">
          <div className="flex items-center justify-between gap-2 !text-xs font-bold text-[#0B2545]">
            <span>Outer reach of the discovery rule</span>
            <span className="text-[#8A6D0B]">up to 4 years</span>
          </div>
          <div className="relative !mt-2 h-4 w-full rounded bg-white border border-[#D5DBE2] overflow-hidden">
            <div
              className="absolute top-0 bottom-0 bg-[#C9A227]"
              style={{ left: "25%", width: "25%" }}
            />
            <div
              className="absolute top-0 bottom-0 border-l-2 border-dashed border-[#B92B27]"
              style={{ left: "50%" }}
            />
          </div>
          <div
            className="!mt-1.5 !text-[11px] font-bold !text-[#B92B27]"
            style={{ color: "#B92B27" }}
          >
            Red dashed line: Four year wall (4 years)
          </div>
        </div>

        <div className="rounded-lg border border-[#D5DBE2] bg-[#F4F6F9] !p-3.5">
          <div className="flex items-center justify-between gap-2 !text-xs font-bold text-[#0B2545]">
            <span>Closed claims in 2025 (error to final disposition)</span>
            <span className="text-[#0F7F86]">Longest 8.0 yrs</span>
          </div>
          <div className="relative !mt-2 h-5 w-full rounded bg-[#D8EEF1] border-2 border-[#0F7F86]">
            <span
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#0B2545] ring-2 ring-white"
              style={{ left: "45%" }}
            />
            <div
              className="absolute top-0 bottom-0 border-l-2 border-dashed border-[#B92B27]"
              style={{ left: "50%" }}
            />
          </div>
          <div
            className="!mt-1.5 !text-[11px] font-bold !text-[#0B2545]"
            style={{ color: "#0B2545" }}
          >
            ◆ Average 3.6 years (scale: 0 to 8 years since the error)
          </div>
        </div>
      </div>

      {/* Desktop/Tablet proportional chart matching doc */}
      <div className="hidden md:block">
        <div className="grid grid-cols-12 items-stretch gap-3">
          <div className="col-span-4 flex flex-col justify-around !py-5 text-right !text-xs lg:!text-sm font-medium text-[#1D2733]">
            <div>Filing window from discovery</div>
            <div>Outer reach of the discovery rule</div>
            <div className="leading-snug">
              Closed claims in 2025
              <br />
              error to final disposition
            </div>
          </div>

          <div className="relative col-span-8 h-64 border-b border-[#8C98A6] !pt-6 !pb-4">
            {ticks.map((t) => (
              <div
                key={t}
                className="pointer-events-none absolute top-0 bottom-0 border-l border-[#E6ECF2]"
                style={{ left: `${pct(t)}%` }}
              />
            ))}

            {/* Four year wall */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 z-20 border-l-2 border-dashed border-[#B92B27]"
              style={{ left: `${pct(4)}%` }}
            >
              <span
                className="absolute left-2 top-1 whitespace-nowrap !text-xs font-bold !text-[#B92B27]"
                style={{ color: "#B92B27" }}
              >
                Four year wall
              </span>
            </div>

            <div className="relative z-10 flex h-full flex-col justify-around">
              {/* Row 1: 0 to 2 years */}
              <div className="relative h-11 w-full">
                <div
                  className="flex h-full items-center justify-center bg-[#0B2545] !text-xs font-bold text-white"
                  style={{ left: "0%", width: `${pct(2)}%` }}
                >
                  2 years
                </div>
              </div>

              {/* Row 2: 2 to 4 years */}
              <div className="relative h-11 w-full">
                <div
                  className="absolute top-0 bottom-0 flex items-center justify-center bg-[#C9A227] !text-xs font-bold text-[#0B2545]"
                  style={{ left: `${pct(2)}%`, width: `${pct(4) - pct(2)}%` }}
                >
                  up to 4 years
                </div>
              </div>

              {/* Row 3: 0 to 8.0 years */}
              <div className="relative h-11 w-full">
                <span
                  className="absolute -top-5 whitespace-nowrap !text-xs font-bold !text-[#0F7F86] -translate-x-full"
                  style={{ left: `${pct(8)}%`, color: "#0F7F86" }}
                >
                  Longest 8.0 years
                </span>
                <div
                  className="relative h-full border-2 border-[#0F7F86] bg-[#D8EEF1]"
                  style={{ width: `${pct(8)}%` }}
                >
                  <span
                    className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#0B2545] ring-2 ring-white"
                    style={{ left: `${(3.6 / 8) * 100}%` }}
                  />
                </div>
                <span
                  className="absolute -bottom-6 whitespace-nowrap !text-xs font-bold !text-[#0B2545]"
                  style={{ left: `${pct(1.3)}%`, color: "#0B2545" }}
                >
                  Average 3.6 years ↗
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* X-axis ticks */}
        <div className="grid grid-cols-12 gap-3 !mt-1">
          <div className="col-span-4" aria-hidden="true" />
          <div className="relative col-span-8 h-6">
            {ticks.map((t) => (
              <span
                key={t}
                className="absolute top-0 -translate-x-1/2 !text-xs text-[#1D2733]"
                style={{ left: `${pct(t)}%` }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-4" aria-hidden="true" />
          <div
            className="col-span-8 text-center !text-xs font-medium !text-[#1D2733]"
            style={{ color: "#1D2733" }}
          >
            Years since the error
          </div>
        </div>
      </div>

      <figcaption
        className="!mt-4 !mb-0 text-left !text-xs italic !text-[#5A6775] md:!text-sm"
        style={{ color: "#5A6775" }}
      >
        Sources, Florida Statutes section 95.11 and the Florida Office of
        Insurance Regulation 2026 report. Resolution times describe all claims
        closed in 2025.
      </figcaption>
    </figure>
  );
};

/** Bar graph of 2025 closed medical malpractice claims across top 9 Florida counties. */
const CountyClosedClaimsChart = () => {
  const yTicks = [500, 400, 300, 200, 100, 0];

  return (
    <figure
      className="!my-6 rounded-xl border border-[#D5DBE2] bg-white !p-4 sm:!p-6 shadow-sm"
      aria-label="Bar graph of 2025 closed medical malpractice claims for nine Florida counties, with Hillsborough, Pinellas, and Pasco highlighted as Tampa Bay counties."
    >
      {/* Legend */}
      <div className="flex flex-wrap items-center justify-end gap-4 !mb-4 !text-xs font-medium text-[#1D2733]">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-6 bg-[#C9A227]" aria-hidden="true" />
          <span>Tampa Bay counties</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-6 bg-[#0B2545]" aria-hidden="true" />
          <span>Other Florida counties</span>
        </span>
      </div>

      {/* Mobile horizontal bars for clean small-screen readability */}
      <div className="flex flex-col gap-2.5 sm:hidden">
        {countyBars.map((item) => (
          <div key={item.county} className="flex flex-col gap-1">
            <div className="flex items-center justify-between !text-xs font-semibold text-[#0B2545]">
              <span>{item.county}</span>
              <span>{item.count}</span>
            </div>
            <div className="h-3 w-full rounded bg-[#F4F6F9] overflow-hidden">
              <div
                className={`h-full rounded ${
                  item.tampaBay ? "bg-[#C9A227]" : "bg-[#0B2545]"
                }`}
                style={{ width: `${(item.count / 500) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tablet/Desktop vertical bar chart matching doc */}
      <div className="hidden sm:block overflow-x-auto !pt-3">
        <div className="min-w-[600px]">
          <div className="flex items-stretch gap-3">
            <div className="flex items-center justify-center w-5" aria-hidden="true">
              <span className="-rotate-90 whitespace-nowrap !text-xs font-medium text-[#1D2733]">
                Closed claims
              </span>
            </div>
            <div
              className="relative h-64 w-8 flex-shrink-0 text-right !text-xs text-[#1D2733] select-none"
              aria-hidden="true"
            >
              {yTicks.map((val, idx) => (
                <span
                  key={val}
                  className="absolute right-0 -translate-y-1/2"
                  style={{ top: `${idx * 20}%` }}
                >
                  {val}
                </span>
              ))}
            </div>
            <div className="relative h-64 flex-1 border-b border-l border-[#8C98A6]">
              {[0, 20, 40, 60, 80].map((topPct) => (
                <div
                  key={topPct}
                  className="pointer-events-none absolute left-0 right-0 border-t border-[#E6ECF2]"
                  style={{ top: `${topPct}%` }}
                />
              ))}
              <div className="relative z-10 grid h-full grid-cols-9 items-end gap-2 !px-3">
                {countyBars.map((bar) => (
                  <div
                    key={bar.county}
                    className="flex h-full flex-col items-center justify-end"
                    aria-label={`${bar.county}: ${bar.count} closed claims`}
                  >
                    <span
                      className="!mb-1 !text-xs font-bold !text-[#1D2733]"
                      style={{ color: "#1D2733" }}
                    >
                      {bar.count}
                    </span>
                    <div
                      className={`w-full max-w-[44px] ${
                        bar.tampaBay ? "bg-[#C9A227]" : "bg-[#0B2545]"
                      }`}
                      style={{ height: `${(bar.count / 500) * 100}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="!mt-2 flex items-start gap-3" aria-hidden="true">
            <div className="w-5 flex-shrink-0" />
            <div className="w-8 flex-shrink-0" />
            <div className="grid flex-1 grid-cols-9 gap-2 !px-3 text-center !text-[11px] font-medium leading-tight text-[#1D2733]">
              {countyBars.map((bar) => (
                <span key={bar.county} className="block whitespace-nowrap">
                  {bar.county}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption
        className="!mt-4 !mb-0 text-left !text-xs italic !text-[#5A6775] md:!text-sm"
        style={{ color: "#5A6775" }}
      >
        Closed medical malpractice claims by county, 2025. Out of state claims
        are excluded. Source, Florida Office of Insurance Regulation.
      </figcaption>
    </figure>
  );
};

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
          name: whenDoesAMedicationErrorBecomeAFloridaMalpracticeClaim.title,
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
      headline: whenDoesAMedicationErrorBecomeAFloridaMalpracticeClaim.title,
      name: whenDoesAMedicationErrorBecomeAFloridaMalpracticeClaim.metaTitle,
      description:
        whenDoesAMedicationErrorBecomeAFloridaMalpracticeClaim.metaDescription,
      url: canonicalUrl,
      image: {
        "@type": "ImageObject",
        url: "https://www.carterinjurylaw.com/assets/static-blogs/when-does-a-medication-error-become-malpractice-fl.webp",
        caption:
          whenDoesAMedicationErrorBecomeAFloridaMalpracticeClaim.featuredImage
            .caption,
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.carterinjurylaw.com/blog#blog",
        name: "Carter Injury Law Blog",
        url: "https://www.carterinjurylaw.com/blog",
      },
      about: {
        "@type": "Thing",
        name: "Medication Error and Medical Malpractice Claims in Florida",
      },
      keywords: [
        "medication error malpractice claim Florida",
        "Florida medication error lawyer",
        "prescription error lawsuit Florida",
        "Florida Chapter 766 medical malpractice",
        "pharmacy negligence Florida",
        "nursing home medication error Chapter 400",
        "medication error statute of limitations Florida",
        "Tampa medical malpractice attorney",
        "Carter Injury Law",
      ],
      author: {
        "@type": "Person",
        name: "David Carter",
        url: "https://www.carterinjurylaw.com/",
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
      datePublished: "2026-11-29",
      dateModified: "2026-11-29",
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

export default function WhenDoesAMedicationErrorBecomeAFloridaMalpracticeClaim() {
  return (
    <article className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Combined Lead Summary + Key Points Card matching Google Doc Table 3 */}
      <div className="!mt-4 !mb-6 overflow-hidden rounded-lg shadow-sm">
        <div
          className="border-l-[5px] border-[#C9A227] bg-[#FBF6E4] !p-5 md:!p-6"
          style={{ borderLeftColor: "#C9A227" }}
        >
          <p
            className="!my-0 text-justify !text-base font-bold leading-relaxed !text-[#0B2545] md:!text-lg"
            style={{ color: "#0B2545" }}
          >
            A medication error becomes a Florida malpractice claim when a
            provider&rsquo;s care falls below the prevailing professional
            standard and that lapse, not the drug or illness, causes real harm.
            You need a qualified expert, your deadline is about two years, and
            the defendant&rsquo;s profession changes the rules.
          </p>
        </div>

        <div
          className="border-l-[5px] border-[#0B2545] bg-[#F4F6F9] !p-5 md:!p-6"
          style={{ borderLeftColor: "#0B2545" }}
        >
          <h2
            className="!my-0 text-left !text-base font-bold uppercase tracking-wider !text-[#0B2545] md:!text-lg"
            style={{ color: "#0B2545" }}
          >
            KEY POINTS
          </h2>
          <ul className="!mt-3 !mb-0 !pl-0 !list-none flex flex-col gap-2.5">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="!my-0 flex items-start gap-3 text-left !text-base leading-relaxed !text-[#1D2733]"
                style={{ color: "#1D2733" }}
              >
                <span
                  className="!mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0B2545]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4 Navy Stat Cards matching Google Doc Table 5 */}
      <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.num}
            className="flex flex-col justify-between rounded-lg bg-[#0B2545] !p-4 md:!p-5 text-left shadow-sm"
          >
            <div>
              <div
                className="!mb-1 text-left !text-xs font-bold !text-[#C9A227]"
                style={{ color: "#C9A227" }}
              >
                {card.num}
              </div>
              <div
                className="!mb-1.5 text-left !text-2xl font-bold !text-white md:!text-3xl"
                style={{ color: "#FFFFFF" }}
              >
                {card.value}
              </div>
              <div
                className="text-left !text-xs leading-snug !text-white md:!text-sm"
                style={{ color: "#FFFFFF" }}
              >
                {card.label}
              </div>
            </div>
            <div
              className="!mt-3 text-left !text-[11px] italic !text-[#B9C4D1]"
              style={{ color: "#B9C4D1" }}
            >
              {card.source}
            </div>
          </div>
        ))}
      </div>

      {/* Left-aligned per Google Doc */}
      <p
        className="!my-3 text-left leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        This led to development of a{" "}
        <ExternalLink href="https://www.who.int/news-room/detail/29-03-2017-who-launches-global-effort-to-halve-medication-related-errors-in-5-years">
          worldwide patient safety challenge by the World Health Organization
        </ExternalLink>{" "}
        intended to reduce drug-related errors. Each link has a different
        defendant. Each defendant plays under different rules. We combed through
        the state&rsquo;s own closed claim data so you don&rsquo;t have to, and
        what follows is the version a Tampa Bay patient can actually use. Some
        of it is stricter than you&rsquo;d guess. Some of it, oddly, tilts in
        your favor.
      </p>

      <QuoteBox
        quote="We all expect to be helped, not harmed, when we take medication."
        credit="Margaret Chan, then Director General of the WHO (2017)"
      />

      {/* Section 1 */}
      <SectionHeading>
        Not every medication error is a malpractice claim
      </SectionHeading>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        The refusal lives in{" "}
        <ExternalLink href="https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0766/Sections/0766.102.html">
          section 766.102 of the Florida Statutes
        </ExternalLink>{" "}
        and defense lawyers can quote it in their sleep. You carry the burden,
        by the greater weight of the evidence. An injury, standing alone, proves
        nothing.
      </p>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        So sort the problem before you call anyone. A known side effect from a
        correctly prescribed drug is a rotten week and certainly not a lawsuit.
        A genuine mistake that hurt nobody is an error without a claim. A
        mistake that did hurt you, and that a reasonably careful provider in the
        same seat would not have made, is the one that belongs on a
        lawyer&rsquo;s desk.
      </p>

      <QuoteBox
        quote="A bad outcome and a bad prescription are two different matters. Our first job is figuring out which one the client is actually holding."
        credit="Attorney David Carter, Carter Injury Law, P.A."
      />

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        <ExternalLink href="https://www.mayoclinic.org/drugs-supplements/hydralazine-oral-route/description/drg-20064201">
          Hydralazine
        </ExternalLink>{" "}
        and{" "}
        <ExternalLink href="https://www.mayoclinic.org/drugs-supplements/hydroxyzine-oral-route/description/drg-20311434">
          hydroxyzine
        </ExternalLink>{" "}
        are an example of names which have long been highlighted by medicines
        safety groups due to their similarity and potential confusion when
        transcribing them. A blood pressure patient handed an antihistamine did
        not suffer a side effect. Somebody handed over the wrong drug, and that
        is a breach you can point at.
      </p>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        Then comes causation, the half where experts earn their invoices. Did
        the double dose damage the kidneys, or were they already failing? A
        patient juggling a dozen prescriptions is a crime scene with many
        suspects, and the defense will name every one of them except its own
        client.
      </p>

      {/* Section 2 */}
      <SectionHeading>
        Florida law to follow before you can sue a doctor or hospital
      </SectionHeading>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        <ExternalLink href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0766/0766.html">
          Chapter 766
        </ExternalLink>{" "}
        is the gatekeeper, and it was built to kill weak cases early. Before any
        complaint is filed, you must show reasonable grounds to believe a named
        provider was negligent and that the negligence injured you. That showing
        rides on a verified written opinion from a medical expert who meets the
        statute&rsquo;s qualifications. The notice then goes to every
        prospective defendant.
      </p>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        For the next 90 days nobody may file suit, and under{" "}
        <ExternalLink href="https://m.flsenate.gov/Statutes/766.106" teal>
          section 766.106
        </ExternalLink>{" "}
        the clock on your claim is paused for every prospective defendant, with
        room to extend it by agreement. The defendant&rsquo;s insurer is
        expected to investigate and answer by rejecting the claim, making an
        offer, or proposing arbitration on damages. Silence counts as rejection.
      </p>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        Carter Injury Law brings in medical experts to pick apart the records
        before anything is served and the{" "}
        <InternalLink href="/areas-of-practice/medical-malpractice">
          medical malpractice team
        </InternalLink>{" "}
        treats pre-suit as the first trial. If your case fits the{" "}
        <InternalLink href="/areas-of-practice/medication-errors">
          medication error cases
        </InternalLink>{" "}
        the firm handles, that early expert read is where it starts.
      </p>

      {/* Section 3 */}
      <SectionHeading>
        The pharmacy counter plays by different rules
      </SectionHeading>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        <ExternalLink href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0766/0766.html">
          Chapter 766
        </ExternalLink>{" "}
        defines health care providers, but does not include pharmacists.
        Physicians, nurses, dentists and others are included.{" "}
        <ExternalLink href="https://www.floridabar.org/the-florida-bar-journal/mislabeling-the-pharmacist-who-does-more-than-just-mislabel-the-prescription-pharmaceutical-liability-under-florida-law/">
          The Florida Bar Journal has an article
        </ExternalLink>{" "}
        which discusses several appeals court decisions denying application of
        Chapter 766 to a pharmacist who provided an incorrect prescription or
        failed to warn the patient.
      </p>

      <div className="!my-6">
        <p
          className="!mt-0 !mb-2.5 text-left !text-base font-bold !text-[#0B2545]"
          style={{ color: "#0B2545" }}
        >
          Who answers for the error
        </p>
        <div className="overflow-x-auto rounded-lg border border-[#D5DBE2] shadow-sm">
          <table className="min-w-[620px] w-full border-collapse bg-white text-left !text-sm md:!text-base">
            <thead>
              <tr className="bg-[#0B2545]">
                {[
                  "Where the error happened",
                  "Legal track",
                  "What it changes for you",
                ].map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left font-bold !text-white"
                    style={{ color: "#FFFFFF" }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trackRows.map((row) => (
                <tr
                  key={row.where}
                  className={row.tinted ? "bg-[#F4F6F9]" : "bg-white"}
                >
                  <td
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left font-bold !text-[#0B2545] align-top"
                    style={{ color: "#0B2545" }}
                  >
                    {row.where}
                  </td>
                  <td
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left !text-[#1D2733] align-top"
                    style={{ color: "#1D2733" }}
                  >
                    {row.track}
                  </td>
                  <td
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left !text-[#1D2733] align-top"
                    style={{ color: "#1D2733" }}
                  >
                    {row.changes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p
          className="!mt-2 !mb-0 text-left !text-xs italic !text-[#5A6775] md:!text-sm"
          style={{ color: "#5A6775" }}
        >
          Summary of the tracks discussed here. Which track fits a given injury
          is a legal judgment that depends on the facts.
        </p>
      </div>

      {/* Section 4 */}
      <SectionHeading>
        What changes when the patient was in a Florida nursing home?
      </SectionHeading>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        <ExternalLink href="https://codes.findlaw.com/fl/title-xlv-torts/fl-st-sect-768-21/">
          Section 768.21(8)
        </ExternalLink>{" "}
        bars adult children and the parents of adult children from recovering
        damages for lost companionship and mental pain and suffering when
        medical negligence causes a death. Critics call it the free kill law.
        The governor vetoed a repeal in 2025 due to the cost of malpractice
        insurance. In 2026 the bill passed through the House 88-17 but got stuck
        in the Senate. As of October 2026, the ban remains.{" "}
        <ExternalLink href="https://www.flsenate.gov/Session/Bill/2026/1700/BillText/Filed/HTML">
          The text of the bill
        </ExternalLink>{" "}
        shows that clearly.
      </p>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        Now the angle most readers have never heard of.{" "}
        <ExternalLink href="https://www.flsenate.gov/Laws/Statutes/2026/0429.04">
          Chapters 400 and 429
        </ExternalLink>
        , which govern nursing homes and assisted living facilities, state that
        a claim for violating a resident&rsquo;s rights is not a medical
        malpractice claim and that the bar does not apply to a resident&rsquo;s
        death.
      </p>

      <p
        className="!my-3 text-justify leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        A nursing home that handed Dad the wrong pills is not automatically a
        Chapter 766 defendant, and it is not automatically a free kill case
        either. Defendants will fight that framing, which is the whole point of
        hiring someone who has fought it before. Carter Injury Law&rsquo;s{" "}
        <InternalLink href="/areas-of-practice/nursing-home-wrongful-death">
          nursing home wrongful death practice
        </InternalLink>{" "}
        and its{" "}
        <InternalLink href="/areas-of-practice/medical-malpractice-wrongful-death">
          medical malpractice wrongful death practice
        </InternalLink>{" "}
        each come at the problem from a different door.
      </p>

      {/* Mid-Page Navy & Gold CTA Box matching Google Doc Table 32 */}
      <div
        className="!my-8 rounded-lg border-y-[4px] border-[#C9A227] bg-[#0B2545] !px-5 !py-7 text-center shadow-md md:!px-8"
        style={{ borderTopColor: "#C9A227", borderBottomColor: "#C9A227" }}
      >
        <p
          className="!mt-0 !mb-2 text-center !text-xl font-bold !text-white md:!text-2xl"
          style={{ color: "#FFFFFF" }}
        >
          Think a label, a chart, or a dose was wrong?
        </p>
        <p
          className="!mx-auto !mt-0 !mb-5 max-w-2xl text-center !text-sm leading-relaxed !text-[#E6ECF3] md:!text-base"
          style={{ color: "#E6ECF3" }}
        >
          Get a free, confidential case evaluation from Carter Injury Law. You
          pay no fees unless we win.
        </p>
        <div className="inline-block rounded-md bg-[#C9A227] !px-5 !py-3 text-center !text-sm font-bold !text-[#0B2545] md:!text-base">
          <span style={{ color: "#0B2545" }}>Call </span>
          <a
            href="tel:8139220228"
            className="font-bold !text-[#0B2545] !no-underline hover:!underline"
            style={{ color: "#0B2545" }}
          >
            813.922.0228
          </a>
          <span className="font-normal" style={{ color: "#0B2545" }}>
            {" "}
            or{" "}
          </span>
          <Link
            href="/contact"
            className="font-bold !text-[#0B2545] !underline hover:opacity-80"
            style={{ color: "#0B2545" }}
          >
            request your evaluation online
          </Link>
        </div>
      </div>

      {/* Section 5 */}
      <SectionHeading>How long do you really have to file?</SectionHeading>

      <GoldLeadCallout>
        For most medication error claims against medical providers, 2 years from
        the day you discovered or should have discovered the injury, and never
        more than 4 years after the error. Children get until their 8th
        birthday.
      </GoldLeadCallout>

      <FilingDeadlineRangeChart />

      {/* Section 6 */}
      <SectionHeading>
        What does Florida&rsquo;s own data say about Tampa Bay?
      </SectionHeading>

      <p
        className="!my-3 text-left leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        Our survey of the{" "}
        <ExternalLink
          href="https://floir.gov/docs-sf/default-source/property-and-casualty/medical-malpractice-closed-claim-database-and-rate-filing-annual-report/2026-med-mal-report---final.pdf"
          teal
        >
          Florida Office of Insurance Regulation&rsquo;s October 2026 report
        </ExternalLink>{" "}
        turned up a few things worth knowing. Hillsborough, Pinellas, and Pasco
        all land on the statewide top ten list, and Hillsborough alone outranks
        Orange and Duval. Whether you live in Tampa, Brandon, Clearwater, or
        Wesley Chapel, you are sitting inside one of the busiest malpractice
        corridors in the state.
      </p>

      <CountyClosedClaimsChart />

      <p
        className="!my-3 text-left leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        Now the part that should irritate you. The agency concedes in the same
        report that its closed claim format has no clear grouping for the nature
        of the errant conduct, which means nobody can tell you from this file
        how many claims were medication errors. Though it says a fix is in the
        works.
      </p>

      <div className="!my-6">
        <p
          className="!mt-0 !mb-2.5 text-left !text-base font-bold !text-[#0B2545]"
          style={{ color: "#0B2545" }}
        >
          Where the 2025 closed claims came from
        </p>
        <div className="overflow-x-auto rounded-lg border border-[#D5DBE2] shadow-sm">
          <table className="min-w-[500px] w-full border-collapse bg-white text-left !text-sm md:!text-base">
            <thead>
              <tr className="bg-[#0B2545]">
                {[
                  "Location of injury",
                  "Closed claims",
                  "Share of the year’s total",
                ].map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left font-bold !text-white"
                    style={{ color: "#FFFFFF" }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {locationRows.map((row) => (
                <tr
                  key={row.location}
                  className={row.tinted ? "bg-[#F4F6F9]" : "bg-white"}
                >
                  <td
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left font-bold !text-[#0B2545]"
                    style={{ color: "#0B2545" }}
                  >
                    {row.location}
                  </td>
                  <td
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left !text-[#1D2733]"
                    style={{ color: "#1D2733" }}
                  >
                    {row.count}
                  </td>
                  <td
                    className="border border-[#D5DBE2] !px-4 !py-3 text-left !text-[#1D2733]"
                    style={{ color: "#1D2733" }}
                  >
                    {row.share}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p
          className="!mt-2 !mb-0 text-left !text-xs italic !text-[#5A6775] md:!text-sm"
          style={{ color: "#5A6775" }}
        >
          Selected locations. Shares calculated from the regulator&rsquo;s
          published counts.
        </p>
      </div>

      {/* Section 7 */}
      <SectionHeading>
        What should you do in the first week after a suspected error?
      </SectionHeading>

      <GoldLeadCallout>
        Treat the medical problem first, then preserve every physical and paper
        clue and get a lawyer&rsquo;s eyes on them before you sign anything.
      </GoldLeadCallout>

      <ul className="!my-4 !pl-0 !list-none flex flex-col gap-3">
        {firstWeekSteps.map((step) => (
          <li
            key={step.lead}
            className="!my-0 flex items-start gap-3 rounded-lg border border-[#D5DBE2] bg-[#F4F6F9]/70 !p-4 text-left !text-base leading-relaxed !text-[#1D2733]"
            style={{ color: "#1D2733" }}
          >
            <span
              className="!mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#C9A227]"
              aria-hidden="true"
            />
            <span>
              <strong className="!text-[#0B2545]" style={{ color: "#0B2545" }}>
                {step.lead}{" "}
              </strong>
              {step.detail}
            </span>
          </li>
        ))}
      </ul>

      <p
        className="!my-3 text-left leading-relaxed !text-[#1D2733]"
        style={{ color: "#1D2733" }}
      >
        Risk managers will be employed by hospitals and pharmacies to try to
        make you feel they are helping you during the initial discussion. Take
        the help. Just don&rsquo;t let it be the only conversation you have.
      </p>

      {/* Section 8: FAQ */}
      <SectionHeading>FAQ</SectionHeading>

      <div className="flex flex-col gap-4">
        {faqs.map((faq) => (
          <div
            key={faq.q}
            className="rounded-lg border border-[#D5DBE2] bg-[#F4F6F9]/60 !p-5 shadow-sm"
          >
            <h3
              className="!mt-0 !mb-2 text-left !text-base font-bold !text-[#0B2545] md:!text-lg"
              style={{ color: "#0B2545" }}
            >
              {faq.q}
            </h3>
            <p
              className="!my-0 text-left !text-base leading-relaxed !text-[#1D2733]"
              style={{ color: "#1D2733" }}
            >
              {faq.a}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
