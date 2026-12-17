/** The four-line summary at the top of each case study. */
export interface SummaryItem {
  /** id of the chapter it links to */
  id: string
  label: string
  line: string
}

export const VITY_SUMMARY: readonly SummaryItem[] = [
  {
    id: "problem",
    label: "The problem",
    line: "Each AI app keeps its own memory, or none. So you explain yourself again and again.",
  },
  {
    id: "users",
    label: "The people",
    line: "3.24 billion people used AI chat in October. Vity is for those who switch between apps.",
  },
  {
    id: "walkthrough",
    label: "The solution",
    line: "One memory for every AI. It shows you that it works, then asks for access.",
  },
  {
    id: "result",
    label: "The result",
    line: "Four setup steps became three. Two data requests became one.",
  },
]

export const ZUMLO_SUMMARY: readonly SummaryItem[] = [
  {
    id: "why",
    label: "The problem",
    line: "1.2 billion people live with a mental disorder. Too many have nobody to turn to.",
  },
  {
    id: "people",
    label: "The people",
    line: "People with nobody to call, between therapy sessions, or too tired to start.",
  },
  {
    id: "solution",
    label: "The solution",
    line: "One place to say how you feel, take 30 seconds, write it down, or talk.",
  },
  {
    id: "result",
    label: "The result",
    line: "Four tabs became two. A 30-second reset is one tap from Home.",
  },
]
