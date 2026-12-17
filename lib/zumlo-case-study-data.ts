export interface ZumloScreen {
  src: string
  width: number
  height: number
  alt: string
  title: string
  caption: string
}

export interface ZumloMoodState {
  id: "spectacular" | "happy" | "neutral" | "sad" | "angry"
  label: string
  bg: string
  text: string
  desc: string
  image: ZumloScreen
}

export interface ZumloFlowStep {
  id: string
  tabLabel: string
  tag: string
  title: string
  decision: string
  whyItWorks: string
  screen: ZumloScreen
}

export interface ZumloProcessComparison {
  id: "home" | "journal" | "activities"
  tabLabel: string
  eyebrow: string
  title: string
  problemSummary: string
  solutionSummary: string
  previousLabel: string
  previousNotes: string[]
  previousScreen: ZumloScreen
  explorationScreen?: ZumloScreen
  explorationLabel?: string
  finalLabel: string
  finalNotes: string[]
  finalScreen: ZumloScreen
}

export interface ZumloJournalScreen {
  id: "stack" | "mint" | "teal" | "plum" | "reader"
  tabLabel: string
  canvasHex: string
  inkHex: string
  tag: string
  title: string
  detail: string
  screen: ZumloScreen
}

export interface ZumloActivityScreen {
  id: "timeline" | "detail" | "habits" | "goal-create" | "goal-suggested"
  tabLabel: string
  tag: string
  title: string
  detail: string
  metaBadges: string[]
  screen: ZumloScreen
}

