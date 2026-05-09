export type Profile = {
  name: string;
  role: string;
  location: string;
  summary: string;
  links: {
    github: string;
    linkedin: string;
    email: string;
    cv: string;
  };
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string; // human-readable, e.g. "Jan 2026"
  end: string;   // human-readable, e.g. "present" or "Dec 2025"
  bullets: string[];
};

export type Education = {
  institution: string;
  program: string;
  bullets: string[];
};

export type Skills = {
  languages: string[];
  frameworks: string[];
  tools: string[];
};

export const profile: Profile = {
  name: "Krystof Oliva",
  role: "Full-Stack Software Engineer",
  location: "Prague, Czech Republic",
  summary:
    "Full-stack engineer with 2+ years shipping production web apps, internal tools, and AI integrations across TypeScript, React/Next.js, Python, and PostgreSQL. Currently completing a BS in Computer Science and Artificial Intelligence at CTU.",
  links: {
    github: "https://github.com/krystofoliva",
    linkedin: "https://linkedin.com/in/krystof-oliva",
    email: "krystof.oliva@gmail.com",
    cv: "/krystof-oliva-cv.pdf",
  },
};

export const experience: Experience[] = [
  {
    company: "The Block",
    role: "Full-Stack Software Engineer",
    location: "Remote",
    start: "Jan 2026",
    end: "present",
    bullets: [
      "Deployed production features and bug fixes for a digital assets media and analytics platform serving 2M monthly users.",
      "Implemented a programmatic link management system across a hybrid PHP/WordPress and Vue/Nuxt stack; automated removal of low-authority and broken links, resulting in a 30% improvement in crawl efficiency and SEO ranking.",
      "Created data import scripts to automate content updates, increasing system reliability and reducing manual overhead for a team of researchers.",
    ],
  },
  {
    company: "Access Protocol",
    role: "Full-Stack Software Engineer",
    location: "Remote",
    start: "Mar 2025",
    end: "Dec 2025",
    bullets: [
      "Engineered end-to-end product features using TypeScript, Next.js, and Python, integrating AI-agent systems that automated complex user workflows and increased feature adoption.",
      "Architected secure authentication flows and optimized PostgreSQL/Supabase queries, reducing API latency by 20% and significantly improving system maintainability.",
      "Developed a Solana token launchpad and Web3-native workflows, supporting the deployment of multiple crypto-assets from implementation to production.",
    ],
  },
  {
    company: "Beach Camps Dubai",
    role: "Founder",
    location: "Dubai",
    start: "Oct 2024",
    end: "Feb 2025",
    bullets: [
      "Founded and scaled an international sports venture in Dubai from 0 to 30+ recurring weekly participants within 4 months, with consistent month-over-month growth.",
      "Developed a custom full-stack booking engine and automated registration system, integrating secure third-party payment gateways to streamline customer acquisition.",
      "Led a cross-functional team of 5 — coaches, social media manager, graphic designer — overseeing the project roadmap and end-to-end service delivery.",
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Czech Technical University in Prague",
    program: "BS, Computer Science and Artificial Intelligence",
    bullets: [
      "Thesis: built an LLM-based application using RAG to interpret ICU lung-ventilation data, providing real-time physiological insights for clinical decision support at Vinohrady hospital.",
      "Coursework: Algorithms & Data Structures, Machine Learning, Databases, Operating Systems, Optimization, Discrete Mathematics, Numerical Methods.",
    ],
  },
];

export const skills: Skills = {
  languages: ["TypeScript", "JavaScript", "Python", "PHP", "C", "SQL"],
  frameworks: [
    "React",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Nuxt",
    "Vue",
    "WordPress",
    "SvelteKit",
    "ASP.NET Core",
  ],
  tools: [
    "AWS",
    "Vercel",
    "Supabase",
    "Docker",
    "Orbstack",
    "Git",
    "Claude Code",
    "PostgreSQL",
    "REST APIs",
  ],
};
