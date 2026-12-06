export const EMAIL = "khavoudom.123@gmail.com";
export const GITHUB = "https://github.com/khavoudom";
export const LINKEDIN = "https://www.linkedin.com/in/oudom-khav-b817bb2a7/";

export type ScreenKind = "trade" | "shop" | "hotel";

export type Project = {
  n: string;
  name: string;
  role: string;
  url: string;
  screen: ScreenKind;
  what: string;
  does: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    n: "01",
    name: "Trading Journal",
    role: "Full-stack developer",
    url: "https://github.com/khavoudom/Trading-journal",
    screen: "trade",
    what: "A full-stack platform for tracking, analysing and improving trading performance. In simple terms: a smart notebook for traders that shows what is making or losing them money.",
    does: [
      "Live stock prices that update by themselves",
      "Interactive charts and portfolio analytics",
      "Risk rules that warn before a big loss",
      "Backtesting: try a strategy on past data before using real money",
      "Separate spaces to keep different accounts apart",
    ],
    tech: ["React", "Express", "TypeScript", "PostgreSQL", "Prisma", "Socket.IO", "Recharts"],
  },
  {
    n: "02",
    name: "Glamour",
    role: "Full-stack developer",
    url: "https://github.com/khavoudom/uc_glamour",
    screen: "shop",
    what: "An online cosmetics store that sells directly to customers, with rewards for loyal shoppers and an AI assistant that gives beauty advice.",
    does: [
      "Product catalogue, cart and checkout",
      "Loyalty tiers from Bronze to Diamond",
      "Subscribe & Save for repeat orders",
      "AI beauty advisor built with the Vercel AI SDK",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Zustand", "Vercel AI SDK"],
  },
  {
    n: "03",
    name: "e-shelter",
    role: "Backend developer",
    url: "https://github.com/khavoudom/e-shelter",
    screen: "hotel",
    what: "A hotel booking platform built with Laravel. Guests reserve rooms online and the hotel team manages every booking in one place.",
    does: [
      "Reservation management for guests and staff",
      "Role-based permissions: each user sees only what they're allowed to",
      "Automatic email notifications",
      "Background jobs so slow tasks don't slow the site down",
    ],
    tech: ["Laravel", "PHP", "PostgreSQL"],
  },
];

export const stack = [
  { title: "Languages", note: "What I write code in", items: ["Python", "TypeScript", "PHP"] },
  { title: "Frontend", note: "The screens people see and use", items: ["React", "Next.js", "Vue", "Nuxt", "Lynx JS"] },
  { title: "Database", note: "Where an app keeps its information", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { title: "Tools", note: "Design, media and everyday work", items: ["Linux", "Git", "Figma", "Photoshop", "After Effects"] },
];
