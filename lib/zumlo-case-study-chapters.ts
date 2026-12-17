import type { ZumloScreen } from "@/lib/zumlo-case-study-data"

const screen = (
  file: string,
  title: string,
  alt: string,
  width = 1500,
  height = 3248
): ZumloScreen => ({
  src: `/images/projects/zumlo/${file}.png`,
  width,
  height,
  title,
  alt,
  caption: alt,
})

export const ZUMLO_CHAPTERS = [
  { id: "overview", short: "Overview", mobile: "Overview" },
  { id: "why", short: "Why", mobile: "Why" },
  { id: "people", short: "People", mobile: "People" },
  { id: "solution", short: "Solution", mobile: "Solution" },
  { id: "compare", short: "Compare", mobile: "Compare" },
  { id: "situation", short: "V1 audit", mobile: "V1 audit" },
  { id: "action", short: "Design", mobile: "Design" },
  { id: "result", short: "Results", mobile: "Results" },
] as const

const FOUNDER_STORY = "https://www.zumlo.co/blog/struggle-to-solution"
const WHO_DISORDERS =
  "https://www.who.int/news-room/fact-sheets/detail/mental-disorders"

export const ZUMLO_WHY = {
  label: "01 · Why Zumlo exists",
  heading: "So many people are struggling. Too many have nobody to turn to.",
  lead: "Zumlo began with its founder's own experience. Harsh Sutaria spent years with a mental health struggle that other people couldn't see, and found care split into pieces: a different doctor for each part, and nobody holding the whole picture.",
  quote:
    "You need someone—or something—to turn to in moments of anxiety, confusion, or despair, whether it's 3 a.m. or in the middle of a hectic workday.",
  quoteBy: "Harsh Sutaria, founder of Zumlo",
  quoteHref: FOUNDER_STORY,
  scaleHeading: "It was never just one person's problem",
  stats: [
    {
      on: 1,
      of: 7,
      value: "1 in 7",
      claim: "people live with a mental disorder",
      context: "Worldwide. WHO says “nearly 1 in 7”",
      source: "World Health Organization, 2023 data",
      href: WHO_DISORDERS,
    },
    {
      on: 1,
      of: 6,
      value: "1 in 6",
      claim: "people are affected by loneliness",
      context: "Highest among teenagers",
      source: "WHO Commission on Social Connection, 2025",
      href: "https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death",
    },
    {
      on: 1,
      of: 4,
      value: "1 in 4",
      claim: "people who need help for anxiety get any",
      context: "About three in four go without",
      source: "World Health Organization, 2026",
      href: "https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders",
    },
  ],
  workforce:
    "There aren't enough professionals to close that gap. The global median is 13 mental health workers for every 100,000 people.",
  workforceSource: "World Health Organization, 2025",
  workforceHref:
    "https://www.who.int/news/item/02-09-2025-over-a-billion-people-living-with-mental-health-conditions-services-require-urgent-scale-up",
  monthHeading: "The gap we decided to build for",
  month:
    "Even someone who has a therapist may see them once a month. That leaves the other 29 days. We decided to build for those days.",
  monthLabel: "One appointment, and the days around it",
  nameHeading: "Why “Zumlo”",
  name: "The app is named after a dog who listened without judgment. It also sums up the design: be there, listen first, and never make someone feel assessed.",
} as const

export const ZUMLO_PEOPLE = {
  label: "02 · The people",
  heading: "Who is awake at 3 a.m.?",
  lead: "Zumlo is for three kinds of people. These are proto-personas, drawn from the founder's published story and the problems Zumlo set out to solve.",
  personas: [
    {
      priority: "Primary",
      name: "Nobody to call",
      who: "Has people around them, but no one they can say it to",
      goal: "Say what is going on without worrying or burdening anyone.",
      pains: [
        "Family and friends don't understand, or are asleep",
        "Fears being judged for speaking up",
        "Feels like the only one going through it",
      ],
      need: "Listen straight away. Show that others feel this too.",
    },
    {
      priority: "Secondary",
      name: "Between sessions",
      who: "Already in therapy, about once a month",
      goal: "Keep going on the days without an appointment.",
      pains: [
        "The hard moments never wait for the session",
        "Forgets what happened by the time they get there",
        "Journal, mood and exercises live in different apps",
      ],
      need: "Keep daily support and reflection in one place.",
    },
    {
      priority: "Secondary",
      name: "Running on empty",
      who: "Burnt out, and has never asked for help",
      goal: "Feel slightly better without taking on another project.",
      pains: [
        "Care feels expensive, slow or not meant for them",
        "Doesn't know where to begin",
        "Missing one day feels like failing",
      ],
      need: "Make the first step take seconds, not willpower.",
    },
  ],
} as const

