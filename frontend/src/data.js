// Everything the site says lives here. Edit this file to change the content.
// The contact address is the one exception: it comes from PUBLIC_CONTACT_EMAIL (see README).

export const PROFILE = {
  name: "Menelik Asfaw",
  fullName: "Menelik Gedion Asfaw",
  nickname: "Mini",
  jobTitle: "Software Engineer",
  location: "Sydney, Australia",
  headline: "Menelik Asfaw moves data where it needs to be.",
  intro: "Software engineer in Sydney, working across backend APIs, data lakes and, lately, UX design.",
  hint: "This page is built from 4,096 blocks. Follow the orange one.",
  description:
    "Menelik Asfaw is a software engineer in Sydney working across backend APIs, data lakes, Zoho automation and UX design.",
};

// `counter` labels the live number under a project. It counts blocks in the 3D scene.
export const PROJECTS = [
  {
    id: "lead-allocation",
    title: "Every lead finds its owner",
    description:
      "A mid-sized enterprise needed new leads to reach the right person automatically. I built them a custom allocation system in Deluge that routes every new lead to its owner.",
    meta: ["Custom lead allocation", "Deluge, Zoho CRM", "2021"],
    counter: "blocks routed",
  },
  {
    id: "hubspot-zoho",
    title: "HubSpot to Zoho, nothing left behind",
    description:
      "A client wanted all of their data and automation out of HubSpot and into Zoho CRM. It moved across cleanly, with zero downtime and full parity.",
    meta: ["CRM migration", "HubSpot, Zoho CRM", "2021"],
    counter: "blocks migrated",
  },
  {
    id: "zoho-powerbi",
    title: "Zoho CRM, live in Power BI",
    description:
      "Power BI has no native Zoho CRM integration. I bridged Zoho’s database into a local Power BI environment, so decisions get made on live dashboards.",
    meta: ["Reporting bridge", "Power BI, SQL, Zoho CRM", "2021"],
  },
];

export const PROJECTS_LINK = "https://www.linkedin.com/in/menelik-asfaw-226388140/details/projects/";

export const ABOUT = {
  motto: "In God we trust. All others must bring data.",
  text: [
    "I’m Menelik, or Mini for short. I’ve worked across AWS, backend architecture and data, and that variety is my strength.",
    "I connect systems, move data where it needs to be, and shape the experience around it.",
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
      "Worked with stakeholders to line technology up with business objectives, spotting opportunities and delivering the solutions.",
  },
  {
    role: "Software Engineer",
    company: "Droniq GmbH",
    period: "Apr 2024 to Sep 2024",
    description:
      "Backend integration and feasibility testing for data transfer between native apps and Droniq’s systems, streamlining drone operations.",
  },
  {
    role: "Information Technology Officer",
    company: "Lumicare",
    period: "Feb 2026 to now",
    description:
      "Leading the development of Lumicare’s IT systems, with a focus on Zoho automation, workflow design and operational efficiency.",
  },
];

export const CONTACT = {
  title: "This one’s yours.",
  text: "Put something on it. I’m somewhat introverted, but I always reply. Coding, work, movies or even anime, I’m up for it.",
};

export const LINKEDIN = "https://www.linkedin.com/in/menelik-asfaw-226388140/";

export const SOCIALS = [
  { label: "LinkedIn", href: LINKEDIN },
  { label: "GitHub", href: "https://github.com/mini96" },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/19133858/mini98i" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCCWIWBYbduRYSXN9zcDQ_CQ" },
  { label: "Dev.to", href: "https://dev.to/mini96" },
];
