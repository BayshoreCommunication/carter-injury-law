export const canonicalUrl =
  "https://www.carterinjurylaw.com/car-accident-checklist";

export const pageMetadata = {
  title: "Free Florida Car Accident Checklist | Carter Injury Law",
  description:
    "Hit in a Florida car crash? Get the free checklist covering what to do at the scene, the same day, within 14 days for PIP, and before Florida's 2-year filing deadline.",
};

export interface ChecklistPhase {
  readonly id: string;
  readonly stepNumber: string;
  readonly title: string;
  readonly items: readonly string[];
}

export interface InfoCardItem {
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const heroContent = {
  firmTag: "From a Tampa personal injury firm",
  phoneLabel: "Call 24/7: (813) 922-0228",
  phoneHref: "tel:+18139220228",
  heading: "Hit in a Florida car crash? Know your next step.",
  subtitle:
    "Get the free checklist: what to do at the scene, the same day, within 14 days and before the filing deadline.",
  formHeading: "Send me the checklist",
  submitLabel: "Get my free checklist",
  formDisclaimer:
    "Submitting this form does not create an attorney-client relationship. Please do not send confidential details.",
} as const;

export const checklistPhases: readonly ChecklistPhase[] = [
  {
    id: "at-the-scene",
    stepNumber: "01",
    title: "At the scene",
    items: [
      "Move to safety and call 911",
      "Ask for medical help, even if pain feels minor",
      "Photograph vehicles, road, signals and injuries",
      "Get names, phone, insurance and plate numbers",
      "Collect witness contacts; do not admit fault",
    ],
  },
  {
    id: "the-same-day",
    stepNumber: "02",
    title: "The same day",
    items: [
      "Get the crash report number",
      "Notify your own insurer",
      "Write down what happened while it is fresh",
      "Keep damaged items and every receipt",
    ],
  },
  {
    id: "within-14-days",
    stepNumber: "03",
    title: "Within 14 days",
    items: [
      "See a qualified medical provider: Florida PIP benefits depend on it",
      "Follow the treatment plan and keep records",
      "Do not give the other insurer a recorded statement before legal advice",
    ],
  },
  {
    id: "before-2-years",
    stepNumber: "04",
    title: "Before 2 years",
    items: [
      "Most Florida negligence claims must be filed within 2 years",
      "Do not sign a release or accept an offer without review",
      "Talk to an attorney early, while evidence exists",
    ],
  },
] as const;

export const claimMistakes: readonly InfoCardItem[] = [
  {
    title: "Waiting to see a doctor",
    description:
      "A gap in care can cost you PIP benefits and lets an insurer question your injury.",
  },
  {
    title: "Saying “I’m fine” or “sorry”",
    description:
      "Early remarks can be used to dispute your injuries or who was at fault.",
  },
  {
    title: "Posting about the crash",
    description:
      "Photos and comments on social media may be used against your claim.",
  },
  {
    title: "Accepting the first offer",
    description:
      "Once you sign a release, you usually cannot ask for more, even if symptoms get worse.",
  },
] as const;

export const floridaRules: readonly InfoCardItem[] = [
  {
    title: "No-fault PIP",
    description:
      "Your own PIP coverage pays part of your medical bills and lost wages first, up to policy limits.",
  },
  {
    title: "Shared fault",
    description:
      "If you are more than 50% at fault, you generally cannot recover damages in a negligence claim.",
  },
  {
    title: "Filing deadline",
    description:
      "Most negligence claims from on or after March 24, 2023 must be filed within 2 years.",
  },
] as const;

export const checklistFaqs: readonly FaqItem[] = [
  {
    question: "Is the checklist free?",
    answer: "Yes. There is no cost and no obligation to hire the firm.",
  },
  {
    question: "Should I call if I feel okay?",
    answer:
      "See a doctor first. Some injuries show up days later. A free evaluation can explain your options.",
  },
  {
    question: "What does a lawyer cost up front?",
    answer:
      "Nothing up front. Carter Injury Law is paid only if you win your case.",
  },
  {
    question: "What if the other driver has no insurance?",
    answer:
      "Your own policy may include uninsured motorist coverage. Ask for a review of your policy.",
  },
] as const;

export const bottomCtaContent = {
  heading: "Already hurt and need answers?",
  description:
    "The case evaluation is free and confidential. The firm is paid only if you win.",
  buttonLabel: "Request a free case evaluation",
  buttonHref: "/contact",
  officeLine: "Carter Injury Law, P.A. · 3114 N. Boulevard, Tampa, FL 33603",
  disclaimer:
    "This page and checklist are general information, not legal advice. Every case is different. The hiring of a lawyer is an important decision that should not be based solely on advertisements.",
} as const;

export const carAccidentChecklistJsonLd = {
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
          name: "Free Florida Car Accident Checklist",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "LegalService",
      "@id": `${canonicalUrl}#legalservice`,
      name: "Carter Injury Law, P.A.",
      url: canonicalUrl,
      description: pageMetadata.description,
      telephone: "+1-813-922-0228",
      priceRange: "Free Consultation / Contingency Fee",
      areaServed: [
        { "@type": "City", name: "Tampa" },
        { "@type": "City", name: "Largo" },
        { "@type": "AdministrativeArea", name: "Florida" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "3114 N. Boulevard",
        addressLocality: "Tampa",
        addressRegion: "FL",
        postalCode: "33603",
        addressCountry: "US",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: checklistFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};
