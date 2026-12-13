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
 * Real projects only. Anything still unknown is `null` and marked TODO;
 * the UI shows "Link coming soon" instead of inventing a URL.
 * `image`: path under /public (e.g. "assets/images/projects/birrcart.webp").
 * Until a screenshot exists, the card draws a generated cover in the
 * project's `hue` (an OKLCH hue angle).
 */
export const PROJECTS = [
  {
    id: "birrcart",
    name: "BirrCart",
    year: null, // TODO(Solomon): year
    hue: 160,
    summary: {
      // TODO(Solomon): one-line description of what BirrCart does.
      en: "BirrCart, on the web and as a Telegram bot.",
      am: "BirrCart በድረ-ገጽ እና በቴሌግራም ቦት።",
    },
    tags: [], // TODO(Solomon): tech stack
    links: {
      live: "https://birrcart.soloak.dev", // TODO(Solomon): confirm this is the live URL
      bot: null, // TODO(Solomon): Telegram bot link, e.g. https://t.me/<bot>
      code: null, // TODO(Solomon): GitHub link or leave null if private
    },
    image: null, // TODO(Solomon): screenshot
  },
  {
    id: "influencerhub",
    name: "InfluencerHub",
    year: null, // TODO(Solomon): year
    hue: 300,
    summary: {
      en: "A platform that connects companies with social media influencers in Ethiopia, with influencer search, real-time messaging, digital agreements and payments through Chapa.",
      am: "ኩባንያዎችን በኢትዮጵያ ካሉ የማኅበራዊ ሚዲያ ኢንፍሉዌንሰሮች ጋር የሚያገናኝ መድረክ፤ ኢንፍሉዌንሰር ፍለጋ፣ የቀጥታ መልእክት፣ ዲጂታል ስምምነቶች እና በChapa የሚፈጸም ክፍያ አለው።",
    },
    // From the project's README on GitHub.
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "Socket.io", "MongoDB", "Chapa"],
    links: {
      live: null, // TODO(Solomon): live URL if there is one
      bot: null,
      code: "https://github.com/SoloAk21/InfluencerHub",
    },
    image: null, // TODO(Solomon): screenshot
  },
  {
    id: "mehal-coffee",
    name: "Mehal Coffee",
    year: null, // TODO(Solomon)
    hue: 55,
    summary: {
      // TODO(Solomon): one-line description.
      en: "A project for Mehal Coffee.",
      am: "ለMehal Coffee የተሠራ ፕሮጀክት።",
    },
    tags: [], // TODO(Solomon)
    links: { live: null, bot: null, code: null }, // TODO(Solomon)
    image: null, // TODO(Solomon)
  },
  {
    id: "yt-printing",
    name: "YT Printing & Advertising",
    year: null, // TODO(Solomon)
    hue: 25,
    summary: {
      // TODO(Solomon): one-line description.
      en: "The website for YT Printing & Advertising.",
      am: "ለYT Printing & Advertising የተሠራ ድረ-ገጽ።",
    },
    tags: [], // TODO(Solomon)
    links: { live: null, bot: null, code: null }, // TODO(Solomon)
    image: null, // TODO(Solomon)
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
