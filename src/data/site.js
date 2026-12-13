import { TbBrandTelegram, TbWorld } from "react-icons/tb";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import {
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiInsomnia,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiBootstrap,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

/** Resolve a file in /public against Vite's base path. */
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const RESUME_URL = asset("assets/files/soloak-resume.pdf");
export const EMAIL = "soloasefa6603@gmail.com";
export const PHONE = { display: "+251 966 036 251", href: "tel:+251966036251" };

export const SOCIALS = [
  { id: "telegram", label: "Telegram", handle: "@SoloAk21", icon: TbBrandTelegram, href: "https://t.me/SoloAk21" },
  { id: "linkedin", label: "LinkedIn", handle: "in/soloak", icon: FiLinkedin, href: "https://linkedin.com/in/soloak" },
  { id: "github", label: "GitHub", handle: "SoloAk21", icon: FiGithub, href: "https://github.com/SoloAk21" },
  { id: "website", label: "Website", handle: "soloak.dev", icon: TbWorld, href: "https://soloak.dev" },
];

export const CONTACT_LINKS = [
  { id: "email", label: "Email", handle: EMAIL, icon: FiMail, href: `mailto:${EMAIL}` },
  SOCIALS[0],
  SOCIALS[1],
];

export const NAV = ["about", "stack", "work", "contact"];

// Numbers carried over from the previous site. Only real numbers belong here.
// TODO(Solomon): confirm these are still accurate for 2026.
export const STATS = [
  { id: "years", value: 3, suffix: "+" },
  { id: "projects", value: 10, suffix: "+" },
  { id: "clients", value: 5, suffix: "+" },
];

// Names stay in English in every language.
export const STACK = {
  frontend: [
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "JavaScript", icon: SiJavascript },
    { name: "HTML", icon: SiHtml5 },
    { name: "CSS", icon: SiCss },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Redux", icon: SiRedux },
    { name: "Material UI", icon: SiMui },
    { name: "Bootstrap", icon: SiBootstrap },
  ],
  backend: [
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express.js", icon: SiExpress },
    { name: "Socket.io", icon: SiSocketdotio },
  ],
  database: [
    { name: "MongoDB", icon: SiMongodb },
    { name: "Mongoose", icon: SiMongoose },
  ],
  tools: [
    { name: "Git", icon: SiGit },
    { name: "GitHub", icon: SiGithub },
    { name: "VS Code", icon: VscVscode },
    { name: "Postman", icon: SiPostman },
    { name: "Insomnia", icon: SiInsomnia },
    { name: "Figma", icon: SiFigma },
  ],
};

/**
 * Real projects only, taken from the projects' own READMEs, repos and
 * Vercel/live domains. Anything still unknown is `null` and marked TODO;
 * the UI shows "Link coming soon" instead of inventing a URL.
 * `image`: path under /public (e.g. "assets/images/projects/birrcart.webp").
 * Until a screenshot exists, the card draws a generated cover in the
 * project's `hue` (an OKLCH hue angle).
 * `code` is only set for public repositories.
 */
