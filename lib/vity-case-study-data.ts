export interface VityScreenshot {
  src: string
  width: number
  height: number
  alt: string
  title: string
  caption: string
}

export interface VityComparisonItem {
  number: string
  title: string
  before: VityScreenshot
  after: VityScreenshot
  friction: string
  conversionWin: string
}

export const VITY_CASE_STUDY_STORY = {
  meta: {
    eyebrow: "MAXIMEM VITY · STAR CASE STUDY · 2026",
    title: "Simplifying the way AI remembers you",
    subtitle:
      "Cutting Vity's onboarding steps, premature permissions, and UI clutter to unblock user activation.",
    narrativeTag:
      "Problem first: turning a 6-screen feature-heavy setup into a 3-stage AI memory flow.",
    role: "Product Designer",
    timeline: "2026",
    product: "Maximem Vity",
    surfaces: "Web App, Extension, API",
    liveProductUrl: "https://app.maximem.ai/main-dashboard",
    prototypeUrl: "https://vityyy.vercel.app/",
  },

  heroStats: [
    {
      value: "4 → 3",
      label: "Onboarding stages",
      detail: "Removed Step 3 Context Tools & passive end",
    },
    {
      value: "9 → 0",
      label: "Sidebar links in setup",
      detail: "Zero empty-tab distractions mid-flow",
    },
    {
      value: "2 → 1",
      label: "Trust gates upfront",
      detail: "Deferred Gmail, Calendar & X post-value",
    },
    {
      value: "0 → 3",
      label: "Live proof moments",
      detail: "Preview, live stream & Playground",
    },
  ],

  heroImage: {
    src: "/images/projects/vity/redesign/redesign-07-dashboard.png",
    width: 2880,
    height: 1800,
    alt: "Redesigned Maximem Vity dashboard with personalized prompts, connected apps summary, memory count, and dedicated AI apps",
    title: "Redesigned Vity Workspace",
    caption: "Final shipped home: 42 active memories, 3 connected apps, and starter prompts.",
  } satisfies VityScreenshot,

  // S — SITUATION (THE PROBLEM FIRST)
  situation: {
    label: "S · SITUATION (THE PROBLEM)",
    heading: "Heavy onboarding stalled users before first value",
    lead: "Vity gives users a shared memory across ChatGPT, Claude, Gemini, and coding agents—so context never resets when switching tools. Yet V1 onboarding buried that value under 6 dense screens, 9 sidebar links, and early Gmail/Calendar permissions.",
    problems: [
      {
        code: "P1",
        title: "Dense entry screens",
        detail: "Screen zero mixed feature cards, checklists, login, and an FAQ accordion.",
      },
      {
        code: "P2",
        title: "9 empty sidebar tabs exposed",
        detail: "Full app navigation + an error banner appeared mid-onboarding.",
      },
      {
        code: "P3",
        title: "Two upfront trust gates",
        detail: "Asked for AI chat tabs plus Gmail, Calendar & X before proving recall.",
      },
      {
        code: "P4",
        title: "Passive completion screen",
        detail: "Ended on 400 credits and a referral box with zero prompt to try Vity.",
      },
    ],
    originalScreens: [
      {
        step: "01",
        label: "Login & FAQ",
        note: "Too many competing blocks.",
        screenshot: {
          src: "/images/projects/vity/original/01-welcome.jpg",
          width: 1024,
          height: 639,
          alt: "Original Maximem Vity login screen showing white auth box, two left preview cards, and FAQ section",
          title: "01 · Original Welcome & Login",
          caption: "Original login crowded with FAQ and preview cards.",
        } satisfies VityScreenshot,
      },
      {
        step: "02",
        label: "Google OAuth",
        note: "Entered full sidebar shell.",
        screenshot: {
          src: "/images/projects/vity/original/02-google-auth.png",
          width: 1024,
          height: 514,
          alt: "Original Google OAuth account selection screen for Maximem Vity",
          title: "02 · Original Google OAuth",
          caption: "OAuth dropped directly into 9-item navigation chrome.",
        } satisfies VityScreenshot,
      },
      {
        step: "03",
        label: "Path Selection",
        note: "Extension jargon + error banner.",
        screenshot: {
          src: "/images/projects/vity/original/03-onboarding-path.jpg",
          width: 1024,
          height: 613,
          alt: "Original Vity onboarding path screen inside 9-item left sidebar with extension warning banner",
          title: "03 · Original Path Selection",
          caption: "9 sidebar links and warning banner behind path choice.",
        } satisfies VityScreenshot,
      },
      {
        step: "04",
        label: "AI Apps Gate",
        note: "Warned about background tabs.",
        screenshot: {
          src: "/images/projects/vity/original/04-connect-apps.jpg",
          width: 1024,
          height: 625,
          alt: "Original step 2 onboarding screen for selecting AI apps",
          title: "04 · Original Connect AI Apps",
          caption: "Pills with tab-warning copy before any preview.",
        } satisfies VityScreenshot,
      },
      {
        step: "05",
        label: "Context Tools Gate",
        note: "Asked for Gmail & Calendar early.",
        screenshot: {
          src: "/images/projects/vity/original/05-context-tools.jpg",
          width: 1024,
          height: 830,
          alt: "Original step 3 onboarding screen asking users to connect Chrome, X, Gmail, and Calendar",
          title: "05 · Original Context Tools Gate",
          caption: "Second gate asking for Inbox and Calendar before recall.",
        } satisfies VityScreenshot,
      },
      {
        step: "06",
        label: "Credit Finish",
        note: "Stopped without a live prompt.",
        screenshot: {
          src: "/images/projects/vity/original/06-completion.jpg",
          width: 1024,
          height: 865,
          alt: "Original completion screen showing 400 credits earned and referral input box",
          title: "06 · Original Completion Screen",
          caption: "Static credit tally with no instant activation action.",
        } satisfies VityScreenshot,
      },
    ],
  },

  // T — TASK
  task: {
    label: "T · TASK (DESIGN GOAL)",
    heading: "Cut setup steps and get users to live recall in 3 stages",
    lead: "Redesign onboarding to reduce screen count, hide premature chrome, defer invasive permissions, and prove shared AI memory directly in chat.",
    productScreens: [
      {
        src: "/images/projects/vity/redesign/redesign-03-chrome-ext.png",
        width: 2880,
        height: 1800,
        alt: "Maximem Vity browser injection bar hovering above a Claude chat input showing three selectable memories",
        title: "Goal 1 · Instant Recall in Chat",
        caption: "Surface toggleable memory chips directly above Claude, ChatGPT, and Gemini.",
      },
      {
        src: "/images/projects/vity/redesign/redesign-apps.png",
        width: 2880,
        height: 1800,
        alt: "Maximem Vity Apps directory showing specialized apps running on shared memory",
        title: "Goal 2 · Shared Memory Ecosystem",
        caption: "Power focused AI tools from one user-controlled memory profile.",
      },
    ] satisfies VityScreenshot[],
  },

  // A — ACTION (EXPLORATIONS, REJECTED FLOWS & BEFORE/AFTER FIXES)
  action: {
    label: "A · ACTION (WHAT WE CHANGED)",
    explorationsHeading: "01 · Five onboarding directions tested & why we narrowed down",
    explorationsLead: "Tested five structural prototypes before choosing what to cut and what to keep.",
    boardScreenshot: {
      src: "/images/projects/vity/explorations/onboarding-experiments-board.jpg",
      width: 829,
      height: 1024,
      alt: "Figma exploration board comparing original onboarding with Options 1, 2, 3, 4, and 6",
      title: "Onboarding Exploration Board (V1 vs. Options 1–6)",
      caption: "V1 compared against five alternative onboarding concepts.",
    } satisfies VityScreenshot,
    options: [
      {
        code: "OPTION 01",
        name: "Simple and light",
        status: "Rejected as-is",
        detail: "Clean 3-step light flow, but ended on credits and missed API builders.",
        screenshot: {
          src: "/images/projects/vity/explorations/option-1.png",
          width: 622,
          height: 130,
          alt: "Option 1 light 3-screen wizard from Google login to AI app pills to 400 credits added",
          title: "Option 1 — Simple and light",
          caption: "Minimal light flow still ending on credits.",
        } satisfies VityScreenshot,
      },
      {
        code: "OPTION 02",
        name: "Value-first, live import",
        status: "Adopted · Stage 2",
        detail: "Live LEARNED FACTS + YOUR PROFILE removed waiting anxiety—adopted into Stage 2.",
        screenshot: {
          src: "/images/projects/vity/explorations/option-2.png",
          width: 606,
          height: 130,
          alt: "Option 2 dark flow with Add Vity to Chrome, Bring in your past chats, and Vity is getting to know you",
          title: "Option 2 — Value-first, live import",
          caption: "Dark UI proving live memory extraction during import.",
        } satisfies VityScreenshot,
      },
      {
        code: "OPTION 03",
        name: "No wizard: setup lives on Home",
        status: "Rejected",
        detail: "Home sidebar checklist brought back V1 empty-tab distractions.",
        screenshot: {
          src: "/images/projects/vity/explorations/option-3.png",
          width: 405,
          height: 140,
          alt: "Option 3 workspace checklist alongside left sidebar navigation and Your memory panel",
          title: "Option 3 — No wizard: setup lives on Home",
          caption: "Exposed sidebar destinations prematurely.",
        } satisfies VityScreenshot,
      },
      {
        code: "OPTION 04",
        name: "One page, then prove it works",
        status: "Evolved · Stage 3",
        detail: "Ended with 'Now see it work.' in ChatGPT/Claude—became our Stage 3 launchpad.",
        screenshot: {
          src: "/images/projects/vity/explorations/option-4.png",
          width: 405,
          height: 130,
          alt: "Option 4 single-page Make every AI know you followed by Now see it work launch screen",
          title: "Option 4 — One page, then prove it works",
          caption: "Introduced instant recall check before Dashboard.",
        } satisfies VityScreenshot,
      },
      {
        code: "OPTION 06",
        name: "Onboard inside ChatGPT itself",
        status: "Deferred",
        detail: "In-ChatGPT overlay felt fast, but broke across Claude, Gemini, and API tools.",
        screenshot: {
          src: "/images/projects/vity/explorations/option-6.png",
          width: 446,
          height: 136,
          alt: "Option 6 Two steps and you are done followed by floating Vity extension inside ChatGPT",
          title: "Option 6 — Onboard inside ChatGPT itself",
          caption: "Too single-host coupled for multi-AI onboarding.",
        } satisfies VityScreenshot,
      },
    ],

    comparisonsHeading: "02 · Screen-by-screen fixes that drove conversion",
    comparisonsLead: "Each change targeted a specific drop-off blocker from V1.",
    comparisons: [
      {
        number: "01",
        title: "Login · 4 competing blocks → 1 CTA",
        before: {
          src: "/images/projects/vity/original/01-welcome.jpg",
          width: 1024,
          height: 639,
          alt: "Original Vity login page with preview cards, white box, checklist, and FAQ",
          title: "Before — Original Welcome",
          caption: "Cards, checklist, auth box & FAQ.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-01-login.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Vity login page with dark surface, supported AI logos, and single Google CTA",
          title: "After — Focused Split Login",
          caption: "One promise, app badges & Google button.",
        },
        friction: "FAQs and cards crowded sign-in.",
        conversionWin: "Single focal CTA accelerates first click.",
      },
      {
        number: "02",
        title: "Entry · 9 sidebar links → 0 distractors",
        before: {
          src: "/images/projects/vity/original/03-onboarding-path.jpg",
          width: 1024,
          height: 613,
          alt: "Original path selection embedded inside 9-link dashboard sidebar with warning banner",
          title: "Before — Embedded in Sidebar",
          caption: "9 nav links + extension error banner.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-02-where-ai.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned distraction-free intent selection asking Where do you use AI",
          title: "After — Intent-First Entry",
          caption: "Clean canvas asking 'Where do you use AI?'.",
        },
        friction: "Sidebar tabs + warning banner broke focus.",
        conversionWin: "'Browser vs. Agent' choice prevents mid-setup exits.",
      },
      {
        number: "03",
        title: "AI Import · Tab anxiety → Clear consent",
        before: {
          src: "/images/projects/vity/original/04-connect-apps.jpg",
          width: 1024,
          height: 625,
          alt: "Original AI app connection step warning users to keep tabs open",
          title: "Before — Multi-step App Stepper",
          caption: "Dense pills with tab warnings.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-04-connect-llms.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Learn from your past chats screen with smart defaults and transparent explainer",
          title: "After — Transparent AI Consent",
          caption: "Smart defaults (2/5), toggle & explainer.",
        },
        friction: "Tab warnings triggered privacy hesitation.",
        conversionWin: "Plain-English consent + Skip keeps momentum high.",
      },
      {
        number: "04",
        title: "Context Tools · Cut from onboarding completely",
        before: {
          src: "/images/projects/vity/original/05-context-tools.jpg",
          width: 1024,
          height: 830,
          alt: "Original Step 3 screen requesting Chrome, X, Gmail, and Calendar during onboarding",
          title: "Before — Mandatory Step 3 Gate",
          caption: "Gmail & Calendar requested pre-value.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-data-connectors.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Data and Connectors dashboard view post-onboarding",
          title: "After — Moved to Data & Connectors",
          caption: "Post-setup hub with Saved/Failed counts.",
        },
        friction: "Asking for Inbox/Calendar stalled first-time signups.",
        conversionWin: "Deleting Step 3 reduced onboarding to 3 clean stages.",
      },
      {
        number: "05",
        title: "Finish · Passive credits → Instant first win",
        before: {
          src: "/images/projects/vity/original/06-completion.jpg",
          width: 1024,
          height: 865,
          alt: "Original finish screen focused on 400 credits and referral box",
          title: "Before — Passive Credit Summary",
          caption: "Stopped on 400 credits & referral input.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-06-everywhere.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Use Maximem Vity everywhere launchpad with copyable starter prompt and ChatGPT launch",
          title: "After — Try-It Launchpad",
          caption: "Copyable starter prompt + Open ChatGPT.",
        },
        friction: "Credit screens left users stuck before activation.",
        conversionWin: "One-click starter prompt turns completion into recall.",
      },
      {
        number: "06",
        title: "Dashboard · 14 flat links → Grouped home workspace",
        before: {
          src: "/images/projects/vity/original/07-dashboard.jpg",
          width: 1024,
          height: 585,
          alt: "Original Maximem Vity homepage dashboard with 14 ungrouped sidebar items, white canvas, heavy black KPI boxes, and blurry monochrome app tiles",
          title: "Before — Original Homepage Dashboard",
          caption: "14 flat sidebar items, harsh contrast, and repeating monochrome wave cards.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-07-dashboard.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Maximem Vity homepage dashboard with categorized sidebar, 42 memories KPI, categorized Suggested Apps, and Explore Graph CTA",
          title: "After — Calm Grouped Dashboard",
          caption: "Categorized sidebar, Search, Explore Graph shortcut, and distinct category app cards.",
        },
        friction: "14 sidebar links mixed core pages with apps on a jarring split-contrast shell.",
        conversionWin: "Grouped nav + scannable hierarchy speed up repeat daily engagement.",
      },
    ] satisfies VityComparisonItem[],
  },

  // R — RESULT (CONVERSION IMPACT & SHIPPED SYSTEM)
  result: {
    label: "R · RESULT (IMPACT & SHIPPED PRODUCT)",
    heading: "Fewer screens, clearer value, higher conversion path",
    lead: "Every removed screen and simplified decision shortened the route from Google login to active AI recall.",
    verifiedReductions: [
      {
        dimension: "Setup Flow",
        before: "4 steps post-OAuth (6 screens)",
        after: "3 stages ('Connect', 'Profile', 'Use it')",
        effect: "Shorter funnel to active recall",
      },
      {
        dimension: "Nav Noise",
        before: "9 sidebar links + warning banner",
        after: "0 sidebar distractors",
        effect: "Zero accidental exits mid-setup",
      },
      {
        dimension: "Entry Load",
        before: "Preview cards + checklist + FAQ",
        after: "1 headline + 1 Google CTA",
        effect: "Faster first-click sign-in",
      },
      {
        dimension: "Trust Gates",
        before: "2 gates (AI + Gmail/Calendar/X)",
        after: "1 optional consented AI import",
        effect: "Fewer high-friction refusals",
      },
      {
        dimension: "Completion",
        before: "400 credits + referral input",
        after: "Starter prompt + Playground",
        effect: "Immediate first product habit",
      },
      {
        dimension: "Dashboard Nav",
        before: "14 ungrouped links (core + apps mixed)",
        after: "8 grouped items + Search & Apps hub",
        effect: "Faster scanning & daily feature discovery",
      },
    ],
    conversionNarrative:
      "Verified interface reductions above reflect shipped builds; live telemetry tracks post-launch funnel conversion:",
    metricsTracked: [
      "Signup → Stage 3 Completion %",
      "Time to First Recall (sec)",
      "Extension vs. Import Drop-Off",
      "7-Day Prompt Reuse",
    ],
    shippedHeading: "Shipped live profile, Playground & memory inspection",
    shippedBlocks: [
      {
        code: "LIVE PROFILE & PLAYGROUND",
        title: "Stream memories live, then test safely in-app",
        pair: [
          {
            src: "/images/projects/vity/redesign/redesign-05-build-memory.png",
            width: 2880,
            height: 1800,
            alt: "Building your memory screen with live extracted facts, topic clusters, and background continue action",
            title: "Building Your Memory Profile",
            caption: "Real-time learned facts + background escape.",
          } satisfies VityScreenshot,
          {
            src: "/images/projects/vity/redesign/redesign-playground.png",
            width: 2880,
            height: 1800,
            alt: "Interactive Vity browser playground injecting three memories into a Claude response",
            title: "Interactive Browser Playground",
            caption: "Test prompt recall ('Using 3 memories') live.",
          } satisfies VityScreenshot,
        ],
      },
      {
        code: "MEMORY CONTROL · 3 LENSES",
        title: "Masked Table, 42-Node Cluster Graph & Knowledge Rules",
        pair: [
          {
            src: "/images/projects/vity/redesign/redesign-memory-graph.png",
            width: 2880,
            height: 1800,
            alt: "Memory Graph Network displaying 42 nodes across 5 topic clusters",
            title: "Memory Graph Network",
            caption: "42 nodes clustered across 5 topic streams.",
          } satisfies VityScreenshot,
          {
            src: "/images/projects/vity/redesign/redesign-knowledge-graph.png",
            width: 2880,
            height: 1800,
            alt: "Semantic Knowledge Hierarchy organizing Core Identity, stack, and design rules",
            title: "Semantic Knowledge Hierarchy",
            caption: "Structured identity, stack & design rules.",
          } satisfies VityScreenshot,
        ],
        listScreenshot: {
          src: "/images/projects/vity/redesign/redesign-memories.png",
          width: 2880,
          height: 1800,
          alt: "Privacy-masked Memories table showing source icons, filters, Show toggle, and Add Memory CTA",
          title: "Privacy-Masked Memories Table",
          caption: "Entries masked by default ('Show' toggle).",
        } satisfies VityScreenshot,
      },
    ],
  },

  learnings: [
    {
      title: "Remove before polishing",
      copy: "Cutting Step 3 Context Tools fixed drop-off better than restyling checkboxes.",
    },
    {
      title: "Prove value mid-flow",
      copy: "Streaming live facts earned trust faster than static promises.",
    },
    {
      title: "End with utility, not credits",
      copy: "A copyable prompt converted onboarding straight into first usage.",
    },
  ],

  outcome: {
    heading: "From feature-complete to effortless",
    closingLine:
      "Good product design is not always about adding more. Sometimes, it is about removing everything that gets in the user's way.",
    summary:
      "Leading with simplicity turned a 6-screen obstacle into a fast, trustworthy entry into shared AI memory.",
  },
} as const
