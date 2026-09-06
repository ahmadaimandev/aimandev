export const SITE_NAME = "AimanDev";
export const SITE_DESCRIPTION = "UI/UX Designer & Full-Stack Developer crafting premium digital products.";
export const EMAIL = "hello@aimandev.vercel.app";
export const PHONE = "+60193608709";
export const ADDRESS = "Wisma MBSA, Persiaran Perbandaran, 40000 Shah Alam, Selangor";
export const SITE_URL = "https://aimandev.vercel.app";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
] as const;

export const SKILLS = {
  techStack: [
    "Next.js",
    "TypeScript",
    "React",
    "Vue 3",
    "Node.js",
    "Tailwind CSS",
    "GraphQL",
    "Framer Motion",
  ],
  design: [
    "Figma",
    "UI Architecture",
    "Design Systems",
    "Interaction Design",
    "Prototyping",
  ],
  devops: [
    "Docker",
    "AWS",
    "GitHub Actions",
    "Vercel",
    "CI/CD",
    "Linux",
    "Nginx",
    "PostgreSQL",
  ],
} as const;

export const EXPERIENCE = [
  {
    role: "Fullstack Developer",
    company: "Majlis Bandaraya Shah Alam",
    period: "May 2025 — Present",
    location: "Shah Alam, Selangor",
    current: true,
  },
  {
    role: "Fullstack Web Developer",
    company: "Hospital Sultan Abdul Aziz Shah",
    period: "Jun 2024 — May 2025",
    location: "Serdang, Selangor",
    current: false,
  },
  {
    role: "OutSystems Developer",
    company: "Lembaga Hasil Dalam Negeri",
    period: "Aug 2022 — Dec 2023",
    location: "Cyberjaya, Selangor",
    current: false,
  },
  {
    role: "Web Developer (Internship)",
    company: "ADTEC Shah Alam",
    period: "Oct 2021 — Mar 2022",
    location: "Shah Alam, Selangor",
    current: false,
  },
] as const;

export const STATS = [
  { number: "50+", label: "Projects Launched" },
] as const;

export const ABOUT_STORY = {
  headline: "My Journey",
  tagline: "About Me",
  paragraphs: [
    "I started my programming journey during my diploma studies, where I discovered a passion for building things on the web. What began as curiosity about how websites work quickly turned into a deep love for crafting digital experiences that make a difference.",
    "Over the years, I've had the privilege of working across diverse environments — from government agencies to hospitals — each shaping my approach to solving problems with technology. My internship at ADTEC Shah Alam gave me my first taste of professional development, and there was no looking back.",
    "Today, as a Fullstack Developer at Majlis Bandaraya Shah Alam, I bring together design thinking and technical expertise to build products that are both beautiful and performant. I believe that great software is born at the intersection of clean code and thoughtful design.",
  ],
};

export const PROCESS_STEPS = [
  {
    title: "Discovery",
    description:
      "Understanding goals, users, and constraints through research and conversation.",
    icon: "Search",
  },
  {
    title: "Design",
    description:
      "Creating wireframes, prototypes, and visual systems in Figma.",
    icon: "Palette",
  },
  {
    title: "Develop",
    description:
      "Building with clean, performant code using modern frameworks.",
    icon: "Code",
  },
  {
    title: "Deploy",
    description:
      "Shipping to production with CI/CD, monitoring, and iteration.",
    icon: "Rocket",
  },
] as const;

export const WORKPLACES = [
  { name: "Majlis Bandaraya Shah Alam", abbr: "MBSA", logo: "/logos/mbsa.svg" },
  { name: "Hospital Sultan Abdul Aziz Shah", abbr: "HSAAS", logo: "/logos/sash.png" },
  { name: "Lembaga Hasil Dalam Negeri", abbr: "LHDN", logo: "/logos/lhdn.png" },
  { name: "ADTEC Shah Alam", abbr: "ADTEC", logo: "/logos/adtec.webp" },
] as const;