export const ZUMLO_CASE_STUDY = {
  meta: {
    eyebrow: "ZUMLO · PRODUCT DESIGN CASE STUDY · 2025",
    title: "For the moments when there's nobody to call",
    subtitle:
      "Zumlo is a mental wellbeing app for the days between appointments, and for people who have no appointment at all. It listens, offers one small thing to do, and connects people who understand.",
    narrativeTag:
      "Told from the founding team's side: why it had to exist, who it is for, and what makes it different.",
    role: "Product Designer",
    timeline: "2025 · 8 Weeks",
    product: "Zumlo",
    surfaces: "iOS Native (375 × 812 pt)",
    figmaUrl:
      "https://www.figma.com/design/GJ2YwM8zArbFeGY6Ga9p4k/Zumlo-2.0?node-id=1585-148986&t=Q2rbBLfVinoQR1Tf-1",
  },

  heroStats: [
    {
      value: "4 → 2",
      label: "Bottom nav tabs",
      detail: "Only Home and Circle are left",
    },
    {
      value: "3 → 0",
      label: "Floating buttons on Home",
      detail: "Nothing sits on top of the content",
    },
    {
      value: "1 tap",
      label: "To a 30-second reset",
      detail: "It now sits near the top of Home",
    },
    {
      value: "1–10 → 5",
      label: "Mood choices",
      detail: "Five faces replace a number scale",
    },
  ],

  heroShowcase: {
    main: {
      src: "/images/projects/zumlo.png",
      width: 2880,
      height: 1800,
      alt: "Zumlo iOS hardware showcase featuring Reflect Journaling Hub, Welcome Home Dashboard, and Habits Tracker at 2x Retina resolution",
      title: "Zumlo Mobile Experience",
      caption:
        "Journal, Home and Habits in the final design.",
    } satisfies ZumloScreen,
    trio: [
      {
        src: "/images/projects/zumlo/dashboard-home.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo Today dashboard with Talk/Reflect/Guidance shortcuts, Start Small 30s reset card, and mood trend chart",
        title: "Home",
        caption: "Talk, reflect, or take a 30-second reset.",
      },
      {
        src: "/images/projects/zumlo/journaling-hub.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo Reflect journaling hub displaying Expressive Zummie mascot and stacked journal cover deck",
        title: "Journal",
        caption: "A question to start from, so the page is never blank.",
      },
      {
        src: "/images/projects/zumlo/activity-habits-tracker.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo Habits tracker showing Morning walk, 5 Day Streak badge, 4 of 10 ring progress, and Mark as Completed CTA",
        title: "Habits",
        caption: "Small habits, and a ring that fills as you go.",
      },
    ] satisfies ZumloScreen[],
  },

  // S — SITUATION (THE PROBLEM FIRST)
  situation: {
    label: "05 · V1 audit",
    heading: "Our first version asked for too much",
    lead: "The idea was right, but V1 was hard to use on a bad day. It showed everything at once, to people with the least energy to sort through it.",
    problems: [
      {
        code: "P1",
        title: "Too much on Home",
        detail: "Dark banners, four tabs and floating buttons all asked for attention at once.",
      },
      {
        code: "P2",
        title: "Feelings as numbers",
        detail: "A number scale and an empty page ask someone to analyse a feeling they can hardly name.",
      },
      {
        code: "P3",
        title: "Too much effort to start",
        detail: "Pop-ups and long habit targets came before anything that could help right now.",
      },
      {
        code: "P4",
        title: "It felt impersonal",
        detail: "Stock photos and dark frames didn't feel warm or safe.",
      },
    ],
    onboardingScreens: [
      {
        src: "/images/projects/zumlo/onboarding-support.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo onboarding slide introducing Instant Support conversational help",
        title: "Instant support",
        caption: "The chat, as V1 showed it.",
      },
      {
        src: "/images/projects/zumlo/onboarding-focus.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo onboarding slide presenting Daily Structure routine cards inside an earlier dark-purple frame",
        title: "Daily structure",
        caption: "A long list of routines on a dark screen.",
      },
      {
        src: "/images/projects/zumlo/onboarding-ready.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo onboarding slide previewing Curated prompts and daily affirmation insights",
        title: "Personal insights",
        caption: "Prompts and cards stacked on Home.",
      },
    ] satisfies ZumloScreen[],
  },

  // PROCESS & PREVIOUS VS. FINAL ITERATIONS
  process: {
    heading: "What we took away, and what we kept",
    lead: "Home, journaling and activities, from the first version to the final one.",
    comparisons: [
      {
        id: "home",
        tabLabel: "Home",
        eyebrow: "First version to final",
        title: "From four busy tabs to two quiet ones",
        problemSummary:
          "Home had a heavy purple header, stacked banners, floating buttons and four tabs.",
        solutionSummary:
          "Home now offers three ways in: Talk, Reflect and Guidance. The 30-second reset sits right below.",
        previousLabel: "First version",
        previousNotes: [
          "Four tabs, plus a floating button in the middle",
          "Promo cards stacked under a dark header",
        ],
        previousScreen: {
          src: "/images/projects/zumlo/onboarding-connection.png",
          width: 1500,
          height: 3248,
          alt: "Human Connection slide preserving previous Zumlo 1.0 purple Home UI with 4 bottom tabs",
          title: "First Home",
          caption: "Seen here inside the old welcome tour.",
        },
        explorationLabel: "Explored",
        explorationScreen: {
          src: "/images/projects/zumlo/process-home-explore.png",
          width: 1500,
          height: 3248,
          alt: "Intermediate Home exploration showing Your Story activity duration 5h 50m and colorful mood bars",
          title: "Home, explored",
          caption: "A busier layout we tried, then simplified.",
        },
        finalLabel: "Final",
        finalNotes: [
          "Three equal choices, each with a time",
          "A 30-second reset and two tabs",
        ],
        finalScreen: {
          src: "/images/projects/zumlo/dashboard-home.png",
          width: 1500,
          height: 3248,
          alt: "Final Zumlo Home dashboard with 3 Zummie shortcuts, 30s reset card, and mood curve",
          title: "Final Home",
          caption: "The smallest step is the easiest to find.",
        },
      },
      {
        id: "journal",
        tabLabel: "Journal",
        eyebrow: "First version to final",
        title: "From explaining journaling to starting it",
        problemSummary:
          "The journal opened with stock notebook photos and slides about why journaling is good.",
        solutionSummary:
          "The journal now opens with a question. People can type, speak, or ask for help to begin.",
        previousLabel: "First version",
        previousNotes: [
          "Stock photos in dark phone frames",
          "Slides to read before you could write",
        ],
        previousScreen: {
          src: "/images/projects/zumlo/process-journal-v1-a.png",
          width: 375,
          height: 812,
          alt: "Previous Journal v1 onboarding screen reading Welcome This isn't about writing well with notebook stock photo",
          title: "First journal intro",
          caption: "A welcome slide with a stock photo.",
        },
        explorationLabel: "First version, slide 2",
        explorationScreen: {
          src: "/images/projects/zumlo/process-journal-v1-b.png",
          width: 375,
          height: 812,
          alt: "Previous Journal v1 second slide reading Why Journal with person writing photo",
          title: "Why journal?",
          caption: "It explained journaling instead of starting it.",
        },
        finalLabel: "Final",
        finalNotes: [
          "A gentle question to answer",
          "Three background colours, one tap to switch",
        ],
        finalScreen: {
          src: "/images/projects/zumlo/journal-prompt-light.png",
          width: 375,
          height: 812,
          alt: "Final guided journal screen with prompt chips, voice microphone, and keyboard",
          title: "Final journal",
          caption: "A question, writing help and a microphone.",
        },
      },
      {
        id: "activities",
        tabLabel: "Activities",
        eyebrow: "First version to final",
        title: "From a long checklist to five minutes",
        problemSummary:
          "Routines looked like a work to-do list, and activities arrived as a full-screen pop-up.",
        solutionSummary:
          "Short sessions sit on a simple timeline. Each one says how long it takes before you start.",
        previousLabel: "First version",
        previousNotes: [
          "Dark cards packed tightly together",
          "A pop-up that interrupted: “Not today” or “Let's go”",
        ],
        previousScreen: {
          src: "/images/projects/zumlo/onboarding-focus.png",
          width: 1500,
          height: 3248,
          alt: "Previous Daily Structure UI inside onboarding frame showing dark stacked Activities and Habits rows",
          title: "First routine list",
          caption: "It felt like a task manager.",
        },
        explorationLabel: "First version, pop-up",
        explorationScreen: {
          src: "/images/projects/zumlo/onboarding-adaptive.png",
          width: 1500,
          height: 3248,
          alt: "Previous Activities popup screen on purple background with Not today and Let's go buttons",
          title: "First activities pop-up",
          caption: "A yes or no before you could look around.",
        },
        finalLabel: "Final",
        finalNotes: [
          "Five-minute sessions on a timeline",
          "A progress ring that doesn't punish a missed day",
        ],
        finalScreen: {
          src: "/images/projects/zumlo/activity-detail.png",
          width: 750,
          height: 1624,
          alt: "Final Mindful Breathing Break activity detail screen with 5 min duration and helpful resources",
          title: "Final activity",
          caption: "Time, length and helpful resources in one view.",
        },
      },
    ] satisfies ZumloProcessComparison[],
  },

  // A — ACTION (MOOD, JOURNALING, ACTIVITIES, CORE FLOWS, SOMATIC & DESIGN SYSTEM)
  action: {
    label: "06 · Design",
    moodHeading: "Say how you feel in one tap",
    moodLead:
      "Five faces, each with its own colour. Try them below.",
    moods: [
      {
        id: "spectacular",
        label: "Spectacular",
        bg: "#FA9A46",
        text: "#1E1E1E",
        desc: "Warm and bright, for a really good day.",
        image: {
          src: "/images/projects/zumlo/mood-spectacular.png",
          width: 375,
          height: 812,
          alt: "Zumlo Spectacular mood screen on warm orange background",
          title: "Mood State · Spectacular",
          caption: "Warm orange for a great day.",
        },
      },
      {
        id: "happy",
        label: "Happy",
        bg: "#C8DEC9",
        text: "#063F50",
        desc: "Soft and light, for a day that's going well.",
        image: {
          src: "/images/projects/zumlo/mood-happy.png",
          width: 375,
          height: 812,
          alt: "Zumlo Happy mood screen on soft mint green background",
          title: "Mood State · Happy",
          caption: "Soft mint for a good day.",
        },
      },
      {
        id: "neutral",
        label: "Neutral",
        bg: "#67566E",
        text: "#FFFFFF",
        desc: "Some days are just okay. The app doesn't push you to feel more.",
        image: {
          src: "/images/projects/zumlo/mood-neutral.png",
          width: 375,
          height: 812,
          alt: "Zumlo Neutral mood screen on muted purple background",
          title: "Mood State · Neutral",
          caption: "Muted plum for an ordinary day.",
        },
      },
      {
        id: "sad",
        label: "Sad",
        bg: "#4EA08B",
        text: "#FFFFFF",
        desc: "A calm green that doesn't make sadness look like an error.",
        image: {
          src: "/images/projects/zumlo/mood-sad.png",
          width: 375,
          height: 812,
          alt: "Zumlo Sad mood screen on calm sage-teal background",
          title: "Mood State · Sad",
          caption: "Calm green for a low day.",
        },
      },
      {
        id: "angry",
        label: "Angry",
        bg: "#043949",
        text: "#FFFFFF",
        desc: "Dark and steady. No alarming red.",
        image: {
          src: "/images/projects/zumlo/mood-angry.png",
          width: 375,
          height: 812,
          alt: "Zumlo Angry mood screen on deep ocean teal background",
          title: "Mood State · Angry",
          caption: "Deep teal for an angry day.",
        },
      },
    ] satisfies ZumloMoodState[],

    journalHeading: "Never start from a blank page",
    journalLead:
      "The journal asks a small question first. People can write, talk, or change the mood of the page.",
    journalScreens: [
      {
        id: "mint",
        tabLabel: "Question",
        canvasHex: "#D0E5D5",
        inkHex: "#063F50",
        tag: "Write or speak",
        title: "A question to begin with",
        detail:
          "“What quietly took care of you today?” If that doesn't fit, people can swap it, ask for help to write, or record their voice.",
        screen: {
          src: "/images/projects/zumlo/journal-prompt-light.png",
          width: 375,
          height: 812,
          alt: "Zumlo guided journal light mint workspace with prompt pills and voice mic",
          title: "Journal, mint",
          caption: "A question, writing help and voice.",
        },
      },
      {
        id: "teal",
        tabLabel: "Dark",
        canvasHex: "#063F50",
        inkHex: "#FFFFFF",
        tag: "For writing at night",
        title: "A darker page for late hours",
        detail:
          "One tap on the coloured dot turns the page deep teal, so it isn't bright at 3 a.m.",
        screen: {
          src: "/images/projects/zumlo/journal-prompt-teal.png",
          width: 375,
          height: 812,
          alt: "Zumlo guided journal in deep ocean teal low-glare theme",
          title: "Journal, dark teal",
          caption: "A darker page for night.",
        },
      },
      {
        id: "plum",
        tabLabel: "Plum",
        canvasHex: "#715A7D",
        inkHex: "#FFFFFF",
        tag: "For the evening",
        title: "A softer page for winding down",
        detail:
          "A third colour, plum, sits between light and dark. People choose what suits them.",
        screen: {
          src: "/images/projects/zumlo/journal-prompt-plum.png",
          width: 375,
          height: 812,
          alt: "Zumlo guided journal in muted plum theme reading I am good",
          title: "Journal, plum",
          caption: "A softer page for the evening.",
        },
      },
      {
        id: "reader",
        tabLabel: "Saved entry",
        canvasHex: "#D0E5D5",
        inkHex: "#063F50",
        tag: "Read it back",
        title: "Something to come back to",
        detail:
          "The keyboard goes away and the entry becomes easy to read. The microphone stays, in case there is more to say.",
        screen: {
          src: "/images/projects/zumlo/journal-entry-reader.png",
          width: 375,
          height: 812,
          alt: "Zumlo saved journal reader view with Active badge, 430 words pill, and bottom mic button",
          title: "Saved entry",
          caption: "Easy to read, easy to add to.",
        },
      },
      {
        id: "stack",
        tabLabel: "Starting cards",
        canvasHex: "#D0E5D5",
        inkHex: "#063F50",
        tag: "The way in",
        title: "“Get it out of your head”",
        detail:
          "Illustrated cards replace a plain list, so opening the journal feels less like filling in a form.",
        screen: {
          src: "/images/projects/zumlo/journaling-hub.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Reflect journaling launcher card stack",
          title: "Journal start",
          caption: "Pick a card and begin.",
        },
      },
    ] satisfies ZumloJournalScreen[],

    activityHeading: "Five minutes is enough",
    activityLead:
      "Practices, habits and goals are cut into small pieces that fit a tired day.",
    activityScreens: [
      {
        id: "timeline",
        tabLabel: "Today",
        tag: "Daily practices",
        title: "The day, in small pieces",
        detail:
          "Breathing, cycling or painting, five minutes each. The list shows what is done and what is still open.",
        metaBadges: ["Daily", "5 minutes"],
        screen: {
          src: "/images/projects/zumlo/practices-timeline.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo chronological 5-minute daily timeline showing Painting and Cycling sessions",
          title: "Daily practices",
          caption: "Five minutes each.",
        },
      },
      {
        id: "detail",
        tabLabel: "Activity",
        tag: "One practice",
        title: "Know what you're agreeing to",
        detail:
          "The time, the length and the number of sessions come first. Videos and reading are there for anyone who wants more.",
        metaBadges: ["10:00 am", "5 minutes", "12 sessions"],
        screen: {
          src: "/images/projects/zumlo/activity-detail.png",
          width: 750,
          height: 1624,
          alt: "Zumlo Activity Detail screen for Mindful Breathing Break showing 5 mins duration and resources",
          title: "Breathing break",
          caption: "Length, schedule and resources.",
        },
      },
      {
        id: "habits",
        tabLabel: "Habits",
        tag: "Habits",
        title: "A ring that fills as you go",
        detail:
          "A morning walk is 4 of 10 done. One button marks today, and the week stays in view.",
        metaBadges: ["4 of 10", "Daily", "5 minutes"],
        screen: {
          src: "/images/projects/zumlo/activity-habits-tracker.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Practice and Habits screen showing Morning walk 4 of 10 progress ring and day selector",
          title: "Habits",
          caption: "Progress across the week.",
        },
      },
      {
        id: "goal-create",
        tabLabel: "Pick a goal",
        tag: "Goals",
        title: "Choosing a goal without a form",
        detail:
          "Goals come as illustrated cards, grouped into areas like Mental and Physical.",
        metaBadges: ["Mental", "Physical"],
        screen: {
          src: "/images/projects/zumlo/activity-goal-select.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Select Goals screen with Mental stacked card deck and Create button",
          title: "Pick a goal",
          caption: "Goals as cards, not checkboxes.",
        },
      },
      {
        id: "goal-suggested",
        tabLabel: "Suggested goals",
        tag: "Suggestions",
        title: "A big goal, broken into steps",
        detail:
          "“Practice mindful breathing” becomes a few five-minute sessions that go onto the timeline.",
        metaBadges: ["2 months", "Physical health"],
        screen: {
          src: "/images/projects/zumlo/activity-goal-suggested.png",
          width: 1500,
          height: 3164,
          alt: "Zumlo Select goals to add or explore screen breaking Practice mindful breathing into 5-min timeline steps",
          title: "Suggested goals",
          caption: "A goal split into five-minute steps.",
        },
      },
    ] satisfies ZumloActivityScreen[],

    flowsHeading: "Someone to turn to",
    flowsLead:
      "Talk to Zummie, join people going through the same thing, or find something quiet to do.",
    flowSteps: [
      {
        id: "zummie",
        tabLabel: "Guidance",
        tag: "Zummie",
        title: "Help for now, or for later",
        decision:
          "Three cards: Support right now, Explore ideas, and Support over time.",
        whyItWorks:
          "People choose how much help they want. Zummie is a character, not a therapist.",
        screen: {
          src: "/images/projects/zumlo/guidance-hub.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Guidance screen showing Support Right Now, Explore Ideas, and Support Over time cards",
          title: "Guidance",
          caption: "Help for now, or over time.",
        },
      },
      {
        id: "dialogue",
        tabLabel: "Talk",
        tag: "Chat",
        title: "Say it without being judged",
        decision:
          "A simple chat in plain words, with a few openers to choose from.",
        whyItWorks:
          "At 3 a.m. it can be easier to tap an opener than to find the first sentence.",
        screen: {
          src: "/images/projects/zumlo/zummie-chat.png",
          width: 390,
          height: 877,
          alt: "Zummie AI conversational screen",
          title: "Talk to Zummie",
          caption: "A chat in plain words.",
        },
      },
      {
        id: "sound",
        tabLabel: "Draw",
        tag: "Something for your hands",
        title: "When words don't come",
        decision:
          "A blank canvas with a small idea, like “draw a car”.",
        whyItWorks:
          "Not everyone wants to talk. Drawing asks for nothing but a finger.",
        screen: {
          src: "/images/projects/zumlo/tactile-canvas.png",
          width: 375,
          height: 812,
          alt: "Zumlo tactile drawing screen prompting users to draw a car with color swatches",
          title: "Drawing",
          caption: "A small idea to draw.",
        },
      },
      {
        id: "community",
        tabLabel: "Circles",
        tag: "Community",
        title: "People who get it",
        decision:
          "Groups are built around what people are going through, not around who is popular.",
        whyItWorks:
          "It answers the thought “I'm the only one”.",
        screen: {
          src: "/images/projects/zumlo/community-orbit.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo community gateway showing concentric user avatars around Zumlo core with Safe, Private, Yours labels",
          title: "Circles",
          caption: "The way into the community.",
        },
      },
      {
        id: "groups",
        tabLabel: "Groups",
        tag: "Find a group",
        title: "Join by topic",
        decision:
          "My groups come first, then topics such as sleep, mindfulness and study. Each shows Join or Request.",
        whyItWorks:
          "People pick a topic on purpose instead of scrolling a feed.",
        screen: {
          src: "/images/projects/zumlo/community-groups.png",
          width: 375,
          height: 805,
          alt: "Zumlo My Group and Groups You May Like screen",
          title: "Groups",
          caption: "Join, or ask to join.",
        },
      },
      {
        id: "library",
        tabLabel: "Books and videos",
        tag: "Library",
        title: "Something to read or watch",
        decision:
          "Two shelves, search, and a place for saved items.",
        whyItWorks:
          "For the days when reading feels easier than talking.",
        screen: {
          src: "/images/projects/zumlo/explore-books-library.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Books and Videos curated resource library screen with Saved toggle",
          title: "Books and videos",
          caption: "Two shelves and a saved list.",
        },
      },
    ] satisfies ZumloFlowStep[],
  },

  designSystem: {
    heading: "The look of calm",
    lead: "Soft colours, round corners, big buttons, and no alarming red.",
    brandPalette: [
      {
        name: "Calm Mint Wash",
        hex: "#D0E5D5",
        ink: "#063F50",
        role: "Main background",
      },
      {
        name: "Warm Daylight Sand",
        hex: "#EDE6D6",
        ink: "#063F50",
        role: "Glow at the top of the screen",
      },
      {
        name: "Deep Ocean Teal",
        hex: "#063F50",
        ink: "#FFFFFF",
        role: "Text, icons and the dark journal",
      },
      {
        name: "Muted Plum",
        hex: "#715A7D",
        ink: "#FFFFFF",
        role: "Buttons, tab bar and plum journal",
      },
      {
        name: "Warm Apricot",
        hex: "#FF9B45",
        ink: "#1E1E1E",
        role: "Zummie and highlights",
      },
      {
        name: "Seafoam Calm",
        hex: "#4EA08B",
        ink: "#FFFFFF",
        role: "Done states and confirm buttons",
      },
    ],
    typeScale: [
      {
        level: "Display Greeting",
        spec: "28–32px · Medium 600 · Tight -0.02em",
        sample: "Welcome back, Harsh!",
      },
      {
        level: "Section Header",
        spec: "18–20px · Semibold 600 · Calm Tracking",
        sample: "Start Small 30s reset",
      },
      {
        level: "Reflective Prompt",
        spec: "18–22px · Regular/Italic · 1.35 Line Height",
        sample: "What quietly took care of you today?",
      },
      {
        level: "Micro Metadata",
        spec: "11–12px · Medium · Icons + Time Caps",
        sample: "06:05 AM · Daily · 5 mins",
      },
    ],
    layoutRules: [
      {
        token: "Background",
        value: "Sand to mint (#EDE6D6 → #D0E5D5)",
        note: "Easier on the eyes than plain white",
      },
      {
        token: "Corners",
        value: "Cards 20px · Pills 9999px",
        note: "No sharp corners",
      },
      {
        token: "Touch",
        value: "Buttons 44×44pt or larger · 16px gaps",
        note: "Easy to hit with a tired thumb",
      },
      {
        token: "Alerts",
        value: "No red errors, orange for alerts",
        note: "A missed task never looks like a failure",
      },
    ],
  },

  // R — RESULT
  result: {
    label: "07 · Results",
    heading: "Less to look at, and a reset one tap away",
    lead: "These are differences you can count between V1 and the final design. Usage data was outside this project, so no outcome is claimed. The signals below are what would show whether it helps.",
    verifiedShifts: [
      {
        dimension: "Home",
        before: "Four tabs and stacked promo cards",
        after: "Two tabs and a 30-second reset",
        effect: "Fewer choices on a bad day",
      },
      {
        dimension: "Mood",
        before: "A number scale",
        after: "Five faces with colours",
        effect: "Nothing to work out",
      },
      {
        dimension: "Journaling",
        before: "Stock-photo intro slides",
        after: "A question, voice, and three page colours",
        effect: "There is always a place to start",
      },
      {
        dimension: "Activities",
        before: "Long checklists and a pop-up",
        after: "Five-minute sessions and a habit ring",
        effect: "A missed day isn't shown as a failure",
      },
      {
        dimension: "Offline",
        before: "A plain error message",
        after: "A friendly drawing and a Retry button",
        effect: "One clear thing to do",
      },
    ],
    metricsTracked: [
      "How many people finish the mood check-in",
      "How fast they reach the 30-second reset",
      "How many use a prompt or their voice to journal",
      "How many come back after missing a day",
    ],
    systemHighlights: [
      {
        src: "/images/projects/zumlo/somatic-breathwork.png",
        width: 375,
        height: 812,
        alt: "Zumlo paced Breath In breathing sphere visual",
        title: "Breathing",
        caption: "A shape to breathe along with.",
      },
      {
        src: "/images/projects/zumlo/community-circle.png",
        width: 375,
        height: 1043,
        alt: "Inside Relationships community circle with 124 active members and judgment-free header",
        title: "Inside a circle",
        caption: "House rules come first: respectful and judgment-free.",
      },
      {
        src: "/images/projects/zumlo/wellbeing-index.png",
        width: 375,
        height: 812,
        alt: "Zumlo Wellbeing radial ring progress chart showing 60% progress",
        title: "Progress",
        caption: "Wellbeing, goals, activities and vitals.",
      },
      {
        src: "/images/projects/zumlo/humane-offline.png",
        width: 845,
        height: 1712,
        alt: "Zumlo offline screen showing friendly dinosaur illustration and Retry button",
        title: "Offline",
        caption: "A little humour when the connection drops.",
      },
    ] satisfies ZumloScreen[],
  },

  learnings: [
    {
      title: "Take away first",
      copy: "Going from four tabs to two mattered more than adding a new feature.",
    },
    {
      title: "Design for the worst day",
      copy: "If it works when someone has no energy, it works on every other day too.",
    },
    {
      title: "Let people set the mood",
      copy: "The same page can feel wrong at noon and right at midnight. So people get three colours to choose from.",
    },
  ],

  outcome: {
    heading: "A calm refuge instead of another chore",
    closingLine:
      "Nobody should have to wait for an appointment to feel heard.",
    summary:
      "Next priority: make the way to human and emergency help visible from Talk and from the mood check-in, then test both with people who have lived through these moments.",
  },
} as const
