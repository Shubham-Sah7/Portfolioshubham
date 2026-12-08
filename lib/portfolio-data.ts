export interface ProjectLink {
  label: string
  href: string
  external: boolean
}

export interface ProjectItem {
  number: string
  slug: string
  title: string
  year: string
  category: string
  description: string
  image: {
    src: string
    width: number
    height: number
    alt: string
  }
  links: ProjectLink[]
}

export interface MoreAboutItem {
  number: string
  title: string
  caption: string
  image: {
    src: string
    width: number
    height: number
    alt: string
  }
}

export interface CareerEntry {
  company: string
  role: string
  duration: string
  location?: string
  summary: string
  highlights: string[]
}

export interface TestimonialItem {
  number: string
  quote: string
  name: string
  designation: string
  avatar: {
    src: string
    width: number
    height: number
  }
}

export interface ProposalItem {
  title: string
  description: string
  href: string
  tag: string
}

export const PROFILE = {
  name: "Shubham Sah",
  title: "Senior Product Designer",
  footerSubtitle: "Product Designer · Builder · IIT Patna",
  location: "Bangalore, India",
  timezone: "Asia/Kolkata",
  email: "sahshubham953@gmail.com",
  phone: "+91 81018 03745",
  introHeadlinePrefix: "Hi, I'm Shubham Sah, a ",
  introHeadlineHighlight1: "product designer",
  introHeadlineMiddle: " building thoughtful ",
  introHeadlineHighlight2: "digital experiences",
  introHeadlineSuffix: " for global companies and startups.",
  bioParagraph:
    "6+ years across SaaS, AI, Fintech, Enterprise, and Health-Tech, taking products from 0 → 1, crafting scalable design systems, and pursuing an MBA in AI & Product Management at IIT Patna while leading a 2,000+ member design community.",
  originNote:
    "Started on my mom's phone: just curiosity, sketches, and exploring apps.",
  motto: [
    "An artist's soul.",
    "An athlete's body.",
    "An entrepreneur's mind.",
  ],
  portrait: {
    src: "/images/shubham-sah.jpg",
    width: 1179,
    height: 1212,
    alt: "Shubham Sah",
  },
  logo: {
    src: "/images/logo.png",
    width: 1024,
    height: 1536,
    alt: "Shubham Sah monogram",
  },
  portraitRoles: [
    "Product Designer",
    "AI Builder",
    "Vibe Coder",
    "Attacking Midfielder",
    "Community Builder",
    "PM Student · IIT Patna",
    "Creative",
  ],
  resumeHeadline:
    "SENIOR PRODUCT DESIGNER | AI PRODUCTS, DESIGN SYSTEMS, PROTOTYPE TO CODE",
  resumeSummary:
    "Product designer with 6+ years of experience in AI, SaaS, and healthcare products for companies in India and the US. I have taken three products from 0 to 1 as the first or only designer, and my work has measurably improved onboarding, engagement, and retention at every company I have joined. I design end to end: research, flows, prototypes, usability testing, and the design systems that ship them, and I build what I design using AI coding tools. Currently pursuing an MBA in AI and Product Management at IIT Patna. I also run a design community of 2,000+ members with a 25K+ audience.",
  resumePdfUrl:
    "https://drive.google.com/file/d/1kOanHM4ByS2qRn3JO9EpEjh6wfn0aPXM/view?usp=sharing",
  socials: {
    email: "sahshubham953@gmail.com",
    linkedin: {
      label: "LinkedIn",
      handle: "shubhamdesign",
      href: "https://www.linkedin.com/in/shubhamdesign/",
    },
    behance: {
      label: "Behance",
      handle: "shubhamsah2",
      href: "https://www.behance.net/shubhamsah2",
    },
    instagram: {
      label: "Instagram",
      handle: "@designseven07_",
      href: "https://www.instagram.com/designseven07_/",
    },
    twitter: {
      label: "X (Twitter)",
      handle: "@Shubhammcr7_",
      href: "https://x.com/Shubhammcr7_",
    },
    github: {
      label: "GitHub",
      handle: "Shubham-Sah7",
      href: "https://github.com/Shubham-Sah7",
    },
  },
} as const

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    slug: "vity",
    title: "Vity",
    year: "2026",
    category: "AI Memory Layer",
    description:
      "An AI-powered shared memory layer that connects your conversations across AI tools.",
    image: {
      src: "/images/projects/vity-dashboard-2x.png",
      width: 2880,
      height: 1800,
      alt: "Vity dashboard interface",
    },
    links: [
      { label: "Case Study", href: "/works/vity", external: false },
      {
        label: "See Prototype",
        href: "https://vityyy.vercel.app/",
        external: true,
      },
    ],
  },
  {
    number: "02",
    slug: "design-system",
    title: "Design System",
    year: "2024",
    category: "Design Systems",
    description:
      "Built a scalable design system that improved consistency, accelerated product development.",
    image: {
      src: "/images/New images/Design System.png",
      width: 2204,
      height: 1298,
      alt: "Design System components showcase",
    },
    links: [
      {
        label: "View Case Study",
        href: "https://www.behance.net/gallery/235056425/Design-System",
        external: true,
      },
    ],
  },
  {
    number: "03",
    slug: "zumlo",
    title: "Zumlo",
    year: "2025",
    category: "Wellbeing · Mobile",
    description:
      "An all-in-one wellbeing app helping people find their safe space through mindfulness and meditation.",
    image: {
      src: "/images/projects/zumlo.png",
      width: 2880,
      height: 1800,
      alt: "Zumlo mobile wellbeing app screens showing Journaling, Today Dashboard, and Habit Tracking",
    },
    links: [
      {
        label: "Read Case Study",
        href: "/works/zumlo",
        external: false,
      },
      {
        label: "View Figma",
        href: "https://www.figma.com/design/GJ2YwM8zArbFeGY6Ga9p4k/Zumlo-2.0?node-id=1585-148986&t=Q2rbBLfVinoQR1Tf-1",
        external: true,
      },
    ],
  },
  {
    number: "04",
    slug: "unscript",
    title: "Unscript",
    year: "2025",
    category: "GenAI Video Platform",
    description:
      "Redesigned an AI video editor & 4-step avatar builder used by 100K+ creators, boosting session length 40%.",
    image: {
      src: "/images/projects/unscript.png",
      width: 1536,
      height: 1024,
      alt: "Unscript GenAI video creation platform",
    },
    links: [
      {
        label: "Role & Impact",
        href: "#career",
        external: false,
      },
    ],
  },
]

