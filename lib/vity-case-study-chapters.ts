import type { VityScreenshot } from "@/lib/vity-case-study-data"

const redesign = (
  file: string,
  title: string,
  caption: string,
  alt: string
): VityScreenshot => ({
  src: `/images/projects/vity/redesign/${file}.png`,
  width: 2880,
  height: 1800,
  title,
  caption,
  alt,
})

export const VITY_CHAPTERS = [
  { id: "overview", short: "Overview", mobile: "Overview" },
  { id: "problem", short: "Problem", mobile: "Problem" },
  { id: "users", short: "Users", mobile: "Users" },
  { id: "walkthrough", short: "Solution", mobile: "Solution" },
  { id: "goals", short: "Goals", mobile: "Goals" },
  { id: "situation", short: "V1 audit", mobile: "V1 audit" },
  { id: "action", short: "Design", mobile: "Design" },
  { id: "result", short: "Results", mobile: "Results" },
] as const

export const VITY_PROBLEM = {
  label: "01 · The problem",
  heading: "Every AI starts by asking who you are",
  lead: "People now move between ChatGPT, Claude, Gemini and coding agents in a single day. Each one keeps its own memory, or none. So the same role, project and preferences get typed again in every tool.",
  scaleHeading: "How many run into it",
  scaleHint: "Three surveys. In one, about half had given up on a task over re-explaining.",
  stats: [
    {
      value: "49%",
      share: 49,
      claim: "of US adults use AI chatbots",
      context: "Up from 33% in 2024",
      source: "Pew Research Center, Feb 2026, 5,119 US adults",
      href: "https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/",
    },
    {
      value: "58%",
      share: 58,
      claim: "of people surveyed use three or more chatbots",
      context: "Each extra tool is another place to start over",
      source: "ChatOn, Nov 2026, 352 US adults aged 20–45",
      href: "https://chaton.ai/blog/most-americans-use-three-or-more-ai-chatbots-chaton-study-finds/",
    },
    {
      value: "About half",
      share: 50,
      claim: "have abandoned a task over re-explaining",
      context: "The same people lose 5.5 hours a month to it, on average",
      source: "Bluehost, Sept 2026, 1,016 regular AI users, via Allwork.Space",
      href: "https://allwork.space/2026/11/your-ai-forgot-again-ai-users-lose-more-than-8-workdays-a-year-re-explaining-themselves-to-assistants",
    },
  ],
  caveat:
    "These are three separate surveys, so the percentages can't be multiplied together. ChatOn and Bluehost both sell AI products, and hours lost are self-reported.",
  twistHeading: "Vity solves this. Its setup got in the way.",
  twist:
    "Vity keeps one memory and brings it into every AI tool. But new users met four setup steps and two requests for personal data before they saw it work once.",
  questionLabel: "Design question",
  question:
    "How might we let someone feel “it already knows me” before we ask them to trust us with more?",
} as const