export const PROJECTS = [
  {
    id: "birrcart",
    name: "BirrCart",
    year: 2026,
    hue: 160,
    summary: {
      en: "A Telegram bot and web admin for NFC business cards and graphic design orders. Customers get quotes in ETB and pay by CBE or Telebirr transfer, checked through Verify.ET.",
      am: "ለNFC የቢዝነስ ካርዶችና ለግራፊክ ዲዛይን ትዕዛዞች የተሠራ የቴሌግራም ቦትና የድር አስተዳደር። ደንበኞች ዋጋ በብር ይቀበላሉ፤ በCBE ወይም በTelebirr ይከፍላሉ፤ ክፍያው በVerify.ET ይረጋገጣል።",
    },
    tags: ["TypeScript", "Node.js", "Express", "grammY", "PostgreSQL"],
    links: { live: null, bot: "https://t.me/BirrCartBot", code: null },
    image: null, // TODO(Solomon): screenshot
  },
  {
    id: "mehal-coffee",
    name: "Mehal Coffee",
    year: 2026,
    hue: 55,
    summary: {
      en: "A bilingual Amharic and English menu that customers open from QR codes at the café, plus a private admin and a waiter app for service requests. All three install as web apps.",
      am: "ደንበኞች በካፌው ውስጥ ካሉ QR ኮዶች የሚከፍቱት የአማርኛና የእንግሊዝኛ ዲጂታል ሜኑ፤ ከግል የአስተዳደር ገጽና ለአገልግሎት ጥያቄዎች ከሚውል የአስተናጋጆች መተግበሪያ ጋር። ሦስቱም እንደ መተግበሪያ ይጫናሉ።",
    },
    tags: ["React", "Vite", "Tailwind CSS", "Express", "PostgreSQL", "PWA"],
    links: { live: "https://mehalcoffee.com", bot: null, code: null },
    image: null, // TODO(Solomon): screenshot
  },
  {
    id: "yt-printing",
    name: "YT Printing & Advertising",
    year: 2026,
    hue: 25,
    summary: {
      en: "A motion-led website for a printing and advertising company in Addis Ababa, with pages for each service, a workshop tour and a contact page.",
      am: "በአዲስ አበባ ለሚገኝ የሕትመትና የማስታወቂያ ድርጅት የተሠራ በእንቅስቃሴ የሚመራ ድረ-ገጽ፤ ለእያንዳንዱ አገልግሎት ገጽ፣ የወርክሾፕ ጉብኝትና የመገኛ ገጽ አለው።",
    },
    tags: ["Astro", "TypeScript", "GSAP"],
    links: { live: "https://ytprinting.soloak.dev", bot: null, code: null },
    image: null, // TODO(Solomon): screenshot
  },
  {
    id: "awtarprop",
    name: "AwtarProp",
    year: 2026,
    hue: 250,
    summary: {
      en: "A property and land marketplace for Ethiopia that runs as a Telegram Mini App and on the web, connecting owners, brokers, agencies, buyers and renters.",
      am: "በቴሌግራም ሚኒ አፕና በድር የሚሠራ የኢትዮጵያ የቤትና የመሬት ገበያ፤ ባለቤቶችን፣ ደላሎችን፣ ኤጀንሲዎችን፣ ገዢዎችንና ተከራዮችን ያገናኛል።",
    },
    tags: ["React", "Vite", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "Telegram Mini App"],
    links: { live: null, bot: null, code: "https://github.com/SoloAk21/awtarprop" },
    image: null, // TODO(Solomon): screenshot, live URL
  },
  {
    id: "influencerhub",
    name: "InfluencerHub",
    year: null,
    hue: 300,
    summary: {
      en: "A platform that connects companies with social media influencers in Ethiopia, with influencer search, real-time messaging, digital agreements and payments through Chapa.",
      am: "ኩባንያዎችን በኢትዮጵያ ካሉ የማኅበራዊ ሚዲያ ኢንፍሉዌንሰሮች ጋር የሚያገናኝ መድረክ፤ ኢንፍሉዌንሰር ፍለጋ፣ የቀጥታ መልእክት፣ ዲጂታል ስምምነቶች እና በChapa የሚፈጸም ክፍያ አለው።",
    },
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "Socket.io", "MongoDB", "Chapa"],
    links: { live: null, bot: null, code: "https://github.com/SoloAk21/InfluencerHub" },
    image: null, // TODO(Solomon): screenshot
  },
  {
    id: "financial-tracker",
    name: "Financial Tracker",
    year: null, // TODO(Solomon)
    hue: 192,
    summary: {
      en: "A personal finance tracker where all of your data stays on your own device.",
      am: "ሁሉም መረጃዎ በራስዎ መሣሪያ ላይ ብቻ የሚቀመጥበት የግል ፋይናንስ መከታተያ መተግበሪያ።",
    },
    tags: [], // TODO(Solomon)
    links: { live: null, bot: null, code: null }, // TODO(Solomon)
    image: null, // TODO(Solomon)
  },
];