export const DESIGN_PROPOSALS: ProposalItem[] = [
  {
    title: "Brand Identity & Visual Systems",
    description:
      "Visual identity, brand systems, and design language built for startups across multiple sectors.",
    href: "https://www.behance.net/gallery/195327435/Brand-Strategy-Case-Study",
    tag: "Behance",
  },
  {
    title: "Gen Z AI Personal Finance",
    description:
      "Smart, visual, playful financial assistant designed for Gen Z.",
    href: "https://juspayfinance.vercel.app/",
    tag: "Prototype",
  },
]

export const MORE_ABOUT_ME: MoreAboutItem[] = [
  {
    number: "01",
    title: "I Design",
    caption: "Probably 3am brainstorming",
    image: {
      src: "/images/life/Design.jpeg",
      width: 960,
      height: 1280,
      alt: "Late night product design setup",
    },
  },
  {
    number: "02",
    title: "I Ride",
    caption: "Highways and mountain passes",
    image: {
      src: "/images/life/Ride.jpeg",
      width: 1178,
      height: 560,
      alt: "Motorcycle ride across overcast passes",
    },
  },
  {
    number: "03",
    title: "I Play",
    caption: "Every sport I could find",
    image: {
      src: "/images/life/Play.jpeg",
      width: 960,
      height: 1280,
      alt: "Playing badminton indoors",
    },
  },
  {
    number: "04",
    title: "I Read",
    caption: "Currently into neuroscience",
    image: {
      src: "/images/life/Read.jpeg",
      width: 960,
      height: 1280,
      alt: "Reading notes and neuroscience books",
    },
  },
  {
    number: "05",
    title: "I Explore",
    caption: "Solo",
    image: {
      src: "/images/life/travel.jpeg",
      width: 960,
      height: 1280,
      alt: "Solo travel exploration",
    },
  },
  {
    number: "06",
    title: "I Meditate",
    caption: "Coimbatore, Isha Foundation",
    image: {
      src: "/images/life/Meditate2.jpeg",
      width: 960,
      height: 1280,
      alt: "Isha Foundation, Coimbatore",
    },
  },
  {
    number: "07",
    title: "I Click",
    caption: "Mountains and beaches",
    image: {
      src: "/images/life/Click2.jpeg",
      width: 3024,
      height: 4032,
      alt: "Landscape photography of mountains and beaches",
    },
  },
  {
    number: "08",
    title: "I Reflect",
    caption: "Where I find peace",
    image: {
      src: "/images/life/Solo.jpeg",
      width: 1179,
      height: 1471,
      alt: "Quiet solo reflection",
    },
  },
  {
    number: "09",
    title: "I Compete",
    caption: "National level football, college team",
    image: {
      src: "/images/life/Sport.jpeg",
      width: 1179,
      height: 983,
      alt: "College football team competition",
    },
  },
  {
    number: "10",
    title: "I Climb",
    caption: "Somewhere in Nepal",
    image: {
      src: "/images/life/k2.jpeg",
      width: 1179,
      height: 1286,
      alt: "Mountain ridge in Nepal",
    },
  },
  {
    number: "11",
    title: "I Lift",
    caption: "Double my body weight",
    image: {
      src: "/images/life/Lift.jpeg",
      width: 1179,
      height: 1044,
      alt: "Strength training in the gym",
    },
  },
]

