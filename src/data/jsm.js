// Content for the 3D layout. Real facts only: see PROJECTS in site.js for sources.
import { FiCode, FiMessageCircle, FiPenTool, FiTarget, FiZap, FiLayers } from "react-icons/fi";
import { TbBrandTelegram } from "react-icons/tb";
import { SiFigma, SiNodedotjs, SiPostgresql, SiReact, SiTelegram } from "react-icons/si";
import { PROJECTS, STACK } from "./site";

export const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

// Hero word slider
export const WORDS = [
  { text: "Ideas", icon: FiZap },
  { text: "Bots", icon: TbBrandTelegram },
  { text: "Designs", icon: FiPenTool },
  { text: "Code", icon: FiCode },
];

const toolCount = Object.values(STACK).reduce((n, g) => n + g.length, 0);

// TODO(Solomon): years, projects and clients come from the previous site; confirm them.
export const COUNTERS = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "+", label: "Projects completed" },
  { value: 5, suffix: "+", label: "Happy clients" },
  { value: toolCount, suffix: "", label: "Tools in my daily stack" },
];

export const FEATURES = [
  {
    icon: FiTarget,
    title: "Quality focus",
    desc: "Care for the details, from the database schema to the last pixel on screen.",
  },
  {
    icon: FiMessageCircle,
    title: "Clear communication",
    desc: "Open, simple updates so you always know where your project stands.",
  },
  {
    icon: FiLayers,
    title: "End-to-end ownership",
    desc: "Design, front end, back end, bots and deployment handled by one person.",
  },
];

const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

export const SHOWCASE = {
  main: byId["birrcart"],
  side: [byId["mehal-coffee"], byId["yt-printing"]],
  more: [byId["awtarprop"], byId["influencerhub"], byId["financial-tracker"]],
};

export const EXPERIENCE = [
  {
    title: "Web Developer & Graphic Designer",
    org: "SoloAk (independent)",
    date: "2023 – Present",
    hue: 192,
    initials: "SA",
    summary: "Independent studio work for businesses in Addis Ababa: web apps, Telegram bots and brand sites, designed and built end to end.",
    points: [
      "Design the interface and brand visuals, then build the front end in React or Astro.",
      "Build the APIs and databases behind them with Node.js, Express, PostgreSQL and MongoDB.",
      "Ship client work to production on custom domains, like mehalcoffee.com.",
    ],
  },
  {
    title: "Telegram commerce bot",
    org: "BirrCart",
    date: "2026",
    hue: 160,
    initials: "BC",
    summary: byId["birrcart"].summary,
    points: [
      "Order flow for NFC business cards and design work inside Telegram, built with grammY.",
      "Quotes in ETB, with CBE and Telebirr transfers checked through Verify.ET.",
      "A web admin on TypeScript, Express and PostgreSQL.",
    ],
  },
  {
    title: "QR menu, admin and waiter apps",
    org: "Mehal Coffee",
    date: "2026",
    hue: 55,
    initials: "MC",
    summary: byId["mehal-coffee"].summary,
    points: [
      "Bilingual Amharic and English menu opened from table QR codes.",
      "Private admin and a waiter app for service requests, all installable as PWAs.",
      "React, Vite and Tailwind CSS on the front, Express and PostgreSQL behind.",
    ],
  },
  {
    title: "Brand website",
    org: "YT Printing & Advertising",
    date: "2026",
    hue: 25,
    initials: "YT",
    summary: byId["yt-printing"].summary,
    points: [
      "Motion-led site with a page for each service and a workshop tour.",
      "Built with Astro, TypeScript and GSAP for fast pages and smooth animation.",
    ],
  },
];

// 3D skill tokens
export const SKILLS = [
  { name: "Frontend Developer", tool: "React", icon: SiReact, color: "#61dafb" },
  { name: "Backend Developer", tool: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Bot Developer", tool: "Telegram", icon: SiTelegram, color: "#2aabee" },
  { name: "Database Design", tool: "PostgreSQL", icon: SiPostgresql, color: "#5b8def" },
  { name: "Graphic Designer", tool: "Figma", icon: SiFigma, color: "#f24e1e" },
];
