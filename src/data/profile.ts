// All site content lives here. Edit this file to update the portfolio.

export type Discipline = "data" | "development" | "design";

export const profile = {
  name: "Abhijith Sankar",
  role: "Data Analyst",
  location: "Berlin, Germany",
  email: "abhijithsankar96@gmail.com",
  linkedin: "https://www.linkedin.com/in/abhijith-sankar-81a21924a/",
  github: "https://github.com/abh1san",
  behance: "https://www.behance.net/abhijithsankar",
  intro:
    "Data analyst in Berlin. I came to data from UI/UX design and full-stack development, so I care about what the numbers mean and about how people will read them.",
  summary: [
    "I completed an MSc in Data Analytics at the Berlin School of Business and Innovation in 2026. Before that I designed interfaces at LoopZero Enterprises and built MERN-stack applications at Luminar Technolab.",
    "That mix shapes how I work with data: I start from the question someone actually needs answered, model the data so it stays reliable, and present the result in a form people can act on without a walkthrough.",
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "German", level: "A2" },
    { name: "Malayalam", level: "Native" },
  ],
};

export const disciplines: Record<
  Discipline,
  { label: string; skills: string[]; icons: string[] }
> = {
  data: {
    label: "Data",
    skills: ["Python (pandas)", "SQL", "Power BI", "Excel", "Data visualization", "Generative AI"],
    icons: ["python", "sql", "power-bi", "xlsx"],
  },
  development: {
    label: "Development",
    skills: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Angular", "Node.js", "Express", "MongoDB", "Git"],
    icons: ["javascript", "react", "nodejs", "mongodb", "git"],
  },
  design: {
    label: "Design",
    skills: ["Figma", "Sketch", "Photoshop", "User research", "Prototyping"],
    icons: ["figma", "sketch", "photoshop"],
  },
};

export const experience: {
  role: string;
  company: string;
  start: string;
  end: string;
  discipline: Discipline;
  headline: string;
  summary: string;
  tools: { icon: string; name: string }[];
  points: string[];
}[] = [
  {
    role: "UI/UX Designer",
    company: "LoopZero Enterprises",
    start: "Sep 2023",
    end: "Jan 2024",
    discipline: "design",
    headline: "Designed interfaces at LoopZero Enterprises",
    summary:
      "Ran user research, then turned the findings into high-fidelity mockups and interactive prototypes ready for developer handoff.",
    tools: [
      { icon: "figma", name: "Figma" },
      { icon: "sketch", name: "Sketch" },
      { icon: "photoshop", name: "Photoshop" },
    ],
    points: [
      "Ran user research to analyse audience behaviour and pain points, and turned the findings into design decisions.",
      "Designed high-fidelity mockups and interactive prototypes in Figma and Sketch, from concept to developer handoff.",
      "Built interactive UI elements that improved usability and engagement.",
      "Kept designs consistent with brand guidelines and business objectives.",
    ],
  },
  {
    role: "MERN Stack Developer Intern",
    company: "Luminar Technolab",
    start: "Jul 2022",
    end: "Jan 2023",
    discipline: "development",
    headline: "Built web apps at Luminar Technolab",
    summary:
      "Designed MongoDB schemas and built REST APIs in Node.js and Express behind responsive JavaScript interfaces.",
    tools: [
      { icon: "mongodb", name: "MongoDB" },
      { icon: "nodejs", name: "Node.js" },
      { icon: "javascript", name: "JavaScript" },
      { icon: "git", name: "Git" },
    ],
    points: [
      "Designed MongoDB schemas for efficient data storage and retrieval.",
      "Built REST APIs and server-side logic with Node.js and Express.",
      "Developed responsive interfaces with HTML, CSS and JavaScript.",
      "Managed code with Git and debugged issues across the stack.",
    ],
  },
];

export const education = [
  {
    degree: "MSc Data Analytics",
    school: "Berlin School of Business and Innovation (BSBI)",
    start: "Sep 2024",
    end: "Sep 2026",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "Yeldo Mar Baselios College",
    start: "2019",
    end: "2022",
  },
];

// A project with an image gets a full-width tile. Placeholders: replace each with a real
// project (title, what you found, tools, link) and set placeholder: false.
// kind picks the little chart on the card: analysis = bars, dashboard = line, cleaning = cell grid.
export const projects: {
  kind: "website" | "analysis" | "dashboard" | "cleaning";
  title: string;
  description: string;
  tools: { icon: string; name: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  link?: string;
  caseStudy?: string;
  placeholder: boolean;
}[] = [
  {
    kind: "website",
    title: "Mindshell: a quiet website for a psychologist",
    description:
      "I designed and built this website for an online psychology practice. Visitors can learn what a session is like and book one without having to explain why.",
    tools: [
      { icon: "nextjs-icon", name: "Next.js" },
      { icon: "tailwindcss-icon", name: "Tailwind CSS" },
    ],
    image: {
      src: "/assets/projects/mindshell.webp",
      alt: "Mindshell home page: the heading “A quiet place to talk things through” beside a photo of a table with flowers by an open window",
      width: 1440,
      height: 870,
    },
    link: "https://mindshell.co.in",
    caseStudy: "https://www.behance.net/gallery/260444281/Mindshell-a-quiet-website-for-a-psychologist",
    placeholder: false,
  },
  {
    kind: "analysis",
    title: "Analysis project title",
    description: "The question you asked, the dataset you used and the main finding, in one or two sentences.",
    tools: [
      { icon: "python", name: "Python" },
      { icon: "sql", name: "SQL" },
    ],
    placeholder: true,
  },
  {
    kind: "dashboard",
    title: "Dashboard project title",
    description: "Who the dashboard is for, what it tracks and which decision it helps them make.",
    tools: [
      { icon: "power-bi", name: "Power BI" },
      { icon: "xlsx", name: "Excel" },
    ],
    placeholder: true,
  },
  {
    kind: "cleaning",
    title: "Data cleaning or modelling project title",
    description: "What the raw data looked like, how you cleaned or modelled it and what it made possible.",
    tools: [
      { icon: "python", name: "Python" },
      { icon: "xlsx", name: "Excel" },
    ],
    placeholder: true,
  },
];