export const CAREER: CareerEntry[] = [
  {
    company: "Zumlo",
    role: "Product Experience Lead (Consulting Contract)",
    duration: "Dec 2025 – Present",
    location: "Remote, United States",
    summary:
      "Early stage healthcare SaaS startup. Engaged as the first designer, working directly with the co-founders.",
    highlights: [
      "Designed the onboarding and core product flows from scratch and shipped complete user journeys within the first 60 days",
      "Cut clinician task friction by 40%, confirmed through usability sessions with real users",
      "Set up the design system (tokens, variants, documentation) before the first engineering sprint, which made later iterations about 2x faster",
    ],
  },
  {
    company: "Unscript",
    role: "Lead Product Designer",
    duration: "Oct 2024 – Nov 2025",
    location: "Bangalore, India",
    summary:
      "GenAI video platform with 100K+ registered users. Covered by Business Insider, The Washington Post, and CNBC TV18.",
    highlights: [
      "Redesigned the AI video editor with drag and drop scenes, contextual toolbars, and live preview. Average session duration went up 40%",
      "Simplified the AI Avatar Builder from 11 steps to 4 after testing with 30+ users. Within 6 weeks, 60% of active users had adopted it",
      "Built a shared design system of 200+ components for web and mobile, which cut design to development back and forth by roughly 70%",
      "Shipped product pages, onboarding flows, and launch assets on my own using Webflow and Framer",
      "Worked day to day with a 15+ person team of PMs and engineers, and mentored two junior designers",
    ],
  },
  {
    company: "Digital Harbor, Inc.",
    role: "Product Designer",
    duration: "Apr 2024 – Sep 2024",
    location: "Bangalore, India",
    summary:
      "Enterprise collaboration tools (chat, task manager, screenshot tool) used by 1,000+ employees.",
    highlights: [
      "Reduced onboarding time from 12 to 9 minutes by removing 6 redundant setup steps, tested across 3 cohorts",
      "Built a modular design system of 150+ components that sped up front end development by about 30%",
      "Ran 20+ stakeholder interviews and 4 rounds of moderated usability testing to validate designs before handoff",
    ],
  },
  {
    company: "Symita Inc.",
    role: "Founding Product Designer",
    duration: "Apr 2022 – Apr 2024",
    location: "Remote, United States",
    summary:
      "Sole designer on an AI maternal health platform (web and iOS) serving thousands of expecting mothers and healthcare providers.",
    highlights: [
      "Redesigned the core experience around trimester based personalization. Routine completion rose 35%, daily engagement 25%, and churn dropped 20%",
      "Restructured the information architecture, cutting task completion time by 30%",
      "Built the design system and delivered prototypes used in 2 successful investor pitch rounds",
    ],
  },
  {
    company: "IOTA Informatics & DigiQure",
    role: "Freelance Product Designer",
    duration: "Feb 2020 – Feb 2022",
    summary:
      "Independent product design engagements across healthcare and enterprise workflow platforms.",
    highlights: [
      "Redesigned dashboards and booking flows for IOTA Informatics, cutting task time by 30% and lifting NPS by 15 points",
      "Designed for DigiQure, an e-clinic startup featured on Shark Tank India Season 2",
    ],
  },
]

