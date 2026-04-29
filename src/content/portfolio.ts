type SocialLink = {
  label: string;
  href: string;
};

type Project = {
  title: string;
  description: string;
  href?: string;
};

type StackItem = {
  name: string;
  href: string;
  description: string;
};

type ReadItem = {
  title: string;
  href: string;
};

type ActivityPhoto = {
  title: string;
  image: string;
  alt: string;
  objectPosition?: string;
};

export const portfolioContent: {
  siteName: string;
  name: string;
  role: string;
  email: string;
  intro: string;
  bio: string;
  availability: string;
  socials: SocialLink[];
  thingsDone: string[];
  projects: Project[];
  stack: StackItem[];
  reads: ReadItem[];
  activityPhotos: ActivityPhoto[];
} = {
  siteName: "deyemi.com",
  name: "Adeyemi",
  role: "Fullstack engineer",
  email: "contact@adeyemi.dev",
  intro:
    "I build product-focused web experiences with a strong bias for clarity, speed, and useful software.",
  bio: "Fullstack engineer and AI enthusiast. I enjoy turning rough ideas into clean interfaces, reliable systems, and products that feel simple to use.",
  availability:
    "Available for freelance work, product collaborations, and thoughtful engineering teams.",
  socials: [
    { label: "GitHub", href: "https://github.com/adeyemi" },
    { label: "LinkedIn", href: "https://linkedin.com/in/adeyemi" },
    { label: "X", href: "https://twitter.com/adeyemi" },
    { label: "Email", href: "mailto:contact@adeyemi.dev" },
  ],
  thingsDone: [
    "Built and shipped product landing pages, dashboards, and internal tools with modern React stacks.",
    "Worked across frontend, backend, and integrations instead of staying in a single narrow lane.",
    "Focused on maintainable code, performance, and user experience rather than shipping visuals alone.",
    "Used AI-assisted workflows to prototype faster, review code, and improve delivery quality.",
  ],
  projects: [
    {
      title: "Personal portfolio",
      description:
        "An editorial-style personal site designed to present work, thinking, and contact points with clarity.",
      href: "https://adeyemi.dev",
    },
    {
      title: "Product dashboards",
      description:
        "Data-heavy interfaces designed to stay readable, fast, and useful for real operational workflows.",
    },
    {
      title: "AI workflow experiments",
      description:
        "Prototypes exploring assistant-driven UX, automation, and faster ways to move from idea to product.",
    },
    {
      title: "Design system starters",
      description:
        "Reusable UI foundations that help teams ship consistent product interfaces without starting from zero.",
    },
  ],
  stack: [
    {
      name: "Next.js",
      href: "https://nextjs.org",
      description: "My go-to framework for product-oriented web applications.",
    },
    {
      name: "React",
      href: "https://react.dev",
      description: "Still the fastest way for me to shape complex interfaces clearly.",
    },
    {
      name: "TypeScript",
      href: "https://www.typescriptlang.org",
      description: "The baseline for reliable JavaScript at scale.",
    },
    {
      name: "Tailwind CSS",
      href: "https://tailwindcss.com",
      description: "A practical system for moving quickly without losing visual discipline.",
    },
    {
      name: "Python",
      href: "https://www.python.org",
      description: "Useful for automation, data tasks, and AI-adjacent tooling.",
    },
    {
      name: "PostgreSQL",
      href: "https://www.postgresql.org",
      description: "A dependable database whenever product data starts to matter.",
    },
  ],
  reads: [
    {
      title: "The Bitter Lesson",
      href: "http://www.incompleteideas.net/IncIdeas/BitterLesson.html",
    },
    {
      title: "Designing for performance",
      href: "https://web.dev/explore/fast",
    },
    {
      title: "Refactoring UI",
      href: "https://www.refactoringui.com",
    },
  ],
  activityPhotos: [
    {
      title: "building",
      image: "/me.jpeg",
      alt: "Adeyemi working on a product",
      objectPosition: "center 18%",
    },
    {
      title: "thinking",
      image: "/me.jpeg",
      alt: "Adeyemi in a reflective moment",
      objectPosition: "center 28%",
    },
    {
      title: "reading",
      image: "/me.jpeg",
      alt: "Adeyemi reading and learning",
      objectPosition: "center 38%",
    },
    {
      title: "shipping",
      image: "/me.jpeg",
      alt: "Adeyemi focused on shipping work",
      objectPosition: "center 48%",
    },
    {
      title: "creating",
      image: "/me.jpeg",
      alt: "Adeyemi creating something new",
      objectPosition: "center 58%",
    },
    {
      title: "exploring",
      image: "/me.jpeg",
      alt: "Adeyemi exploring ideas and tools",
      objectPosition: "center 68%",
    },
  ],
};
