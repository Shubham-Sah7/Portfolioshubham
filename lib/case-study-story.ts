/**
 * Story mode: a persona walks through a case study, says what they feel at
 * each chapter, and the designer answers. Lines are written from the
 * personas; they are not interview quotes.
 */
export type StoryMood = "sad" | "neutral" | "happy"

export interface StoryLook {
  hair: string
  skin: string
  top: string
  pants: string
  accent: string
  /** Extra pixels: [x, y, colour key] */
  extras: readonly (readonly [number, number, "hair" | "top" | "accent"])[]
}

export interface StoryPersona {
  id: string
  name: string
  hint: string
  look: StoryLook
}

export interface StoryStop {
  /** id of the chapter section on the page */
  id: string
  mood: StoryMood
  /** One line per persona, in the same order as `personas` */
  says: readonly [string, string, string]
  designer: string
}

export interface CaseStudyStoryData {
  product: string
  personas: readonly [StoryPersona, StoryPersona, StoryPersona]
  stops: readonly StoryStop[]
}

const SHOULDER_BAG = [
  [3, 8, "accent"], [4, 9, "accent"], [5, 10, "accent"], [6, 11, "accent"],
  [7, 12, "accent"], [8, 12, "accent"], [9, 12, "accent"], [8, 11, "accent"], [9, 11, "accent"],
] as const
const HEADPHONES = [
  [3, 0, "accent"], [4, 0, "accent"], [5, 0, "accent"], [6, 0, "accent"], [7, 0, "accent"], [8, 0, "accent"],
  [2, 1, "accent"], [9, 1, "accent"],
  [1, 3, "accent"], [1, 4, "accent"], [1, 5, "accent"], [10, 3, "accent"], [10, 4, "accent"], [10, 5, "accent"],
] as const
const SCARF = [
  [3, 8, "accent"], [4, 8, "accent"], [5, 8, "accent"], [6, 8, "accent"], [7, 8, "accent"], [8, 8, "accent"],
  [8, 9, "accent"], [8, 10, "accent"],
] as const
const LONG_HAIR = [
  [1, 3, "hair"], [1, 4, "hair"], [1, 5, "hair"], [1, 6, "hair"], [1, 7, "hair"], [2, 7, "hair"],
  [10, 3, "hair"], [10, 4, "hair"], [10, 5, "hair"], [10, 6, "hair"], [10, 7, "hair"], [9, 7, "hair"],
] as const
const NOTEBOOK = [
  [8, 10, "accent"], [9, 10, "accent"], [10, 10, "accent"], [8, 11, "accent"], [9, 11, "accent"], [10, 11, "accent"],
  [8, 12, "accent"], [9, 12, "accent"], [10, 12, "accent"],
] as const
const HOOD = [
  [3, 0, "top"], [4, 0, "top"], [5, 0, "top"], [6, 0, "top"], [7, 0, "top"], [8, 0, "top"],
  [2, 1, "top"], [3, 1, "top"], [8, 1, "top"], [9, 1, "top"], [2, 2, "top"], [9, 2, "top"],
  [1, 2, "top"], [1, 3, "top"], [1, 4, "top"], [1, 5, "top"], [1, 6, "top"], [1, 7, "top"], [2, 7, "top"],
  [10, 2, "top"], [10, 3, "top"], [10, 4, "top"], [10, 5, "top"], [10, 6, "top"], [10, 7, "top"], [9, 7, "top"],
] as const
const BERET = [
  [2, 0, "accent"], [3, 0, "accent"], [4, 0, "accent"], [5, 0, "accent"], [6, 0, "accent"], [7, 0, "accent"], [8, 0, "accent"], [9, 0, "accent"],
  [1, 1, "accent"], [2, 1, "accent"], [3, 1, "accent"], [4, 1, "accent"], [5, 1, "accent"], [6, 1, "accent"], [7, 1, "accent"], [8, 1, "accent"], [9, 1, "accent"], [10, 1, "accent"],
] as const

export const DESIGNER_LOOK: StoryLook = {
  hair: "#5A3A28",
  skin: "#C98F62",
  top: "#3A3A40",
  pants: "#6C7A99",
  accent: "#F26522",
  extras: BERET,
}