export const EDUCATION_AND_COMMUNITY = [
  {
    title: "Indian Institute of Technology (IIT) Patna",
    subtitle: "MBA, AI and Product Management",
    duration: "2024 – 2026",
  },
  {
    title: "Product Design Community",
    subtitle:
      "Founder · 2,000+ members & 25K+ LinkedIn audience · 10+ workshops and meetups",
    duration: "2022 – Present",
  },
  {
    title: "LNCT University, Bhopal",
    subtitle: "BBA, Business Administration",
    duration: "2022",
  },
]

export const SKILLS_GROUPS = [
  {
    label: "Design",
    items:
      "Product Design, Design Strategy, 0 to 1 Product Design, Interaction Design, Information Architecture, Wireframing, Prototyping, Usability Testing, Accessibility (WCAG 2.1), Mobile and Web Apps",
  },
  {
    label: "Design Systems",
    items:
      "Component Libraries, Design Tokens, Figma Variables, Cross Platform (iOS, Android, Web), Developer Handoff, Documentation",
  },
  {
    label: "Research & Data",
    items:
      "User Research, Journey Mapping, A/B Testing, Funnel Analysis, Usability Studies, Competitive Analysis",
  },
  {
    label: "AI",
    items:
      "Designing LLM Features, GenAI Workflows, Prompt Design, AI Assisted Prototyping and Front End Builds (Cursor, Claude Code, v0)",
  },
  {
    label: "Tools",
    items:
      "Figma, Framer, Webflow, Adobe XD, Miro, Jira, Notion, Confluence, Mixpanel, Amplitude, Zeplin, HTML/CSS",
  },
]

export const TESTIMONIALS: TestimonialItem[] = [
  {
    number: "01",
    quote:
      "Shubham is a top-tier designer who knows how to shape products from the early stages. He took complete ownership of our GenAI platform's interface, delivering intuitive experience layouts that our 100K+ creators love.",
    name: "Ritwika Chowdhury",
    designation: "Founder, Unscript",
    avatar: {
      src: "/images/life/ritwika_avatar.webp",
      width: 500,
      height: 500,
    },
  },
  {
    number: "02",
    quote:
      "A designer who moves incredibly fast without losing depth. Shubham's work on our maternal healthcare visual systems and interactive prototypes was invaluable to our scaling journey.",
    name: "Love Beejal",
    designation: "Founder, Symita Inc.",
    avatar: {
      src: "/images/life/love_avatar.jpeg",
      width: 800,
      height: 800,
    },
  },
  {
    number: "03",
    quote:
      "Shubham helped us redesign our patient management workflows into a clean, modern digital platform. His design thinking was invaluable as we scaled our product and pitched on Shark Tank India.",
    name: "Saket Asati",
    designation: "CEO, DigiQure (Featured on Shark Tank India)",
    avatar: {
      src: "/images/life/saket_avatar.jpeg",
      width: 800,
      height: 800,
    },
  },
]

