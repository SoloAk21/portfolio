export const COPY = {
  meta: {
    title: "Solomon Asefa, Full Stack Developer in Addis Ababa",
    description:
      "Solomon Asefa is a full stack developer and graphic designer in Addis Ababa, Ethiopia, building web apps with React, Node.js, Express and MongoDB.",
  },
  a11y: {
    skip: "Skip to main content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    newTab: "opens in a new tab",
    heroArt: "Particle drawing of an Ethiopian cross pattern",
  },
  nav: {
    home: "Home",
    about: "About",
    stack: "Stack",
    work: "Work",
    contact: "Contact",
  },
  hero: {
    name: "Solomon Asefa",
    role: "Full Stack Developer",
    roles: ["Full stack developer", "Graphic designer", "Bot builder"],
    kicker: "Independent developer building web apps, Telegram bots and brand sites for businesses in Ethiopia.",
    location: "Addis Ababa, Ethiopia",
    intro: "I design and build web apps end to end, from the database schema to the last pixel on screen.",
    hire: "Hire me",
    resume: "Download résumé",
    scroll: "Scroll",
    socials: "Find me on",
  },
  about: {
    mark: "About",
    lead:
      "I'm Solomon, a full stack developer and graphic designer based in Addis Ababa. I take products from a rough idea to a working release: React interfaces on the front, Node.js, Express and MongoDB behind them, and the design work in between.",
    body:
      "I keep communication open and simple, so you always know where your project stands. When I'm not shipping, I'm trying new tools and frameworks to see what belongs in the next build.",
    photoAlt: "Portrait of Solomon Asefa in a navy suit",
    stats: {
      years: "Years of experience",
      projects: "Projects completed",
      clients: "Happy clients",
    },
  },
  stack: {
    mark: "Stack",
    title: "The tools I ship with",
    pause: "Pause motion",
    play: "Play motion",
    groups: {
      frontend: "Frontend",
      backend: "Backend",
      database: "Database",
      tools: "Tools",
    },
  },
  work: {
    mark: "Selected work",
    title: "Things I’ve built",
    intro: "Bots, web apps and brand sites for real businesses. Hover a row for a preview.",
    live: "Live site",
    code: "Source code",
    bot: "Telegram bot",
    soon: "Link coming soon",
    privateCode: "Private repository",
  },
  contact: {
    mark: "Contact",
    title: "Let’s work together",
    intro: "Tell me what you're building and I'll get back to you.",
    name: "Name",
    email: "Email",
    phone: "Phone (optional)",
    message: "Message",
    namePh: "Your name…",
    emailPh: "you@example.com",
    phonePh: "+251 9…",
    messagePh: "A few lines about your project…",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent. I'll get back to you soon.",
    failed: "The message didn't send. Check your connection and try again, or email me directly.",
    notConfigured: "The form isn't connected yet. Please email me directly.",
    errors: {
      name: "Enter your name",
      email: "Enter your email address",
      emailInvalid: "Enter a valid email address, like you@example.com",
      message: "Write a short message",
    },
    direct: "Or reach me directly",
    copy: "Copy email",
    copied: "Copied",
  },
  footer: {
    top: "Back to top",
    time: "Local time in Addis Ababa",
    rights: "All rights reserved.",
    copyright: "© {{year}} Solomon Asefa.",
  },
};


/** Look up a copy string by dotted key, with {{var}} interpolation. */
export function t(key, vars) {
  const value = key.split(".").reduce((o, k) => o?.[k], COPY);
  if (typeof value !== "string" || !vars) return value ?? key;
  return value.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? "");
}