export const VITY_STORY: CaseStudyStoryData = {
  product: "Vity",
  personas: [
    {
      id: "switcher",
      name: "The daily switcher",
      hint: "Uses three AI apps a day",
      look: { hair: "#8A5230", skin: "#EDBB94", top: "#F26522", pants: "#4F6188", accent: "#F4D58D", extras: SHOULDER_BAG },
    },
    {
      id: "builder",
      name: "The agent builder",
      hint: "Builds with coding agents",
      look: { hair: "#6B4B8A", skin: "#A66B45", top: "#2F9E7E", pants: "#59606E", accent: "#E8E4D8", extras: HEADPHONES },
    },
    {
      id: "careful",
      name: "The careful first-timer",
      hint: "Curious, but wary of sharing",
      look: { hair: "#B4532F", skin: "#F3CBA9", top: "#5C86C9", pants: "#6E5A7E", accent: "#F2C14E", extras: SCARF },
    },
  ],
  stops: [
    {
      id: "overview",
      mood: "neutral",
      says: [
        "Hi! I use three AI apps a day, and none of them remember me.",
        "Hi! I build with AI agents. They forget my project every session.",
        "Hi! I'm curious about AI memory. I'm also a bit nervous about it.",
      ],
      designer: "My job was to get them to “it already knows me” with less effort. Let's walk through it.",
    },
    {
      id: "problem",
      mood: "sad",
      says: [
        "I've explained my job to ChatGPT, Claude and Gemini. All today.",
        "New session, same stack, same rules. I paste them in again.",
        "Everyone says it saves time. But what does it keep about me?",
      ],
      designer: "3.24 billion people used AI chat in October, and each new tool starts from zero. Vity is one memory for all of them.",
    },
    {
      id: "users",
      mood: "neutral",
      says: [
        "That's me in the first card. I just want to start working.",
        "I'm the second card. I don't need a browser extension.",
        "I'm the third card. Show me before you ask me.",
      ],
      designer: "Three people, one need: see it work before giving more.",
    },
    {
      id: "walkthrough",
      mood: "happy",
      says: [
        "I asked one short question and it already knew my work. Finally!",
        "One question, and I'm on my own path with an API key.",
        "I picked two apps, and I can see everything it learned.",
      ],
      designer: "It shows that it works first. Only then does it ask for anything.",
    },
    {
      id: "goals",
      mood: "neutral",
      says: [
        "My goal? Stop repeating myself.",
        "My goal? Get a key and get going.",
        "My goal? Decide what gets shared.",
      ],
      designer: "Ours is the first recall: the right memory showing up in a real chat.",
    },
    {
      id: "situation",
      mood: "sad",
      says: [
        "Four steps, then a credit total. I still haven't seen it work.",
        "Nine sidebar links, and I'm still in setup.",
        "My Gmail and calendar? We've only just met.",
      ],
      designer: "That was the first version. Each of those moments became something to remove, or to move until later.",
    },
    {
      id: "action",
      mood: "neutral",
      says: [
        "Which version gets me to the good part?",
        "Which version skips what I don't need?",
        "Which version asks me for less?",
      ],
      designer: "We explored five. Two ideas survived: show facts live, and end by seeing it work.",
    },
    {
      id: "result",
      mood: "happy",
      says: [
        "Fewer steps, and it ends on something I can use.",
        "No extension, no detour.",
        "One data request. I can live with that.",
      ],
      designer: "Four steps became three, and two data requests became one. Next I'd measure time to first recall.",
    },
  ],
}

export const ZUMLO_STORY: CaseStudyStoryData = {
  product: "Zumlo",
  personas: [
    {
      id: "nobody",
      name: "Nobody to call",
      hint: "Can't say it to the people nearby",
      look: { hair: "#7B4B94", skin: "#EDBB94", top: "#4EA08B", pants: "#4F6188", accent: "#F4D58D", extras: LONG_HAIR },
    },
    {
      id: "between",
      name: "Between sessions",
      hint: "Sees a therapist once a month",
      look: { hair: "#A5512E", skin: "#A66B45", top: "#715A7D", pants: "#59606E", accent: "#F4E3B2", extras: NOTEBOOK },
    },
    {
      id: "empty",
      name: "Running on empty",
      hint: "Burnt out, never asked for help",
      look: { hair: "#8A5230", skin: "#F3CBA9", top: "#FA9A46", pants: "#5E6F73", accent: "#FA9A46", extras: HOOD },
    },
  ],
  stops: [
    {
      id: "overview",
      mood: "sad",
      says: [
        "It's late, and I don't know who to call.",
        "My next appointment is three weeks away.",
        "I'm so tired. Please don't give me homework.",
      ],
      designer: "Zumlo is designed for exactly these moments. Walk with them for a bit.",
    },
    {
      id: "why",
      mood: "sad",
      says: [
        "I thought I was the only lonely one. It's one in six people.",
        "One appointment a month. What about the other 29 days?",
        "Getting help looks like a lot of work.",
      ],
      designer: "1.2 billion people live with a mental disorder. Zumlo's founder knows that struggle, and that's why the app exists.",
    },
    {
      id: "people",
      mood: "neutral",
      says: [
        "I have people around me. I just can't say it to them.",
        "By the time I see my therapist, I've forgotten the hard parts.",
        "If I miss one day, I feel like I've failed.",
      ],
      designer: "Different lives, same need: something that is there now and asks for very little.",
    },
    {
      id: "solution",
      mood: "happy",
      says: [
        "It listened. Then it showed me people who get it.",
        "I wrote it down when it happened, so I can bring it up next time.",
        "Thirty seconds. I can do thirty seconds.",
      ],
      designer: "Each screen answers one thought from a bad night. It supports care and doesn't replace it.",
    },
    {
      id: "compare",
      mood: "neutral",
      says: [
        "So I don't need four apps at midnight?",
        "My mood, my journal and my practice, in one place?",
        "Just one thing to open?",
      ],
      designer: "That's the difference. Others do parts very well, and some offer human therapy. Zumlo joins up the everyday support.",
    },
    {
      id: "situation",
      mood: "sad",
      says: [
        "I opened it to talk, and got a wall of cards.",
        "Four tabs, and buttons on top of buttons.",
        "It's too much. I'd close it.",
      ],
      designer: "V1 asked for the most on days when people had the least. So we took things away.",
    },
    {
      id: "action",
      mood: "neutral",
      says: [
        "Can I just say “sad” without explaining?",
        "Can I talk instead of type?",
        "Can it be something small?",
      ],
      designer: "Yes to all three: five faces, voice journaling and five-minute practices.",
    },
    {
      id: "result",
      mood: "happy",
      says: [
        "Now I know where to go at 3 a.m.",
        "The days in between have a place now.",
        "I did one small thing today. That counts.",
      ],
      designer: "Four tabs became two, and a reset is one tap from Home. Next: make human help easier to reach.",
    },
  ],
}