export const VITY_CASE_STUDY = {
  eyebrow: "MAXIMEM VITY · PRODUCT DESIGN CASE STUDY · 2026",
  title: "One memory. Every AI.",
  intro:
    "A personal AI memory assistant that connects your context across ChatGPT, Claude, Gemini and other AI tools. Vity remembers your projects, preferences and conversations, so you don't have to start from zero.",
  liveProductUrl: "https://app.maximem.ai/main-dashboard",
  prototypeUrl: "https://vityyy.vercel.app/",
  problem: {
    eyebrow: "THE CONTEXT PROBLEM",
    title: "What if every AI already knew your context?",
    copy: "Switching between AI tools shouldn't mean repeating your role, projects, preferences and ideas every time you start a conversation.",
  },
  approach: {
    eyebrow: "THE VITY APPROACH",
    title: "One memory across all your AI tools.",
    steps: [
      { number: "01", text: "Connect your everyday AI apps." },
      {
        number: "02",
        text: "Import existing chats and capture new conversations.",
      },
      { number: "03", text: "Choose relevant memories to share." },
    ],
  },
  heroImage: {
    src: "/images/projects/vity/vity-00-hero@2x.png",
    width: 2048,
    height: 1284,
    alt: "Maximem Vity - Hero Product Experience",
    caption: "The product promise: “No more explaining yourself from scratch.”",
  },
  sections: [
    {
      number: "01",
      label: "CONTEXT & CONTROL",
      title: "Ask for context. Stay in control.",
      copy: "Vity brings relevant memories into your AI conversations, while keeping you in charge of what gets shared.",
      items: [
        {
          title: "Import your existing conversations.",
          copy: "Bring previous chats from supported AI platforms into one shared memory space.",
          image: {
            src: "/images/projects/vity/vity-01-intent@2x.png",
            width: 2048,
            height: 1284,
            alt: "Import your existing conversations",
          },
        },
        {
          title: "Choose what context to share.",
          copy: "Vity surfaces relevant memories beside the chat input. Select the information you want to include before continuing.",
          image: {
            src: "/images/projects/vity/vity-02-consent@2x.png",
            width: 2048,
            height: 1294,
            alt: "Choose what context to share",
          },
        },
      ],
      calloutLabel: "DESIGN DECISION",
      calloutText:
        "Memory should feel helpful, not intrusive. Giving users control over what gets shared makes the experience more transparent and predictable.",
    },
    {
      number: "02",
      label: "MAKING MEMORY VISIBLE",
      title: "Make the invisible memory visible.",
      copy: "A useful memory system needs more than storage. Vity gives users a clear way to explore, understand and manage what their AI remembers.",
      items: [
        {
          title: "Explore connected memories.",
          copy: "Browse, search, filter, add and delete memories from a central dashboard.",
          image: {
            src: "/images/projects/vity/vity-03-extension@2x.png",
            width: 2048,
            height: 1288,
            alt: "Explore connected memories",
          },
        },
        {
          title: "See how knowledge connects.",
          copy: "Explore memory graphs and knowledge graphs to understand relationships between conversations, topics and personal knowledge.",
          image: {
            src: "/images/projects/vity/vity-04-profile@2x.png",
            width: 2048,
            height: 1292,
            alt: "See how knowledge connects",
          },
        },
      ],
      calloutLabel: "DESIGN DECISION",
      calloutText:
        "Making memory visible builds trust. Users should always have a clear understanding of what is stored and how their information is organized.",
    },
    {
      number: "03",
      label: "A CONNECTED MEMORY ECOSYSTEM",
      title: "One place to manage. Everyday use cases.",
      copy: "The Vity dashboard brings personal memories, integrations and AI-powered applications together, creating one connected experience across everyday workflows.",
      items: [
        {
          title: "One dashboard for all memories.",
          copy: "Manage personal context, explore memory activity and organize information from one central workspace.",
          image: {
            src: "/images/projects/vity/vity-05-dashboard@2x.png",
            width: 2048,
            height: 1288,
            alt: "One dashboard for all memories",
          },
        },
        {
          title: "Dedicated apps for everyday tasks.",
          copy: "From Sound Like Me and Echo to WaitPro and Summarize For Me, Vity's applications use shared memory to make everyday tasks more personal.",
          image: {
            src: "/images/projects/vity/vity-06-apps@2x.png",
            width: 2048,
            height: 1304,
            alt: "Dedicated apps for everyday tasks",
          },
        },
      ],
      calloutLabel: "PRODUCT ECOSYSTEM",
      calloutText:
        "The same memory layer powers multiple experiences, allowing users to carry their context across writing, reading, research and communication.",
    },
  ],
  principles: [
    {
      code: "01 USER CONTROL",
      title: "Useful context. Visible control.",
      copy: "Users can explore, edit and delete their memories, and decide which information enters their conversations.",
    },
    {
      code: "02 RELEVANCE",
      title: "Make the next step unmistakable.",
      copy: "Surface relevant memories at the right moment without overwhelming users with unnecessary information.",
    },
    {
      code: "03 CONTINUITY",
      title: "One memory across every workflow.",
      copy: "Keep personal context connected across supported AI platforms, applications and compatible agents.",
    },
  ],
  closingQuote:
    "“One memory layer. Every AI tool. Your context, always within reach.”",
  closingCopy:
    "Your projects, preferences and knowledge shouldn't be scattered across conversations. Vity brings them together, making every AI interaction feel more personal and connected.",
}