export const ZUMLO_SOLUTION = {
  label: "03 · The solution",
  heading: "One hard evening, with Zumlo",
  lead: "The clearest way to explain Zumlo is through a bad night. Here is what someone might be thinking at each moment, and what the app does about it.",
  steps: [
    {
      number: "1",
      title: "Say how it feels",
      pain: "“I can't explain it.”",
      answer: "Pick a face and a colour. There is no score and no form.",
      screen: screen("mood-sad", "Mood check-in", "Mood check-in asking How are you feeling today, with a sad face on a calm green background", 375, 812),
    },
    {
      number: "2",
      title: "Take 30 seconds",
      pain: "“I can't face a whole programme.”",
      answer: "A 30-second reset sits at the top of Home, one tap away.",
      screen: screen("dashboard-home", "Home", "Zumlo Home with Talk, Reflect and Guidance shortcuts and a 30-second reset"),
    },
    {
      number: "3",
      title: "Talk to someone",
      pain: "“There is nobody I can call.”",
      answer: "Zummie, an AI companion, listens at any hour. It looks like a character so nobody mistakes it for a therapist.",
      screen: screen("zummie-chat", "Talk with Zummie", "Conversation with Zummie, the Zumlo companion character, showing a listening state", 390, 877),
    },
    {
      number: "4",
      title: "Get it out of your head",
      pain: "“I don't know what to write.”",
      answer: "A gentle question, help with wording, or just your voice.",
      screen: screen("journal-prompt-light", "Reflect", "Guided journal asking What quietly took care of you today, with writing help and voice input", 375, 812),
    },
    {
      number: "5",
      title: "Find people who get it",
      pain: "“It's only me.”",
      answer: "Circles gather people around one topic, such as sleep or relationships.",
      screen: screen("community-orbit", "Circle", "Circle entry screen showing people connected around Zumlo, labelled Safe, Private, Yours"),
    },
    {
      number: "6",
      title: "Try again tomorrow",
      pain: "“I never keep it up.”",
      answer: "Five-minute practices, so there is something small enough for a bad day.",
      screen: screen("practices-timeline", "Practices", "Daily timeline of five-minute practices such as mindful breathing and cycling"),
    },
  ],
  goals: [
    {
      title: "What people needed",
      copy: "Somewhere to turn at any hour, without judgment and without effort.",
    },
    {
      title: "What the founder wanted",
      copy: "Support that carries on between appointments and connects back to care.",
    },
    {
      title: "What the business needed",
      copy: "A reason to come back on ordinary days, so the support is already familiar on hard ones.",
    },
  ],
  boundaryHeading: "The line we don't cross",
  boundary:
    "Zumlo supports people between care. It does not diagnose, replace therapy or respond to emergencies.",
  helpText: "If you need to talk to someone now, find a local helpline",
  helpHref: "https://findahelpline.com",
} as const

type Cell = { yes: boolean; text: string }
const yes = (text: string): Cell => ({ yes: true, text })
const none: Cell = { yes: false, text: "Not listed" }

export const ZUMLO_COMPARE: {
  label: string
  heading: string
  lead: string
  apps: { name: string; focus: string; href?: string }[]
  rows: { need: string; feature: string; cells: Cell[] }[]
  note: string
  differences: { title: string; copy: string }[]
  strongerHeading: string
  stronger: string
} = {
  label: "04 · How it compares",
  heading: "Good apps already existed. The support was still scattered.",
  lead: "Someone having a bad night might need to talk, write, breathe and hear from people like them. Doing all four usually means several apps, the same split the founder met in care. Zumlo's difference is bringing them together.",
  apps: [
    { name: "Zumlo", focus: "Support between care" },
    { name: "Headspace", focus: "Meditation, coaching and therapy", href: "https://www.headspace.com/" },
    { name: "Calm", focus: "Sleep and meditation", href: "https://apps.apple.com/us/app/calm/id571800810" },
    { name: "Daylio", focus: "Mood diary and goals", href: "https://daylio.net/" },
  ],
  rows: [
    {
      need: "Someone to talk to",
      feature: "AI companion",
      cells: [yes("Zummie"), yes("Ebb"), none, none],
    },
    {
      need: "A way to name it",
      feature: "Mood tracking",
      cells: [yes("Five moods"), none, yes("Tracker"), yes("Mood diary")],
    },
    {
      need: "A way to let it out",
      feature: "Journaling",
      cells: [yes("Guided, with voice"), none, none, yes("Diary templates")],
    },
    {
      need: "Something small to do",
      feature: "Practices and goals",
      cells: [yes("30s to 5 min"), yes("Suggested activities"), yes("Meditations"), yes("Goals and habits")],
    },
    {
      need: "People who get it",
      feature: "Peer groups",
      cells: [yes("Circles"), none, none, none],
    },
    {
      need: "Professional help",
      feature: "Therapist or coach",
      cells: [{ yes: false, text: "Not in the app" }, yes("Therapy and coaching"), none, none],
    },
  ],
  note: "Checked December 2026 on each company's website or App Store page. “Not listed” means that page didn't mention it, not that the app lacks it. The Zumlo column describes this design.",
  differences: [
    {
      title: "Starts with the feeling",
      copy: "Home opens on how you are and one small thing to do. The library comes later.",
    },
    {
      title: "Built for low energy",
      copy: "Every path has a version that takes seconds: one face, one breath, one sentence.",
    },
    {
      title: "Leads back to people",
      copy: "The companion is one of three ways in. Circle has equal weight in the navigation.",
    },
  ],
  strongerHeading: "Where others are stronger",
  stronger:
    "Headspace offers human therapy and coaching inside its product. Zumlo doesn't, so it has to be clear about what it is and make the way to professional help easy to see.",
}

export const ZUMLO_CHAPTER_SCREENS = ZUMLO_SOLUTION.steps.map((s) => s.screen)
