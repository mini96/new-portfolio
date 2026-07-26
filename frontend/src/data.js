// Portfolio content for Menelik Gedion Asfaw ("Mini")

// Editorial black & white photographic assets
const U = (id, params) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&${params}`;

export const IMAGES = {
  heroPlates: [
    { src: U("photo-1533980651624-64b4e0345625", "w=760&h=1140"), fig: "Fig. 01", tag: "Stillness" },
    { src: U("photo-1647242532745-8bc42cb48a7f", "w=760&h=1140"), fig: "Fig. 02", tag: "Structure" },
    { src: U("photo-1527576539890-dfa815648363", "w=760&h=1140"), fig: "Fig. 03", tag: "Scale" },
  ],
  about: { src: U("photo-1574426414661-32be23a9b6c5", "w=1100&h=1300"), fig: "Fig. 04", tag: "At the desk" },
  contact: { src: U("photo-1522455155205-fde373f6216c", "w=1200&h=900"), fig: "Fig. 08", tag: "Open invitation" },
};

export const PROFILE = {
  name: "Menelik Gedion Asfaw",
  shortName: "Mini",
  firstName: "Menelik",
  lastName: "Asfaw",
  roles: ["Software Engineer", "Data Lakes", "UX Explorer"],
  motto: "In God we trust — all others must bring data.",
  location: "Rooty Hill, Sydney · Australia",
  email: "menilik98@gmail.com",
  bio: "I'm a software engineer who loves building backend APIs and data lakes. Lately I've also been exploring the exciting world of UX design.",
  about:
    "Oh, you made it here? Welcome. I'm Menelik Gedion Asfaw — or Mini for short. A progress-focused engineer with experience across AWS, backend architecture and data. My variety is my strength: I connect systems, move data where it needs to be, and shape the experience around it.",
};

export const CHAPTERS = {
  about: "01",
  skills: "02",
  work: "03",
  experience: "04",
  contact: "05",
};

export const SKILLS = [
  { name: "JavaScript", note: "ES6+" },
  { name: "TypeScript", note: "Typed at scale" },
  { name: "Node.js", note: "Backend APIs" },
  { name: "React", note: "Interfaces" },
  { name: "Next.js", note: "SSR / SSG" },
  { name: "Docker", note: "Containers" },
  { name: "AWS", note: "Cloud" },
  { name: "Statistical Analysis", note: "Data" },
  { name: "Software Design", note: "Architecture" },
];

export const PROJECTS = [
  {
    id: "lead-allocation",
    title: "Custom Lead Allocation",
    year: "2021",
    stack: "Deluge · Zoho CRM",
    description:
      "A mid-sized enterprise sought a bespoke lead allocation system built on Deluge — routing every new lead to the right owner automatically.",
    image:
      "https://images.unsplash.com/photo-1529465230221-a0d10e46fcbb?auto=format&fit=crop&q=80&w=1400&h=900",
    link: "https://www.linkedin.com/in/menelik-asfaw-226388140/details/projects/",
  },
  {
    id: "hubspot-zoho",
    title: "Hubspot → Zoho CRM Migration",
    year: "2021",
    stack: "Zoho · Hubspot",
    description:
      "A client required all of their data and automation migrated from Hubspot to Zoho CRM — cleanly, with zero downtime and full parity.",
    image:
      "https://images.unsplash.com/photo-1484557052118-f32bd25b45b5?auto=format&fit=crop&q=80&w=1400&h=900",
    link: "https://www.linkedin.com/in/menelik-asfaw-226388140/details/projects/",
  },
  {
    id: "zoho-powerbi",
    title: "Zoho CRM × Power BI",
    year: "2021",
    stack: "Power BI · SQL",
    description:
      "Power BI visualizes data for decisions but lacks native Zoho CRM integration. I bridged Zoho's DB into a local Power BI environment for live dashboards.",
    image:
      "https://images.unsplash.com/photo-1561552970-8012d5352355?auto=format&fit=crop&q=80&w=1400&h=900",
    link: "https://www.linkedin.com/in/menelik-asfaw-226388140/details/projects/",
  },
];

export const EXPERIENCE = [
  {
    role: "Information Technology Officer",
    company: "Lumicare",
    period: "Feb 2026 — Present",
    description:
      "Lead the development and optimisation of Lumicare's IT systems with a focus on Zoho automation, workflow design and operational efficiency.",
  },
  {
    role: "Software Engineer",
    company: "Droniq GmbH",
    period: "Apr 2024 — Sep 2024",
    description:
      "Backend integration and feasibility testing of data transfer between native apps and Droniq's systems — streamlining drone operations.",
  },
  {
    role: "IT Business Partner",
    company: "Governance Institute of Australia",
    period: "Aug 2022 — Apr 2023",
    description:
      "Collaborated with stakeholders to align technology with business objectives, identifying opportunities and delivering innovative solutions.",
  },
];

export const CERTS = [
  { name: "Cyber Security Foundation", issuer: "Deloitte Australia · Forage", year: "2025" },
  { name: "Data Analytics Foundation", issuer: "Deloitte Australia · Forage", year: "2025" },
  { name: "Bachelor of Computer Science", issuer: "Western Sydney University", year: "2020" },
];

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/menelik-asfaw-226388140/" },
  { label: "GitHub", href: "https://github.com/mini96" },
  { label: "StackOverflow", href: "https://stackoverflow.com/users/19133858/mini98i" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCCWIWBYbduRYSXN9zcDQ_CQ" },
  { label: "Dev.to", href: "https://dev.to/mini96" },
];

export const MARQUEE_ITEMS = [
  "IN GOD WE TRUST",
  "ALL OTHERS MUST BRING DATA",
  "BACKEND ARCHITECTURE",
  "UX DESIGN",
  "DATA LAKES",
  "AWS",
];
