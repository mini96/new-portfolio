// Everything the site says lives here. Edit this file to change the content.
// The contact address is the one exception: it comes from PUBLIC_CONTACT_EMAIL (see README).

export const PROFILE = {
  name: "Menelik Asfaw",
  fullName: "Menelik Gedion Asfaw",
  nickname: "Mini",
  jobTitle: "Software Engineer",
  location: "Sydney, Australia",
  headline: "Hi, I’m Menelik. I move data where it needs to be.",
  intro: "I’m a software engineer in Sydney. I build backend APIs and data lakes, and lately I’ve fallen for UX design too.",
  description:
    "Hi, I’m Menelik, a software engineer in Sydney. I build backend APIs, data lakes and Zoho automations, and I care about the people who use them.",
};

// `counter` is the result shown under a project. It counts up to `total` as the 3D scene plays.
export const PROJECTS = [
  {
    id: "lumicare-inventory",
    title: "Bringing a stockroom back to life",
    description:
      "When I picked this project up, it was going nowhere. Now Lumicare has its first inventory processes, running in Zoho Inventory across five legal entities, plus custom syncs I built from Zoho CRM to Zoho Books.",
    meta: ["Project rescue and inventory setup", "Zoho Inventory, CRM and Books", "Lumicare, 2026"],
    counter: { total: 20000, label: "records synced" },
  },
  {
    id: "lead-allocation",
    title: "Every lead deserves a good home",
    description:
      "No lead likes to be left waiting. I built a mid-sized enterprise its own allocation system in Deluge, which introduces every new lead to the right person automatically.",
    meta: ["Custom lead allocation", "Deluge, Zoho CRM", "2021"],
    counter: { total: 8000, label: "leads assigned, and counting" },
  },
  {
    id: "hubspot-zoho",
    title: "Moving house without losing a box",
    description:
      "A client needed all of their data and automation moved from HubSpot to Zoho CRM. I carried everything across with zero downtime and full parity. Not even a teaspoon went missing.",
    meta: ["CRM migration", "HubSpot, Zoho CRM", "2021"],
    counter: { total: 148000, label: "records migrated" },
  },
  {
    id: "zoho-powerbi",
    title: "I got two strangers talking",
    description:
      "Power BI and Zoho CRM don’t naturally speak to each other. I bridged Zoho’s database into a local Power BI environment, and now the dashboards run on live data.",
    meta: ["Reporting bridge", "Power BI, SQL, Zoho CRM", "2021"],
    counter: { total: 1100000, label: "records synced" },
  },
];

export const PROJECTS_LINK = "https://www.linkedin.com/in/menelik-asfaw-226388140/details/projects/";

export const ABOUT = {
  motto: "In God we trust. All others must bring data.",
  text: [
    "I’m Menelik, or Mini for short, which explains all the tiny blocks.",
    "I’ve worked across AWS, backend architecture and data, and that variety is my strength. I like connecting systems, but what I really enjoy is making someone’s working day a little easier.",
  ],
  skills: [
    "JavaScript",
    "TypeScript",
    "Node.js",
    "React",
    "Next.js",
    "Docker",
    "AWS",
    "Statistical analysis",
    "Software design",
  ],
  credentials: [
    { name: "Bachelor of Computer Science", issuer: "Western Sydney University", year: "2020" },
    { name: "Cyber Security Foundation", issuer: "Deloitte Australia, Forage", year: "2025" },
    { name: "Data Analytics Foundation", issuer: "Deloitte Australia, Forage", year: "2025" },
  ],
};

// Oldest first: the 3D staircase climbs one step per role, so keep this at three.
export const EXPERIENCE = [
  {
    role: "IT Business Partner",
    company: "Governance Institute of Australia",
    period: "Aug 2022 to Apr 2023",
    description:
      "I sat between the people with the problems and the technology that could solve them, and made sure they understood each other. Then I helped deliver the fix.",
  },
  {
    role: "Software Engineer",
    company: "Droniq GmbH",
    period: "Apr 2024 to Sep 2024",
    description:
      "I worked on backend integration and tested how data could travel between native apps and Droniq’s systems, to keep drone operations running smoothly. Yes, it’s as fun to say as it sounds.",
  },
  {
    role: "Information Technology Officer",
    company: "Lumicare",
    period: "Feb 2026 to now",
    description:
      "I lead the development of Lumicare’s IT systems. Most days that means Zoho automation and better workflows, so the team can spend less time on admin.",
  },
];

export const CONTACT = {
  title: "This one’s yours.",
  text: "The orange block brought you all the way here, so it’s only fair you get to write on it. I’m a bit of an introvert, but I always reply. Work, code, movies or anime, I’m up for it.",
};

export const LINKEDIN = "https://www.linkedin.com/in/menelik-asfaw-226388140/";

export const SOCIALS = [
  { label: "LinkedIn", href: LINKEDIN },
  { label: "GitHub", href: "https://github.com/mini96" },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/19133858/mini98i" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCCWIWBYbduRYSXN9zcDQ_CQ" },
  { label: "Dev.to", href: "https://dev.to/mini96" },
];