export const VITY_USERS = {
  label: "02 · The users",
  heading: "Three people, one shared frustration",
  lead: "Vity is built for people who use more than one AI tool a day. These are proto-personas: working profiles drawn from Vity's stated audience and the two paths in the product, not from user interviews.",
  personas: [
    {
      priority: "Primary",
      name: "The daily switcher",
      who: "Consultant, writer, researcher or product manager",
      tools: "ChatGPT, Claude and Gemini in the browser",
      goal: "Pick up work in any AI tool without a briefing first.",
      pains: [
        "Pastes the same background into every new chat",
        "Gets generic answers when they skip it",
        "Can't remember which tool knows what",
      ],
      need: "See a memory appear in a real chat, quickly.",
    },
    {
      priority: "Secondary",
      name: "The agent builder",
      who: "Developer building apps or running coding agents",
      tools: "Claude Code, Cursor, OpenClaw, own API apps",
      goal: "Give an agent lasting context without building storage.",
      pains: [
        "Stack and conventions reset every session",
        "Browser extension setup is irrelevant to them",
        "Has to hunt for the API key",
      ],
      need: "A separate path that goes straight to an API key.",
    },
    {
      priority: "Design check",
      name: "The careful first-timer",
      who: "Curious about AI memory, wary of sharing chats",
      tools: "One or two AI apps, personal and work mixed",
      goal: "Try it without handing over their whole digital life.",
      pains: [
        "Asked for Gmail and Calendar before any benefit",
        "Unsure what is read, stored or shared",
        "Earns credits for sharing, so skipping feels like losing out",
      ],
      need: "Plain consent, a guilt-free skip, and a way to inspect everything.",
    },
  ],
  moreHeading: "How they arrive, and where V1 lost them",
  moreHint: "Three ways in, and a journey map from discovery to return.",
  arrivalHeading: "How they arrive",
  arrivals: [
    { from: "Chrome Web Store", to: "Installs the extension to fix repetition in chat" },
    { from: "Referral link", to: "Joins through a friend, with bonus credits" },
    { from: "Developer tools", to: "Looks for memory they can call from an agent" },
  ],
  journeyHeading: "The daily switcher's journey in V1",
  journeyLead:
    "Interest is highest at sign-up. V1 spent it on setup, then stopped just before the payoff.",
  journey: [
    {
      stage: "Discover",
      does: "Sees “one memory for every AI”",
      feels: "Hopeful",
      level: 4,
      pain: "The promise is clear, the proof is not",
      fix: "Show the memory bar working before asking for anything",
    },
    {
      stage: "Sign in",
      does: "Scans cards, a checklist and an FAQ",
      feels: "Unsure",
      level: 3,
      pain: "Four blocks compete with one button",
      fix: "One promise, one button",
    },
    {
      stage: "Connect",
      does: "Picks AI apps, then Gmail, Calendar and X",
      feels: "Guarded",
      level: 1,
      pain: "Two data requests before any value",
      fix: "One request, the rest moves to later",
    },
    {
      stage: "Finish",
      does: "Reads a credit total and a referral box",
      feels: "Flat",
      level: 2,
      pain: "Setup ends with nothing to try",
      fix: "End on a prompt to run in ChatGPT",
    },
    {
      stage: "Return",
      does: "Faces 14 ungrouped sidebar links",
      feels: "Lost",
      level: 2,
      pain: "Core pages and apps are mixed together",
      fix: "Grouped navigation and a useful home",
    },
  ],
  journeyNote: "Mood levels are a design judgement from the V1 walkthrough, not survey data.",
} as const

export const VITY_GOALS = {
  label: "04 · The goals",
  heading: "Get people to their first recall",
  lead: "First recall is the moment Vity adds the right memory to a real chat. It is where the user's goal and the business goal meet, so it became the target for every decision.",
  columns: [
    {
      title: "Business goal",
      summary: "Turn sign-ups into active users.",
      points: [
        "Vity has a free plan with monthly credits and a paid upgrade",
        "Nobody upgrades or refers a friend before it has worked for them",
        "Connected apps and the Apps directory only matter after that",
      ],
    },
    {
      title: "User goal",
      summary: "Stop repeating myself.",
      points: [
        "See it work in the tools I already use",
        "Know what it remembers about me",
        "Decide what gets shared, every time",
      ],
    },
    {
      title: "Design goal",
      summary: "Ask for less, prove more.",
      points: [
        "One decision on each screen",
        "Show value before requesting sensitive data",
        "Finish on an action, not a summary",
      ],
    },
  ],
  constraintsLabel: "Constraints",
  constraints:
    "Google sign-in stays. The Chrome extension is required for in-chat recall. Browser users and developers share one product, so the flow has to split early and cleanly.",
} as const

/** Part of a 2420 x 1512 screen to show, as a 5:4 crop. */
export interface VityCrop {
  x: number
  y: number
  w: number
}

export interface VitySolutionStep {
  number: string
  title: string
  thought: string
  answer: string
  crop: VityCrop
  shot: VityScreenshot
}

