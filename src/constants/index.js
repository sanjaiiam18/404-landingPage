import {
  benefitIcon1,
  benefitIcon2,
  benefitIcon3,
  benefitIcon4,
  benefitImage2,
  chromecast,
  disc02,
  discord,
  discordBlack,
  facebook,
  figma,
  file02,
  framer,
  homeSmile,
  instagram,
  notification2,
  notification3,
  notification4,
  notion,
  photoshop,
  plusSquare,
  protopie,
  raindrop,
  recording01,
  recording03,
  roadmap1,
  roadmap2,
  roadmap3,
  roadmap4,
  searchMd,
  slack,
  sliders04,
  telegram,
  twitter,
  yourlogo,
} from "../assets";

import { links } from "../config";

export const navigation = [
  {
    id: "0",
    title: "Features",
    url: "#features",
  },
  {
    id: "1",
    title: "Pricing",
    url: "#pricing",
  },
  {
    id: "2",
    title: "How to use",
    url: "#how-to-use",
  },
  {
    id: "3",
    title: "Roadmap",
    url: "#roadmap",
  },
  {
    id: "4",
    title: "Source Code",
    url: links.sourceCode,
    onlyMobile: true,
    external: true,
  },
];

export const heroIcons = [homeSmile, file02, searchMd, plusSquare];

export const notificationImages = [notification4, notification3, notification2];

export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];

export const brainwaveServices = [
  "Zero-config installation",
  "Tailored UI themes",
  "Automated health checks",
];

export const brainwaveServicesIcons = [
  recording03,
  recording01,
  disc02,
  chromecast,
  sliders04,
];

export const roadmap = [
  {
    id: "0",
    title: "Core Code Generators",
    text: "Allows developers to scaffold components, hooks, layouts, and API routes with zero friction.",
    date: "June 2026",
    status: "done",
    imageUrl: roadmap1,
    colorful: true,
  },
  {
    id: "1",
    title: "Interactive GUI Dashboard",
    text: "Launch a local web interface to browse, install, and customize components visually using the command line.",
    date: "July 2026",
    status: "progress",
    imageUrl: roadmap2,
  },
  {
    id: "2",
    title: "Theme Presets Marketplace",
    text: "A system to download, apply, and publish custom UI themes (glassmorphism, developer, dark, etc.).",
    date: "August 2026",
    status: "done",
    imageUrl: roadmap3,
  },
  {
    id: "3",
    title: "AI-Powered Scaffolding",
    text: "Describe your application requirements in plain text and let the CLI generate fully working layout blocks.",
    date: "September 2026",
    status: "progress",
    imageUrl: roadmap4,
  },
];

export const collabText =
  "Scaffold projects, install components, manage custom themes, and run health diagnostics straight from your terminal.";

export const collabContent = [
  {
    id: "0",
    title: "Scaffold Instantly",
    text: collabText,
  },
  {
    id: "1",
    title: "Theme System Integration",
  },
  {
    id: "2",
    title: "Extensible Plugin Architecture",
  },
];

export const collabApps = [
  {
    id: "0",
    title: "Next.js",
    icon: figma,
    width: 26,
    height: 36,
  },
  {
    id: "1",
    title: "Tailwind CSS",
    icon: notion,
    width: 34,
    height: 36,
  },
  {
    id: "2",
    title: "TypeScript",
    icon: discord,
    width: 36,
    height: 28,
  },
  {
    id: "3",
    title: "React",
    icon: slack,
    width: 34,
    height: 35,
  },
  {
    id: "4",
    title: "Vite",
    icon: photoshop,
    width: 34,
    height: 34,
  },
  {
    id: "5",
    title: "PostCSS",
    icon: protopie,
    width: 34,
    height: 34,
  },
  {
    id: "6",
    title: "ESLint",
    icon: framer,
    width: 26,
    height: 34,
  },
  {
    id: "7",
    title: "Lucide Icons",
    icon: raindrop,
    width: 38,
    height: 32,
  },
];

export const pricing = [
  {
    id: "0",
    title: "Developer",
    description: "Perfect for personal projects and styling exploration",
    price: "0",
    features: [
      "Access to all 13 core CLI commands",
      "Standard component library registry integration",
      "Dark and light theme templates pre-configured",
    ],
    premium: false,
  },
  {
    id: "1",
    title: "Power User",
    description: "Accelerate production workflows and custom block layouts",
    price: "0",
    features: [
      "All developer command diagnostics and auto-fixes",
      "Full layout block templates support",
      "Elite terminal styling theme sets",
    ],
    premium: true,
  },
  {
    id: "2",
    title: "CLI King",
    description: "Full customization and extensibility for large scale apps",
    price: "0",
    features: [
      "Custom dev plugin installer integration",
      "Priority automated builds & code compilation",
      "Unlimited component generations and bragging rights",
    ],
    premium: false,
  },
];

export const benefits = [
  {
    id: "0",
    title: "404app create",
    text: "Scaffold a brand new Next.js or React project. Configured automatically with TypeScript, Tailwind CSS, and default UI components.",
    backgroundUrl: "/src/assets/benefits/card-1.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "1",
    title: "404app init",
    text: "Initialize 404app configuration inside an existing project. Select your router, output directory, and install core dependency utilities.",
    backgroundUrl: "/src/assets/benefits/card-2.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "2",
    title: "404app add",
    text: "Pull premium UI components, hooks, or utility helper functions directly from the central registry straight into your source code.",
    backgroundUrl: "/src/assets/benefits/card-3.svg",
    iconUrl: benefitIcon3,
    imageUrl: benefitImage2,
  },
  {
    id: "3",
    title: "404app generate",
    text: "Generate clean boilerplate code for pages, layout templates, APIs, custom hooks, or basic UI components with the 'g' alias.",
    backgroundUrl: "/src/assets/benefits/card-4.svg",
    iconUrl: benefitIcon4,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "4",
    title: "404app theme",
    text: "Instantly swap or update UI theme presets (Dark, Light, Glassmorphism, Developer) to style your application with zero manual CSS tuning.",
    backgroundUrl: "/src/assets/benefits/card-5.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "5",
    title: "404app doctor",
    text: "Run an instant health diagnostic. Validates configuration settings, directories structure, and checks for missing packages.",
    backgroundUrl: "/src/assets/benefits/card-6.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
  },
];

export const socials = [
  {
    id: "0",
    title: "Discord",
    iconUrl: discordBlack,
    url: "https://discord.com",
  },
  {
    id: "1",
    title: "Twitter",
    iconUrl: twitter,
    url: "https://x.com/_sanidhyy",
  },
  {
    id: "2",
    title: "Instagram",
    iconUrl: instagram,
    url: "https://www.instagram.com",
  },
  {
    id: "3",
    title: "Telegram",
    iconUrl: telegram,
    url: "https://telegram.org",
  },
  {
    id: "4",
    title: "Facebook",
    iconUrl: facebook,
    url: "https://www.facebook.com",
  },
];
