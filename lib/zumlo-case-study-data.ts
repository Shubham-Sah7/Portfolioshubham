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
    eyebrow: "ZUMLO · STAR CASE STUDY · 2025",
    title: "Taking care of yourself shouldn't feel like homework",
    subtitle:
      "Designing a calm mobile wellbeing companion around 30-second resets, adaptive journaling, zero-guilt activities, and emotional color safety.",
    narrativeTag:
      "Problem first: lowering the activation threshold when users feel overwhelmed.",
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
      detail: "Cut v1 4-tab bar down to calm Home | Circle (-50%)",
    },
    {
      value: "3 → 0",
      label: "Home floating badges",
      detail: "Removed overlapping dock + quill & brain overlays (-100%)",
    },
    {
      value: "1 tap (30s)",
      label: "First somatic relief",
      detail: "Moved Start Small 30s reset straight to top-fold Home",
    },
    {
      value: "1–10 → 5",
      label: "Mood check-in effort",
      detail: "Swapped clinical scoring for 5 visual expression states",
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
        "Core touchpoints: distraction-free Reflect entry, Today Dashboard with 30s reset CTA, and Habits streak view.",
    } satisfies ZumloScreen,
    trio: [
      {
        src: "/images/projects/zumlo/dashboard-home.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo Today dashboard with Talk/Reflect/Guidance shortcuts, Start Small 30s reset card, and mood trend chart",
        title: "Today Dashboard",
        caption: "Mood trends, immediate 30s reset CTA, and daily pathways.",
      },
      {
        src: "/images/projects/zumlo/journaling-hub.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo Reflect journaling hub displaying Expressive Zummie mascot and stacked journal cover deck",
        title: "Reflect & Journaling Hub",
        caption: "Layered prompt card deck designed to lower blank-page anxiety.",
      },
      {
        src: "/images/projects/zumlo/activity-habits-tracker.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo Habits tracker showing Morning walk, 5 Day Streak badge, 4 of 10 ring progress, and Mark as Completed CTA",
        title: "Habits & Daily Cadence",
        caption: "Calendar strip, gentle progress rings, and zero-guilt streak cues.",
      },
    ] satisfies ZumloScreen[],
  },

  // S — SITUATION (THE PROBLEM FIRST)
  situation: {
    label: "S · SITUATION (THE PROBLEM)",
    heading: "Wellness apps ask for the most effort when energy is lowest",
    lead: "During stress or burnout, opening an app with heavy 4-tab dashboards, clinical 1–10 mood surveys, stock-photo journal intros, or rigid daily streaks creates avoidance instead of relief.",
    problems: [
      {
        code: "P1",
        title: "Dense v1 navigation & stacked noise",
        detail: "Early Zumlo layouts crowded Home with dark banners, 4 bottom tabs, floating icons, and competing calls to action.",
      },
      {
        code: "P2",
        title: "Clinical 1-to-10 mood & blank-page friction",
        detail: "Numeric scales and cold empty text boxes add analytical fatigue right when someone needs gentle emotional naming.",
      },
      {
        code: "P3",
        title: "High threshold to start activities",
        detail: "Generic onboarding popups and long habit targets delay relief; stressed users need immediate 30s–5m wins.",
      },
      {
        code: "P4",
        title: "Generic v1 visual tone",
        detail: "Stock notebook photography and detached dark frames felt impersonal instead of warm, safe, and human.",
      },
    ],
    onboardingScreens: [
      {
        src: "/images/projects/zumlo/onboarding-support.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo onboarding slide introducing Instant Support conversational help",
        title: "01 · Instant Support Tour",
        caption: "Frames Zummie around real-time conversational listening.",
      },
      {
        src: "/images/projects/zumlo/onboarding-focus.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo onboarding slide presenting Daily Structure routine cards inside an earlier dark-purple frame",
        title: "02 · Daily Structure",
        caption: "Shows routines anchored around realistic flexible pockets.",
      },
      {
        src: "/images/projects/zumlo/onboarding-ready.png",
        width: 1500,
        height: 3248,
        alt: "Zumlo onboarding slide previewing Curated prompts and daily affirmation insights",
        title: "03 · Personal Insights",
        caption: "Previews tailored journal prompts before dashboard entry.",
      },
    ] satisfies ZumloScreen[],
  },

  // T — TASK
  task: {
    label: "T · TASK (DESIGN GOAL)",
    heading: "Simplify navigation, soften the canvas, and cut start-time to seconds",
    lead: "Evolve early Zumlo concepts into a unified mobile system supporting 30s resets, adaptive guided journaling, 5-minute daily activities, and cohesive calm tokens.",
    pillars: [
      {
        code: "01",
        title: "2-Tab Architecture",
        copy: "Collapsed 4 cramped bottom tabs down to calm Home + Circle navigation.",
      },
      {
        code: "02",
        title: "Visceral Mood + Writing",
        copy: "5 illustrated moods and adaptive 3-color journaling canvases.",
      },
      {
        code: "03",
        title: "Micro Activity System",
        copy: "Scannable 5-min timelines, activity detail cards, and ring goals.",
      },
      {
        code: "04",
        title: "Soft Design System",
        copy: "Washable mint, deep ocean teal, muted plum, and warm apricot accents.",
      },
    ],
  },

  // PROCESS & PREVIOUS VS. FINAL ITERATIONS
  process: {
    heading: "01 / Design Process: Previous v1 Screens to Final Product",
    lead: "Comparing early Zumlo 1.0 iterations against final shipped flows reveals how clutter was progressively subtracted across Home, Journaling, and Activities.",
    processTimeline: [
      {
        step: "01",
        phase: "Audit v1 Friction",
        detail: "Mapped drop-offs from 4-tab overload, dark headers, and stock journal banners.",
      },
      {
        step: "02",
        phase: "Mood & Mascot Shift",
        detail: "Replaced clinical tones with Zummie expressions and atmospheric mint washes.",
      },
      {
        step: "03",
        phase: "Micro-Flow Consolidation",
        detail: "Compressed Home nav to 2 pills and capped entry rituals to 30s–5m.",
      },
      {
        step: "04",
        phase: "Tokenized UI System",
        detail: "Standardized palette roles, gentle typography, and adaptive theme surfaces.",
      },
    ],
    comparisons: [
      {
        id: "home",
        tabLabel: "01. Home Evolution",
        eyebrow: "PREVIOUS v1 → EXPLORATION v1.5 → FINAL DASHBOARD",
        title: "From crowded 4-tab dark chrome to a calm 2-pill sanctuary",
        problemSummary:
          "The earlier Zumlo 1.0 Home (visible inside onboarding previews) stacked a heavy purple top bar, competing Curated/Journal/Boost banners, overlapping floating icons, and 4 dense bottom tabs.",
        solutionSummary:
          "Stripped Home down to three Zummie pathways (Talk, Reflect, Guidance), elevated the 30s Reset card with a breathing figure, and reduced the dock to Home | Circle.",
        previousLabel: "Previous UI (v1 inside preview)",
        previousNotes: [
          "4 bottom tabs (Wellbeing, Summary, Community, Profile) + center FAB",
          "Heavy purple header and stacked dense promo cards",
        ],
        previousScreen: {
          src: "/images/projects/zumlo/onboarding-connection.png",
          width: 1500,
          height: 3248,
          alt: "Human Connection slide preserving previous Zumlo 1.0 purple Home UI with 4 bottom tabs",
          title: "Previous Home UI (Preserved in Tour)",
          caption: "Earlier dark-purple Home layout with 4 bottom tabs and floating action buttons.",
        },
        explorationLabel: "Mid Exploration (v1.5)",
        explorationScreen: {
          src: "/images/projects/zumlo/process-home-explore.png",
          width: 1500,
          height: 3248,
          alt: "Intermediate Home exploration showing Your Story activity duration 5h 50m and colorful mood bars",
          title: "Exploration v1.5 · Story & Activity Bars",
          caption: "Tested centered mascot carousel + 7-day character bars before settling on the 3-up shortcut row.",
        },
        finalLabel: "Final Shipped Home (v2)",
        finalNotes: [
          "Equal 3-up shortcuts (Talk 12m, Reflect 15m, Guidance 12m)",
          "Spacious 'Start Small 30s reset' hero + clean 2-tab dock",
        ],
        finalScreen: {
          src: "/images/projects/zumlo/dashboard-home.png",
          width: 1500,
          height: 3248,
          alt: "Final Zumlo Home dashboard with 3 Zummie shortcuts, 30s reset card, and mood curve",
          title: "Final Home v2 · Today Dashboard",
          caption: "Balanced hierarchy prioritizing 30s relief and low-friction daily paths.",
        },
      },
      {
        id: "journal",
        tabLabel: "02. Journal Evolution",
        eyebrow: "STOCK INTRO v1 → GUIDED PROMPT SYSTEM v2",
        title: "Replacing detached stock photos with adaptive prompt canvases",
        problemSummary:
          "Early journal onboarding relied on dark framed phones displaying generic stock notebook photos ('Welcome', 'Why Journal?'), creating emotional distance before writing.",
        solutionSummary:
          "Introduced an expressive Zummie card stack ('Get it out of your head') leading into a distraction-free canvas with prompt shuffle, AI write help, voice wave input, and 3 calm mood themes.",
        previousLabel: "Previous Journal Intro (v1)",
        previousNotes: [
          "Generic stock notebook photography inside dark bezels",
          "Passive 'Why Journal?' explainer slides before any tool appears",
        ],
        previousScreen: {
          src: "/images/projects/zumlo/process-journal-v1-a.png",
          width: 375,
          height: 812,
          alt: "Previous Journal v1 onboarding screen reading Welcome This isn't about writing well with notebook stock photo",
          title: "Previous Journal Intro · Welcome (v1)",
          caption: "Early journal onboarding used generic flat device mockups and stock notebook photography.",
        },
        explorationLabel: "Previous Slide 02 (v1)",
        explorationScreen: {
          src: "/images/projects/zumlo/process-journal-v1-b.png",
          width: 375,
          height: 812,
          alt: "Previous Journal v1 second slide reading Why Journal with person writing photo",
          title: "Previous Journal Intro · Why Journal (v1)",
          caption: "Explained benefits passively instead of inviting expression with playful illustration.",
        },
        finalLabel: "Final Journal Canvas (v2)",
        finalNotes: [
          "Prompt-led writing ('What quietly took care of you today?')",
          "One-tap mood color dot switcher (Mint, Ocean Teal, Muted Plum)",
        ],
        finalScreen: {
          src: "/images/projects/zumlo/journal-prompt-light.png",
          width: 375,
          height: 812,
          alt: "Final guided journal screen with prompt chips, voice microphone, and keyboard",
          title: "Final Guided Journal Workspace",
          caption: "Actionable prompt helpers and voice capture lower blank-page friction.",
        },
      },
      {
        id: "activities",
        tabLabel: "03. Activity Evolution",
        eyebrow: "DENSE LISTS & POPUPS v1 → TIMELINE + DETAIL SUITE v2",
        title: "Turning heavy checklists into calming 5-minute sessions & habits",
        problemSummary:
          "Earlier routines stacked dark outlined cards ('Not-Started' repeated inside tight dark borders) and surfaced Activities behind an abrupt full-screen modal prompt.",
        solutionSummary:
          "Separated structured 5-minute timeline browsing, deep session guides ('Mindful Breathing Break'), and gentle habit rings ('Morning walk') across soft breathable cards.",
        previousLabel: "Previous Daily Routine (v1)",
        previousNotes: [
          "High-contrast dark purple schedule cards cramped vertically",
          "Separated Activities modal ('Not today / Let's go') out of flow",
        ],
        previousScreen: {
          src: "/images/projects/zumlo/onboarding-focus.png",
          width: 1500,
          height: 3248,
          alt: "Previous Daily Structure UI inside onboarding frame showing dark stacked Activities and Habits rows",
          title: "Previous Routine UI (v1 in Tour)",
          caption: "Dark stacked schedule cards made daily activities feel like a strict task manager.",
        },
        explorationLabel: "Previous Activity Modal",
        explorationScreen: {
          src: "/images/projects/zumlo/onboarding-adaptive.png",
          width: 1500,
          height: 3248,
          alt: "Previous Activities popup screen on purple background with Not today and Let's go buttons",
          title: "Previous Activities Modal (v1)",
          caption: "Binary 'Not today / Let's go' interstitial interrupted gentle exploration.",
        },
        finalLabel: "Final Activity Detail & Habits (v2)",
        finalNotes: [
          "Soft 5-min chronological schedule + dedicated session detail view",
          "Calendar strip & circular progress ring without harsh streak penalties",
        ],
        finalScreen: {
          src: "/images/projects/zumlo/activity-detail.png",
          width: 750,
          height: 1624,
          alt: "Final Mindful Breathing Break activity detail screen with 5 min duration and helpful resources",
          title: "Final Activity Detail View",
          caption: "Scannable 10:00 am schedule, 5 mins target, resources, and calm video cards.",
        },
      },
    ] satisfies ZumloProcessComparison[],
  },

  // A — ACTION (MOOD, JOURNALING, ACTIVITIES, CORE FLOWS, SOMATIC & DESIGN SYSTEM)
  action: {
    label: "A · ACTION (WHAT WE DESIGNED)",
    moodHeading: "02 / 5-State Affective Mood Spectrum",
    moodLead:
      "Replaced clinical rating sliders with responsive color substrates and expressive eyes—cutting check-ins down to one instinctual tap.",
    moods: [
      {
        id: "spectacular",
        label: "Spectacular",
        bg: "#FA9A46",
        text: "#1E1E1E",
        desc: "Warm apricot canvas holding upward energy and vitality.",
        image: {
          src: "/images/projects/zumlo/mood-spectacular.png",
          width: 375,
          height: 812,
          alt: "Zumlo Spectacular mood screen on warm orange background",
          title: "Mood State · Spectacular",
          caption: "Warm apricot (#FA9A46) signaling upbeat energy.",
        },
      },
      {
        id: "happy",
        label: "Happy",
        bg: "#C8DEC9",
        text: "#063F50",
        desc: "Soft mint background supporting calm baseline stability.",
        image: {
          src: "/images/projects/zumlo/mood-happy.png",
          width: 375,
          height: 812,
          alt: "Zumlo Happy mood screen on soft mint green background",
          title: "Mood State · Happy",
          caption: "Soft mint (#C8DEC9) signaling lighthearted balance.",
        },
      },
      {
        id: "neutral",
        label: "Neutral",
        bg: "#67566E",
        text: "#FFFFFF",
        desc: "Muted plum neutral acknowledges ordinary days without forced cheer.",
        image: {
          src: "/images/projects/zumlo/mood-neutral.png",
          width: 375,
          height: 812,
          alt: "Zumlo Neutral mood screen on muted purple background",
          title: "Mood State · Neutral",
          caption: "Muted plum (#67566E) validating resting baseline states.",
        },
      },
      {
        id: "sad",
        label: "Sad",
        bg: "#4EA08B",
        text: "#FFFFFF",
        desc: "Calm seafoam-teal acknowledges low energy gently without pathologizing.",
        image: {
          src: "/images/projects/zumlo/mood-sad.png",
          width: 375,
          height: 812,
          alt: "Zumlo Sad mood screen on calm sage-teal background",
          title: "Mood State · Sad",
          caption: "Gentle sage-teal (#4EA08B) holding low-energy days.",
        },
      },
      {
        id: "angry",
        label: "Angry",
        bg: "#043949",
        text: "#FFFFFF",
        desc: "Deep ocean teal holds acute frustration steadily and leads to down-regulation.",
        image: {
          src: "/images/projects/zumlo/mood-angry.png",
          width: 375,
          height: 812,
          alt: "Zumlo Angry mood screen on deep ocean teal background",
          title: "Mood State · Angry",
          caption: "Deep ocean teal (#043949) grounding acute tension.",
        },
      },
    ] satisfies ZumloMoodState[],

    journalHeading: "03 / Complete Guided Journaling Experience",
    journalLead:
      "Every step of reflection—from the playful card-stack entry to 3 mood-adaptive writing themes and saved audio reflections—eliminates blank-page dread.",
    journalScreens: [
      {
        id: "mint",
        tabLabel: "Prompt · Calm Mint",
        canvasHex: "#D0E5D5",
        inkHex: "#063F50",
        tag: "PROMPT + VOICE WRITING",
        title: "Soft Daylight Prompt Workspace",
        detail:
          "Opens with a gentle anchor ('What quietly took care of you today?'), one-tap prompt shuffle, 'Help me to write' AI assist pill, and a voice wave mic at thumb reach.",
        screen: {
          src: "/images/projects/zumlo/journal-prompt-light.png",
          width: 375,
          height: 812,
          alt: "Zumlo guided journal light mint workspace with prompt pills and voice mic",
          title: "Journal Canvas · Calm Mint",
          caption: "Guided question + 'Help me to write' assist + voice wave input.",
        },
      },
      {
        id: "teal",
        tabLabel: "Theme · Ocean Teal",
        canvasHex: "#063F50",
        inkHex: "#FFFFFF",
        tag: "LOW-GLARE NIGHT WRITING",
        title: "Deep Ocean Grounding Mode",
        detail:
          "Tapping the top-right color dot shifts the entire writing substrate to deep ocean teal for evening decompression or acute overwhelm.",
        screen: {
          src: "/images/projects/zumlo/journal-prompt-teal.png",
          width: 375,
          height: 812,
          alt: "Zumlo guided journal in deep ocean teal low-glare theme",
          title: "Journal Canvas · Deep Ocean Teal",
          caption: "Low-glare teal canvas triggered via top-right mood dot.",
        },
      },
      {
        id: "plum",
        tabLabel: "Theme · Muted Plum",
        canvasHex: "#715A7D",
        inkHex: "#FFFFFF",
        tag: "REFLECTIVE PLUM CANVAS",
        title: "Soft Dusk Reflective Theme",
        detail:
          "A warm muted-plum mode pairs quiet introspection with high-contrast sage save actions—letting users choose the atmosphere that matches their headspace.",
        screen: {
          src: "/images/projects/zumlo/journal-prompt-plum.png",
          width: 375,
          height: 812,
          alt: "Zumlo guided journal in muted plum theme reading I am good",
          title: "Journal Canvas · Muted Plum",
          caption: "Warm dusk canvas designed for calm evening check-outs.",
        },
      },
      {
        id: "reader",
        tabLabel: "Active · 430 Words",
        canvasHex: "#D0E5D5",
        inkHex: "#063F50",
        tag: "SAVED ENTRY + AUDIO",
        title: "Readable Entry Summary & Mic Capture",
        detail:
          "Completed thoughts swap out keyboard chrome for clean reading typography, subtle word-count affirmation ('430 words'), and instant voice continuation.",
        screen: {
          src: "/images/projects/zumlo/journal-entry-reader.png",
          width: 375,
          height: 812,
          alt: "Zumlo saved journal reader view with Active badge, 430 words pill, and bottom mic button",
          title: "Journal Reader · Saved Reflection",
          caption: "Distraction-free reflection replay paired with quick voice record.",
        },
      },
      {
        id: "stack",
        tabLabel: "Entry · Card Stack",
        canvasHex: "#D0E5D5",
        inkHex: "#063F50",
        tag: "WARM INVITATION",
        title: "'Get It Out of Your Head' Launcher",
        detail:
          "Replaces sterile list views with tactile illustrated cards that invite quick emotional offloading.",
        screen: {
          src: "/images/projects/zumlo/journaling-hub.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Reflect journaling launcher card stack",
          title: "Reflect · Prompt Stack Entry",
          caption: "Expressive character artwork welcomes reflection without pressure.",
        },
      },
    ] satisfies ZumloJournalScreen[],

    activityHeading: "04 / Activity, Habit & Goal Architecture",
    activityLead:
      "Structured daily action across five lightweight touchpoints—from 5-minute timelines and guided activity detail sheets to ring-based habits and curated goals.",
    activityScreens: [
      {
        id: "timeline",
        tabLabel: "01. Timeline",
        tag: "5-MIN DAILY SESSIONS",
        title: "Chronological Practice Timeline",
        detail:
          "Vertical node line surfaces Painting, Cycling, and breathing micro-sessions capped at 5 minutes with calm 'Completed' and 'Not-Started' pills.",
        metaBadges: ["06:05 AM", "Daily", "5 mins", "Zero guilt"],
        screen: {
          src: "/images/projects/zumlo/practices-timeline.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo chronological 5-minute daily timeline showing Painting and Cycling sessions",
          title: "Activities · Daily Timeline",
          caption: "Time-boxed 5-minute sessions keep daily care realistic.",
        },
      },
      {
        id: "detail",
        tabLabel: "02. Activity Detail",
        tag: "SESSION WORKSPACE",
        title: "Mindful Breathing Break View",
        detail:
          "Clarifies expected commitment upfront—10:00 am schedule, Daily recurrence, 5 mins duration, 12 sessions—plus Helpful resources and calming reference videos.",
        metaBadges: ["Scheduled 10:00 am", "5 mins", "12 Sessions", "Video Guides"],
        screen: {
          src: "/images/projects/zumlo/activity-detail.png",
          width: 750,
          height: 1624,
          alt: "Zumlo Activity Detail screen for Mindful Breathing Break showing 5 mins duration and resources",
          title: "Activity Detail · Mindful Breathing Break",
          caption: "Structured time commitment, helpful articles, and guided videos.",
        },
      },
      {
        id: "habits",
        tabLabel: "03. Habits Ring",
        tag: "CONSISTENCY WITHOUT SHAME",
        title: "Practice / Habits Weekly Calendar",
        detail:
          "Pairs a clean 7-day strip and 4-of-10 progress ring for 'Morning walk' (5 min, 10:50 PM reminder) with a single 'Mark as Completed' confirmation.",
        metaBadges: ["4 of 10 Progress", "Repeat: Daily", "5 Min", "Reminder 10:50 PM"],
        screen: {
          src: "/images/projects/zumlo/activity-habits-tracker.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Practice and Habits screen showing Morning walk 4 of 10 progress ring and day selector",
          title: "Habits · Weekly Ring Tracker",
          caption: "Visual ring progress rewards returning days smoothly.",
        },
      },
      {
        id: "goal-create",
        tabLabel: "04. Goal Picker",
        tag: "PERSONAL FOCUS",
        title: "Playful Category Goal Cards",
        detail:
          "Tabbed layered cards ('Mental', 'Physical', etc.) use custom mascot line-art instead of dry form checkboxes to start a goal.",
        metaBadges: ["Category Stack", "Mental Focus", "Single CTA"],
        screen: {
          src: "/images/projects/zumlo/activity-goal-select.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Select Goals screen with Mental stacked card deck and Create button",
          title: "Goals · Layered Category Picker",
          caption: "Tactile deck metaphor frames wellness intentions warmly.",
        },
      },
      {
        id: "goal-suggested",
        tabLabel: "05. Suggestions",
        tag: "GUIDED RECOMMENDATIONS",
        title: "Science-Backed Goal Recommendations",
        detail:
          "Translates high-level goals like 'Practice mindful breathing' (2 months · Physical health) directly into concrete 5-minute timeline items.",
        metaBadges: ["2 Months", "Physical Health", "Add To My Goal"],
        screen: {
          src: "/images/projects/zumlo/activity-goal-suggested.png",
          width: 1500,
          height: 3164,
          alt: "Zumlo Select goals to add or explore screen breaking Practice mindful breathing into 5-min timeline steps",
          title: "Goals · Curated Plan Breakdown",
          caption: "Bridges long-term wellbeing goals to 5-minute daily actions.",
        },
      },
    ] satisfies ZumloActivityScreen[],

    flowsHeading: "05 / Core Companionship & Safe Circle Architecture",
    flowsLead:
      "Beyond journaling and daily activities, Zumlo connects empathetic Zummie guidance, somatic release tools, curated reading, and topic-scoped circles.",
    flowSteps: [
      {
        id: "zummie",
        tabLabel: "01. Zummie AI",
        tag: "APPROACHABLE COMPANION",
        title: "Conversational Listening + Guidance Tracks",
        decision:
          "Paired Zummie—an expressive, approachable character—with structured Guidance cards ('Support Right Now', 'Explore Ideas', 'Support Over time').",
        whyItWorks:
          "Avoids uncanny fake-therapist tropes while breaking blank-page intimidation.",
        screen: {
          src: "/images/projects/zumlo/guidance-hub.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Guidance screen showing Support Right Now, Explore Ideas, and Support Over time cards",
          title: "Guidance · Structured Pathways",
          caption: "Matches conversational pace to immediate vs. long-term needs.",
        },
      },
      {
        id: "dialogue",
        tabLabel: "02. Active Listening",
        tag: "CHAT INTERFACE",
        title: "Judgment-Free Check-In Dialogue",
        decision:
          "Placed Zummie inside a warm dark plum chat bubble flow with gentle starter chips and zero clinical jargon.",
        whyItWorks:
          "Lets users vent unstructured thoughts at 2 AM without feeling evaluated.",
        screen: {
          src: "/images/projects/zumlo/zummie-chat.png",
          width: 390,
          height: 877,
          alt: "Zummie AI conversational screen",
          title: "Zummie · Conversational Support",
          caption: "Warm, clear turn-taking keeps emotional dialogue grounded.",
        },
      },
      {
        id: "sound",
        tabLabel: "03. Somatic Sketch",
        tag: "KINESTHETIC CALM",
        title: "Freeform Mindful Sketching ('Draw : car')",
        decision:
          "Added a tactile drawing canvas alongside 528Hz frequency playback and paced breathing spheres.",
        whyItWorks:
          "Gives racing thoughts a physical motor outlet when cognitive reflection feels exhausting.",
        screen: {
          src: "/images/projects/zumlo/tactile-canvas.png",
          width: 375,
          height: 812,
          alt: "Zumlo tactile drawing screen prompting users to draw a car with color swatches",
          title: "Tactile Mindful Drawing Canvas",
          caption: "Simple kinesthetic sketching channels anxious energy cleanly.",
        },
      },
      {
        id: "community",
        tabLabel: "04. Peer Circles",
        tag: "PEER ORBITS",
        title: "Concentric Topic Circles ('Safe · Private · Yours')",
        decision:
          "Grouped peers by life themes behind a concentric orbital doorway leading into moderated topic feeds and discovery groups.",
        whyItWorks:
          "Shifts community away from performative feeds toward quiet shared context.",
        screen: {
          src: "/images/projects/zumlo/community-orbit.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo community gateway showing concentric user avatars around Zumlo core with Safe, Private, Yours labels",
          title: "Community · Concentric Orbit Gateway",
          caption: "Safe, topic-oriented peer spaces anchored around privacy.",
        },
      },
      {
        id: "groups",
        tabLabel: "05. Groups",
        tag: "TOPIC DISCOVERY",
        title: "Interest-Scoped Support Directory",
        decision:
          "Organizes 'My Group' alongside join/request wellness topics (sleep, mindfulness, study groups) without algorithmic engagement noise.",
        whyItWorks:
          "Makes finding relatable peer circles intentional instead of passive doomscrolling.",
        screen: {
          src: "/images/projects/zumlo/community-groups.png",
          width: 375,
          height: 805,
          alt: "Zumlo My Group and Groups You May Like screen",
          title: "Community · Topic Group Directory",
          caption: "Explicit Join / Request boundaries keep groups safe.",
        },
      },
      {
        id: "library",
        tabLabel: "06. Books & Videos",
        tag: "CURATED LIBRARY",
        title: "Distraction-Free Books & Video Shelf",
        decision:
          "A minimal Books / Videos segmented shelf with a Saved toggle and search filter removes infinite-scroll recommendation feeds.",
        whyItWorks:
          "Supports slower, reflective learning outside rapid social feeds.",
        screen: {
          src: "/images/projects/zumlo/explore-books-library.png",
          width: 1500,
          height: 3248,
          alt: "Zumlo Books and Videos curated resource library screen with Saved toggle",
          title: "Explore · Books & Videos Shelf",
          caption: "Calm reading & video curation with explicit Saved filter.",
        },
      },
    ] satisfies ZumloFlowStep[],
  },

  designSystem: {
    heading: "07 / Zumlo Design System & Emotional UI Tokens",
    lead: "Built around breathable organic gradients, high-contrast calming inks, forgiving curves, and mood-adaptive surfaces so no screen triggers visual alarm.",
    brandPalette: [
      {
        name: "Calm Mint Wash",
        hex: "#D0E5D5",
        ink: "#063F50",
        role: "Primary tranquil substrate & card bed",
      },
      {
        name: "Warm Daylight Sand",
        hex: "#EDE6D6",
        ink: "#063F50",
        role: "Upper-viewport ambient sunrise gradient",
      },
      {
        name: "Deep Ocean Teal",
        hex: "#063F50",
        ink: "#FFFFFF",
        role: "Primary ink, grounding icons & dark journal mode",
      },
      {
        name: "Muted Plum",
        hex: "#715A7D",
        ink: "#FFFFFF",
        role: "Secondary CTAs, dock pill & reflection theme",
      },
      {
        name: "Warm Apricot",
        hex: "#FF9B45",
        ink: "#1E1E1E",
        role: "Zummie mascot, active status highlights & sparks",
      },
      {
        name: "Seafoam Calm",
        hex: "#4EA08B",
        ink: "#FFFFFF",
        role: "Completed states, confirm ticks & gentle CTAs",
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
        token: "Surface Gradient",
        value: "Soft Radial Sunrise (#EDE6D6 → #D0E5D5)",
        note: "Softens stark pure-white glare on OLED displays",
      },
      {
        token: "Radius Geometry",
        value: "Cards 20px · Pills 9999px",
        note: "Eliminates sharp stressful corners across containers",
      },
      {
        token: "Touch Safety",
        value: "44×44pt min buttons · 16px breathing gaps",
        note: "Forgiving hit targets when thumbs feel shaky or tired",
      },
      {
        token: "Semantic restraint",
        value: "Zero harsh red errors · Apricot for gentle alerts",
        note: "Preserves emotional neutrality on missed tasks or offline states",
      },
    ],
  },

  // R — RESULT
  result: {
    label: "R · RESULT (IMPACT, METRICS & DESIGN SYSTEM)",
    heading: "Fewer tabs, zero clutter overlays, and a 30-second path to calm",
    lead: "Comparing Zumlo v1 screens to final v2 shows concrete reductions in navigation overhead, visual noise, and task thresholds. Live telemetry was outside this design sprint, so below are measured interface deltas paired with the behavioral outcomes they unlock.",
    impactScorecard: {
      uiDeltas: [
        {
          id: "nav",
          metric: "Bottom Navigation Complexity",
          beforeValue: "4 tabs + center FAB",
          afterValue: "2 pills (Home | Circle)",
          deltaBadge: "-50% tabs",
          beforePct: 100,
          afterPct: 50,
          impact: "Eliminates decision fatigue on stressed sessions by isolating daily care from community.",
        },
        {
          id: "overlays",
          metric: "Overlapping Floating Badges on Home",
          beforeValue: "3 overlays (Home, quill, brain)",
          afterValue: "0 overlapping overlays",
          deltaBadge: "-100% noise",
          beforePct: 100,
          afterPct: 6,
          impact: "Clears visual occlusion across content cards and restores breathing space above the fold.",
        },
        {
          id: "reset",
          metric: "Path to First Somatic Relief",
          beforeValue: "Buried inside practice menus",
          afterValue: "1 tap (Start Small 30s reset)",
          deltaBadge: "30s entry",
          beforePct: 85,
          afterPct: 22,
          impact: "Lets anxious or overwhelmed visitors start physiological down-regulation immediately.",
        },
        {
          id: "mood",
          metric: "Mood Check-In Cognitive Load",
          beforeValue: "Clinical 1–10 numeric judgment",
          afterValue: "5 color-adaptive expressions",
          deltaBadge: "1-tap state",
          beforePct: 90,
          afterPct: 35,
          impact: "Turns mood logging from analytical estimation into instant emotional recognition.",
        },
        {
          id: "activity",
          metric: "Daily Activity Commitment Cap",
          beforeValue: "Dense checklists + 'Not-Started' wall",
          afterValue: "5 min sessions + 4/10 ring",
          deltaBadge: "5 min cap",
          beforePct: 95,
          afterPct: 38,
          impact: "Keeps goals approachable on low-energy days without broken-streak guilt.",
        },
      ],
      behavioralImpacts: [
        {
          pillar: "Activation Speed",
          improved: "30s Reset + 3-up Zummie Home cards",
          userImpact: "Turns first opens into an immediate calming action instead of menu exploration.",
          kpi: "Time from app open to first 30s reset",
        },
        {
          pillar: "Reflection Completion",
          improved: "Prompt shuffle + 'Help me to write' + voice",
          userImpact: "Eliminates blank-page hesitation and supports low-effort voice venting.",
          kpi: "% of opened journal drafts saved",
        },
        {
          pillar: "7-Day Return Rate",
          improved: "5-min habit timeline + forgiving 4-of-10 ring",
          userImpact: "Reduces shame-driven churn when users miss a day during difficult weeks.",
          kpi: "Day-7 return after a missed routine day",
        },
        {
          pillar: "Emotional Safety",
          improved: "Topic circles + Calm Mint / Ocean Teal modes",
          userImpact: "Keeps evening use low-glare and frames community groups as judgment-free care.",
          kpi: "Multi-theme session length & repeat check-ins",
        },
      ],
    },
    verifiedShifts: [
      {
        dimension: "Home Nav",
        before: "4 bottom tabs + stacked dark promo cards",
        after: "2-destination dock + 'Start Small 30s reset' hero",
        effect: "Immediate orientation without choice overload",
      },
      {
        dimension: "Mood Entry",
        before: "Numeric 1–10 scales",
        after: "5 visual color-adaptive expressions",
        effect: "Sub-2-second check-in without overthinking",
      },
      {
        dimension: "Journaling",
        before: "Stock-photo intro + blank page paralysis",
        after: "Guided prompts + 3 theme modes + voice capture",
        effect: "Turns reflection into a 1-tap supported ritual",
      },
      {
        dimension: "Activities",
        before: "Dense task checklists & abrupt popups",
        after: "5-min timeline, session detail, & 4-of-10 habit ring",
        effect: "Reduces guilt and abandonment after missed days",
      },
      {
        dimension: "Edge Cases",
        before: "Abrupt connection failure dialogs",
        after: "Playful offline state ('Try: Interacting...')",
        effect: "Keeps breathing & calm tools accessible offline",
      },
    ],
    metricsTracked: [
      "Mood Check-in Completion Rate",
      "Time from Home to 30s Reset",
      "Guided Prompt & Voice Journal Adoption",
      "7-Day Return After Missed Activity Days",
    ],
    systemHighlights: [
      {
        src: "/images/projects/zumlo/somatic-breathwork.png",
        width: 375,
        height: 812,
        alt: "Zumlo paced Breath In breathing sphere visual",
        title: "Paced Breathwork UI",
        caption: "Concentric breathing sphere with 'Breath In' calming visual cue.",
      },
      {
        src: "/images/projects/zumlo/community-circle.png",
        width: 375,
        height: 1043,
        alt: "Inside Relationships community circle with 124 active members and judgment-free header",
        title: "Inside Peer Circle",
        caption: "Topic-scoped group feed with clear 'respectful, judgment-free' framing.",
      },
      {
        src: "/images/projects/zumlo/wellbeing-index.png",
        width: 375,
        height: 812,
        alt: "Zumlo Wellbeing radial ring progress chart showing 60% progress",
        title: "Wellbeing Progress Rings",
        caption: "Encouraging multi-ring summary across Wellbeing, Goals, Activities, Vitals.",
      },
      {
        src: "/images/projects/zumlo/humane-offline.png",
        width: 845,
        height: 1712,
        alt: "Zumlo offline screen showing friendly dinosaur illustration and Retry button",
        title: "Humane Offline Screen",
        caption: "Empathetic fallback humor paired with a crisp Retry CTA.",
      },
    ] satisfies ZumloScreen[],
    designTokens: [
      { name: "Calm Mint", hex: "#D0E5D5", role: "Primary calm substrate" },
      { name: "Muted Plum", hex: "#715A7D", role: "Secondary accent & reflect theme" },
      { name: "Ocean Teal", hex: "#063F50", role: "Primary typography & grounding" },
      { name: "Warm Apricot", hex: "#FF9B45", role: "Mascot & positive highlights" },
    ],
  },

  learnings: [
    {
      title: "Subtract before adding",
      copy: "Cutting from 4 dense bottom tabs to Home | Circle mattered more than adding new charts.",
    },
    {
      title: "Design for zero-energy days",
      copy: "When a 30-second reset and prompted voice journal work under stress, good days feel effortless.",
    },
    {
      title: "Adapt UI mood to user mood",
      copy: "Letting journaling shift cleanly between Mint, Ocean Teal, and Plum respects shifting emotional light.",
    },
  ],

  outcome: {
    heading: "A calm refuge instead of another chore",
    closingLine:
      "Taking care of yourself shouldn't feel like another task. The goal is simple: make self-care easier to start, and easier to return to.",
    summary:
      "By uniting immediate somatic resets, adaptive guided journaling, 5-minute activity flows, and a soft tokenized UI system, Zumlo turns daily wellbeing into a gentler habit.",
  },
} as const
