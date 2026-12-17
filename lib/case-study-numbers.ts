/**
 * World-scale numbers for the case studies.
 * Every figure was checked on the linked page in December 2026.
 */
export interface NumberSource {
  label: string
  href: string
}

export interface NumberBar {
  /** Printed value, e.g. "3.24 billion" */
  value: string
  label: string
  /** Bar length, in the same unit for every bar in the group */
  amount: number
  source?: NumberSource
}

export interface CaseStudyNumbersData {
  heading: string
  lead: string
  people: { heading: string; bars: readonly NumberBar[]; note: string }
  market: { heading: string; bars: readonly NumberBar[]; growth: string; note: string }
  fact: { value: string; claim: string; context: string; source: NumberSource }
  fit: { heading: string; copy: string }
}

const OVERVIEW: NumberSource = {
  label: "Digital 2027 report, Oct 2026",
  href: "https://communicateonline.me/insights/more-than-3-2-billion-people-now-use-generative-ai-report-finds/",
}
const AI_MARKET: NumberSource = {
  label: "MarketsandMarkets, Oct 2026",
  href: "https://www.webull.com/news/15701656304567296",
}
const WHO_DISORDERS: NumberSource = {
  label: "World Health Organization, 2023 data",
  href: "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
}
const APPS_MARKET: NumberSource = {
  label: "Grand View Research, Nov 2026",
  href: "https://www.grandviewresearch.com/industry-analysis/mental-health-apps-market-report",
}

export const VITY_NUMBERS: CaseStudyNumbersData = {
  heading: "How big this is",
  lead: "AI chat went from new to normal in about four years. And each new tool starts out knowing nothing about the person using it.",
  people: {
    heading: "People using AI",
    bars: [
      { value: "8.3 billion", label: "People in the world", amount: 8.33 },
      { value: "3.24 billion", label: "Used a major AI chat platform in October 2026, 38.9% of everyone", amount: 3.24, source: OVERVIEW },
      {
        value: "1.2 billion",
        label: "Use ChatGPT every week",
        amount: 1.2,
        source: { label: "OpenAI, Sept 2026", href: "https://openai.com/index/devday-2026-recap/" },
      },
      {
        value: "950 million",
        label: "Use the Gemini app every month",
        amount: 0.95,
        source: {
          label: "Google, July 2026",
          href: "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/",
        },
      },
    ],
    note: "The apps overlap, because many people use more than one. That overlap is who Vity is for.",
  },
  market: {
    heading: "AI assistant market",
    bars: [
      { value: "$7.1 billion", label: "2026", amount: 7.11 },
      { value: "$26.8 billion", label: "2031, forecast", amount: 26.75, source: AI_MARKET },
    ],
    growth: "Nearly four times bigger in five years, or about 30% growth a year.",
    note: "Companies make up 69% of this market today. Memory is one part of it, and that part has not been sized on its own.",
  },
  fact: {
    value: "18.8%",
    claim: "of working-age people had used generative AI by June 2026",
    context: "Microsoft measures this differently and gets a lower number. Either way, most of the world hasn't started.",
    source: {
      label: "Microsoft, Sept 2026",
      href: "https://blogs.microsoft.com/on-the-issues/2026/09/21/the-continued-state-of-global-ai-diffusion-in-2026/",
    },
  },
  fit: {
    heading: "What nobody has counted",
    copy: "There is no worldwide count of people who keep re-explaining themselves to AI. The surveys below are the closest evidence.",
  },
}

export const ZUMLO_NUMBERS: CaseStudyNumbersData = {
  heading: "How big this is",
  lead: "Mental health problems are common everywhere, and care still doesn't reach enough people.",
  people: {
    heading: "People living with it",
    bars: [
      { value: "1.2 billion", label: "Any mental disorder", amount: 1200 },
      { value: "470 million", label: "An anxiety disorder, including 146 million children and teenagers", amount: 470 },
      { value: "322 million", label: "Depression, including 43 million children and teenagers", amount: 322, source: WHO_DISORDERS },
    ],
    note: "One person can live with both anxiety and depression, so these can't be added together.",
  },
  market: {
    heading: "Mental health app market",
    bars: [
      { value: "$8.9 billion", label: "2026", amount: 8.9 },
      { value: "$30.3 billion", label: "2035, forecast", amount: 30.3, source: APPS_MARKET },
    ],
    growth: "More than three times bigger in nine years, or about 15% growth a year.",
    note: "Forecasts vary between research firms, so treat this as a sense of scale.",
  },
  fact: {
    value: "$1 trillion",
    claim: "lost by the world economy every year to depression and anxiety",
    context: "Support that people can reach early matters to employers and countries too.",
    source: {
      label: "World Health Organization, Sept 2025",
      href: "https://www.who.int/news/item/02-09-2025-over-a-billion-people-living-with-mental-health-conditions-services-require-urgent-scale-up",
    },
  },
  fit: {
    heading: "Where Zumlo fits",
    copy: "Zumlo doesn't treat a disorder. It is for the everyday moments around care, and for people who haven't found care yet.",
  },
}
