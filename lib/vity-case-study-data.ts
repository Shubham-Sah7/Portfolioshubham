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
    eyebrow: "MAXIMEM VITY · PRODUCT DESIGN CASE STUDY · 2026",
    title: "Simplifying the way AI remembers you",
    subtitle:
      "Vity gives ChatGPT, Claude and Gemini one shared memory of you. This redesign gets new users to the moment it works, with fewer decisions and fewer permissions on the way.",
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
      detail: "The step asking for more tools is gone",
    },
    {
      value: "9 → 0",
      label: "Sidebar links in setup",
      detail: "Nothing to click away to",
    },
    {
      value: "2 → 1",
      label: "Data requests during setup",
      detail: "Gmail, Calendar and X wait until later",
    },
    {
      value: "0 → 3",
      label: "Moments you see it work",
      detail: "A preview, live facts and a first try",
    },
  ],

  heroImage: {
    src: "/images/projects/vity/redesign/redesign-07-dashboard.png",
    width: 2880,
    height: 1800,
    alt: "Redesigned Maximem Vity dashboard with personalized prompts, connected apps summary, memory count, and dedicated AI apps",
    title: "Redesigned Vity Workspace",
    caption: "The redesigned home, shown with sample data.",
  } satisfies VityScreenshot,

  // S — SITUATION (THE PROBLEM FIRST)
  situation: {
    label: "05 · V1 audit",
    heading: "Where the original setup got in the way",
    lead: "This is the version we started from. Four things stood between a new person and the moment Vity works for them.",
    problems: [
      {
        code: "P1",
        title: "Too much on the first screen",
        detail: "Feature cards, a checklist, the login and an FAQ all shared one page.",
      },
      {
        code: "P2",
        title: "Nine links to empty pages",
        detail: "The full app menu and an error banner showed up in the middle of setup.",
      },
      {
        code: "P3",
        title: "Two data requests up front",
        detail: "It asked for AI chats, then Gmail, Calendar and X, before showing that memory works.",
      },
      {
        code: "P4",
        title: "An ending with nothing to do",
        detail: "Setup ended on 400 credits and a referral box, with no nudge to try Vity.",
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

  // A — ACTION (EXPLORATIONS, REJECTED FLOWS & BEFORE/AFTER FIXES)
  action: {
    label: "06 · Design decisions",
    explorationsHeading: "Five onboarding directions, and why two survived",
    explorationsLead: "Each direction changed the structure of setup, not just its look. The final flow combines the strongest parts of Options 2 and 4.",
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
        detail: "Clean and short, but it ended on credits and left developers out.",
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
        detail: "Facts appear while Vity is still learning, so waiting feels useful. This became stage 2.",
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
        detail: "A checklist on Home brought back the empty pages from V1.",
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
        detail: "It ends with “Now see it work” in a real chat. This became stage 3.",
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
        detail: "Fast, but it only works inside ChatGPT, not in Claude, Gemini or developer tools.",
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

    comparisonsHeading: "Screen-by-screen changes",
    comparisonsLead: "Each change answers a problem found in the V1 audit.",
    comparisons: [
      {
        number: "01",
        title: "Login: four blocks become one button",
        before: {
          src: "/images/projects/vity/original/01-welcome.jpg",
          width: 1024,
          height: 639,
          alt: "Original Vity login page with preview cards, white box, checklist, and FAQ",
          title: "Before: login",
          caption: "Cards, a checklist, the login and an FAQ.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-01-login.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Vity login page with dark surface, supported AI logos, and single Google CTA",
          title: "After: login",
          caption: "One promise, five AI apps, one button.",
        },
        friction: "FAQs and cards crowded sign-in.",
        conversionWin: "One clear action, with nothing competing for attention.",
      },
      {
        number: "02",
        title: "First question: nine links become none",
        before: {
          src: "/images/projects/vity/original/03-onboarding-path.jpg",
          width: 1024,
          height: 613,
          alt: "Original path selection embedded inside 9-link dashboard sidebar with warning banner",
          title: "Before: first question",
          caption: "Nine links and an error banner around it.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-02-where-ai.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned distraction-free intent selection asking Where do you use AI",
          title: "After: first question",
          caption: "One plain question: where do you use AI?",
        },
        friction: "Sidebar tabs + warning banner broke focus.",
        conversionWin: "One plain question, with no links leading out of setup.",
      },
      {
        number: "03",
        title: "AI import: a warning becomes clear consent",
        before: {
          src: "/images/projects/vity/original/04-connect-apps.jpg",
          width: 1024,
          height: 625,
          alt: "Original AI app connection step warning users to keep tabs open",
          title: "Before: choosing AI apps",
          caption: "A warning about open tabs comes first.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-04-connect-llms.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Learn from your past chats screen with smart defaults and transparent explainer",
          title: "After: choosing AI apps",
          caption: "Pick each app yourself, or skip.",
        },
        friction: "Tab warnings appeared before any explanation of what is read.",
        conversionWin: "Plain-English consent, per-app choice, and a button that names the apps.",
      },
      {
        number: "04",
        title: "Gmail and Calendar: moved out of setup",
        before: {
          src: "/images/projects/vity/original/05-context-tools.jpg",
          width: 1024,
          height: 830,
          alt: "Original Step 3 screen requesting Chrome, X, Gmail, and Calendar during onboarding",
          title: "Before: more data requests",
          caption: "Gmail and Calendar, before Vity had worked once.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-data-connectors.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Data and Connectors dashboard view post-onboarding",
          title: "After: moved out of setup",
          caption: "People connect more when they want to.",
        },
        friction: "Inbox and Calendar were requested before Vity had shown any value.",
        conversionWin: "Removing Step 3 takes setup from four steps to three.",
      },
      {
        number: "05",
        title: "Finish: credits become a first try",
        before: {
          src: "/images/projects/vity/original/06-completion.jpg",
          width: 1024,
          height: 865,
          alt: "Original finish screen focused on 400 credits and referral box",
          title: "Before: the ending",
          caption: "400 credits and a referral box.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-06-everywhere.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Use Maximem Vity everywhere launchpad with copyable starter prompt and ChatGPT launch",
          title: "After: the ending",
          caption: "A question to copy and a link to ChatGPT.",
        },
        friction: "Setup ended on a credit total with nothing to try.",
        conversionWin: "A starter prompt leads straight into a first recall.",
      },
      {
        number: "06",
        title: "Dashboard: 14 loose links become groups",
        before: {
          src: "/images/projects/vity/original/07-dashboard.jpg",
          width: 1024,
          height: 585,
          alt: "Original Maximem Vity homepage dashboard with 14 ungrouped sidebar items, white canvas, heavy black KPI boxes, and blurry monochrome app tiles",
          title: "Before: dashboard",
          caption: "Fourteen links in one long list.",
        },
        after: {
          src: "/images/projects/vity/redesign/redesign-07-dashboard.png",
          width: 2880,
          height: 1800,
          alt: "Redesigned Maximem Vity homepage dashboard with categorized sidebar, 42 memories KPI, categorized Suggested Apps, and Explore Graph CTA",
          title: "After: dashboard",
          caption: "Grouped links, search and suggested apps.",
        },
        friction: "14 links mixed main pages with apps, in no clear order.",
        conversionWin: "Grouped navigation and a clear hierarchy make pages easier to find.",
      },
    ] satisfies VityComparisonItem[],
  },

  // R — RESULT (CONVERSION IMPACT & SHIPPED SYSTEM)
  result: {
    label: "07 · Results",
    heading: "Fewer decisions, earlier proof",
    lead: "These are counted differences between the two interfaces: what a new user no longer has to read, decide or hand over before Vity works for them.",
    verifiedReductions: [
      {
        dimension: "Setup",
        before: "4 steps after sign-in",
        after: "3 stages: connect, profile, use it",
        effect: "One less step before first recall",
      },
      {
        dimension: "Menu",
        before: "9 links and a warning banner",
        after: "No links during setup",
        effect: "No links leading out of setup",
      },
      {
        dimension: "Login",
        before: "Preview cards, checklist and FAQ",
        after: "One headline, one Google button",
        effect: "One thing to do",
      },
      {
        dimension: "Data requests",
        before: "2: AI chats, then Gmail, Calendar and X",
        after: "1: AI chats",
        effect: "Sensitive access waits until later",
      },
      {
        dimension: "Ending",
        before: "400 credits and a referral box",
        after: "A starter prompt and a place to try it",
        effect: "Ends on a first use",
      },
      {
        dimension: "Dashboard",
        before: "14 links, pages and apps mixed",
        after: "8 grouped items, search and an apps page",
        effect: "Related pages sit together",
      },
    ],
    conversionNarrative:
      "No usage results are claimed here. These are the four measures that would show whether the redesign worked, starting with the share of sign-ups who reach a first recall.",
    metricsTracked: [
      "Sign-ups who finish stage 3",
      "Time to first recall",
      "Where people drop off",
      "People who use it again within 7 days",
    ],
  },

  learnings: [
    {
      title: "Remove before polishing",
      copy: "Restyling the Context Tools step would have kept the wrong question. Cutting it removed the question.",
    },
    {
      title: "Show it working early",
      copy: "Showing real facts as they are learned says more than any privacy paragraph.",
    },
    {
      title: "End on something useful",
      copy: "The last screen of setup should be the first use of the product.",
    },
  ],

  outcome: {
    heading: "From complete to effortless",
    closingLine:
      "Good product design is not always about adding more. Sometimes, it is about removing everything that gets in the user's way.",
    summary:
      "Next step: interview people who use several AI tools daily, check the proto-personas against what they say, and measure time to first recall.",
  },
} as const