export const VITY_SOLUTION: {
  label: string
  heading: string
  lead: string
  chatsHeading: string
  chats: {
    title: string
    memories: string[]
    message: string
    after: string
  }[]
  chatsNote: string
  stepsHeading: string
  steps: VitySolutionStep[]
  ruleHeading: string
  rule: string
  builderHeading: string
  builder: string
  moreHeading: string
  moreHint: string
  more: VityScreenshot[]
} = {
  label: "03 · The solution",
  heading: "Tell it once, not every time",
  lead: "The easiest way to understand Vity is to ask an AI for help twice: once without it, and once with it.",
  chatsHeading: "The same question, asked twice",
  chats: [
    {
      title: "Without Vity",
      memories: [],
      message:
        "I'm a product designer. I work on an app for busy parents. I like short answers with bullet points. We launch in March. Now, can you help me plan five user interviews?",
      after: "Then you type it all again in the next AI app.",
    },
    {
      title: "With Vity",
      memories: ["Product designer", "App for busy parents", "Short answers", "Launch in March"],
      message: "Can you help me plan five user interviews?",
      after: "Vity offers what it remembers. You choose what goes in.",
    },
  ],
  chatsNote: "A made-up example to show the idea.",
  stepsHeading: "How someone gets there",
  steps: [
    {
      number: "1",
      title: "Sign in",
      thought: "“Does it work with the AI I use?”",
      answer: "Five AI apps are shown right above the button, so the answer takes one look.",
      crop: { x: 50, y: 390, w: 950 },
      shot: redesign("redesign-01-login", "Sign in", "One promise, five AI apps, one button.", "Vity sign-in screen with the line One memory for every AI you use and a Continue with Google button"),
    },
    {
      number: "2",
      title: "See it first",
      thought: "“What does it actually do?”",
      answer: "A small preview shows memories going into a chat, before anything is installed.",
      crop: { x: 1217, y: 390, w: 1000 },
      shot: redesign("redesign-03-chrome-ext", "See it first", "A preview of memories inside a Claude chat.", "Add to Chrome screen beside an interactive preview of three selectable memories above a Claude chat input"),
    },
    {
      number: "3",
      title: "Choose what to share",
      thought: "“What is it going to read?”",
      answer: "Only the apps you pick, and the button names them. Or skip it for now.",
      crop: { x: 700, y: 385, w: 1020 },
      shot: redesign("redesign-04-connect-llms", "Choose what to share", "Pick each app yourself, or skip.", "Learn from your past chats screen with ChatGPT and Claude selected and a Skip for now link"),
    },
    {
      number: "4",
      title: "Watch it learn",
      thought: "“Did it get me right?”",
      answer: "Facts appear as Vity finds them. If something is missing, you can add it yourself.",
      crop: { x: 1126, y: 326, w: 1080 },
      shot: redesign("redesign-05-build-memory", "Watch it learn", "Facts appear while chats are read.", "Building your memory screen with a profile card filling in with facts and areas of interest"),
    },
    {
      number: "5",
      title: "Ask the first question",
      thought: "“So, was it worth it?”",
      answer: "Setup ends with a question to copy and a button to ChatGPT. You see it work straight away.",
      crop: { x: 500, y: 170, w: 1040 },
      shot: redesign("redesign-06-everywhere", "Ask the first question", "A question to copy and a link to ChatGPT.", "Use Maximem Vity everywhere screen with a copyable starter prompt and Open ChatGPT button"),
    },
    {
      number: "6",
      title: "Stay in control",
      thought: "“What does it know about me?”",
      answer: "Every memory is in one list. The text stays hidden until you press Show.",
      crop: { x: 450, y: 130, w: 1040 },
      shot: redesign("redesign-memories", "Stay in control", "One list, hidden until you press Show.", "Memories table with masked entries, source icons, filter and Show controls"),
    },
  ],
  ruleHeading: "The rule behind every screen",
  rule: "Vity suggests. You choose. It has to show that it works before it asks for more.",
  builderHeading: "And if you build with AI?",
  builder:
    "One question at the start, “Where do you use AI?”, sends developers down their own path to an API key. They never see the browser setup.",
  moreHeading: "After the first day",
  moreHint: "Home, more sources, apps, memory maps and the playground.",
  more: [
    redesign("redesign-07-dashboard", "Home", "What is connected, and ideas for what to ask next.", "Vity dashboard with memory counts, suggested prompts, suggested apps and grouped sidebar"),
    redesign("redesign-data-connectors", "More sources", "Extra data requests wait here until people want them.", "Data and Connectors page with ChatGPT, Claude, Gemini, Perplexity and Grok import buttons"),
    redesign("redesign-apps", "Apps", "Tools for writing, reading and meetings that share one memory.", "Apps directory with WaitPro, Echo, Summarize For Me, Sound Like Me and others"),
    redesign("redesign-memory-graph", "Memory map", "Memories grouped by topic.", "Memory graph linking the user to topic clusters from different AI apps"),
    redesign("redesign-knowledge-graph", "Profile map", "Who you are, what you use and what you prefer.", "Knowledge graph organising identity, tools and preferences"),
    redesign("redesign-playground", "Playground", "Try Vity without leaving the page.", "Try Vity in your browser playground showing a Claude reply using three memories"),
  ],
}

export const VITY_SOLUTION_SHOTS = [
  ...VITY_SOLUTION.steps.map((step) => step.shot),
  redesign("redesign-02-where-ai", "Where do you use AI?", "Browser users and builders split here.", "Where do you use AI screen with two cards, Browser and desktop apps, and An app or agent you're building"),
  ...VITY_SOLUTION.more,
]
