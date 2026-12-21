type SocialLink = {
  label: string;
  href: string;
};

/** Order here is the order of the project filters. */
export const projectCategories = ["Mobile", "Web", "Backend"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Screenshot = {
  /** Path under /public, e.g. "/projects/blood4all/1.png" */
  src: string;
  alt: string;
};

export type Project = {
  /** URL of the project page: /projects/<slug> */
  slug: string;
  /** Which device frame the screenshots are shown in. */
  platform: "mobile" | "web";
  /** Width / height of the phone screen, e.g. "1080 / 2043". Default "9 / 19.5". */
  screenAspect?: string;
  title: string;
  description: string;
  href?: string;
  stack?: string[];
  categories: ProjectCategory[];
  year: string;
  role?: string;
  featured?: boolean;
  /** Private client code: shows a "Client project" label instead of a link. */
  clientProject?: boolean;
  /** "The problem" paragraph on the project page. */
  problem?: string;
  /** "What I built" bullets on the project page. */
  features?: string[];
  /** Wide 16:9 image shown under the header on the project page. */
  cover?: Screenshot;
  /** Empty = placeholder frames are shown on the project page. */
  screenshots: Screenshot[];
};

export type Experience = {
  role: string;
  company: string;
  companyHref?: string;
  location: string;
  /** e.g. "Jan 2025" */
  start: string;
  /** e.g. "Present" */
  end: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

type StackItem = {
  name: string;
  href?: string;
  description: string;
};

export const portfolioContent: {
  siteName: string;
  name: string;
  /** Full legal name, used for search engines (JSON-LD). */
  fullName: string;
  role: string;
  email: string;
  intro: string;
  bio: string;
  availability: string;
  resumeHref: string;
  socials: SocialLink[];
  experiences: Experience[];
  projects: Project[];
  stack: StackItem[];
} = {
  siteName: "adeyemi.dev",
  name: "Adeyemi",
  fullName: "Wadoud Adeyemi Bouraima",
  role: "Software Engineer · Flutter Developer",
  email: "contact@adeyemi.dev",
  intro:
    "I'm Adeyemi — I build mobile apps and the products around them: Flutter apps, APIs, dashboards and payments, shipped end to end.",
  bio: "Software engineer and Flutter developer from Benin. Mobile apps, APIs, dashboards and payments, shipped end to end.",
  availability:
    "Available for freelance work, product collaborations, and thoughtful engineering teams.",
  resumeHref: "/Wadoud_Bouraima_Flutter_Developer_Resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/devdoud" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/wadoud-boura%C3%AFma-b3893522b/" },
    { label: "X", href: "https://x.com/WadoudBouraima" },
  ],
  experiences: [
    {
      role: "Flutter Mobile Developer",
      company: "BeninRestoo",
      location: "Abomey-Calavi, Benin",
      start: "Jan 2025",
      end: "Present",
      summary: "Food delivery & lifestyle super-app, 10,000+ downloads.",
      highlights: [
        "Develop and ship features for the BeninRestoo Flutter app, downloaded by 10,000+ users across Benin.",
        "Built the \"Achat & Vente\" marketplace module: users buy and sell items directly in the app (Flutter, BLoC, FR/EN).",
        "Built the ticketing system for Majestic Cinema: in-app QR-code tickets plus a scanner app to validate them at the entrance.",
        "Integrated REST APIs, authentication, geolocation and real-time order updates; built a web back-office for menus and products.",
      ],
      stack: ["Flutter", "Dart", "BLoC", "REST APIs", "QR codes"],
    },
    {
      role: "Creator & Lead Developer",
      company: "Blood4All",
      location: "Personal project",
      start: "2023",
      end: "Present",
      summary:
        "Platform connecting doctors, blood banks and donors in Benin: blood search and reservation, stock management and calls for donors.",
      highlights: [
        "Full product: NestJS API, Flutter app, PostgreSQL + PostGIS proximity search, Prisma, Redis, Docker.",
        "Reservations secured by signed QR codes verified at pickup.",
        "CI with GitHub Actions: lint, build and 74 unit tests on every pull request.",
      ],
      stack: ["NestJS", "Flutter", "PostGIS", "Prisma", "GitHub Actions"],
    },
    {
      role: "Full Stack & Mobile Developer",
      company: "Freelance",
      location: "Remote",
      start: "2023",
      end: "Present",
      summary:
        "End-to-end products (mobile app + API + admin dashboard) for clients in Benin and West Africa.",
      highlights: [
        "Noli — video streaming platform: Flutter app, NestJS API, admin dashboard, KKiaPay Mobile Money payments.",
        "Osho — made-to-measure fashion platform: Flutter apps for customers and tailors, FastAPI, Supabase, Stripe payments.",
        "Agbajowo — online savings group (tontine) platform: backend API for members, contributions and payouts.",
      ],
      stack: ["Flutter", "NestJS", "FastAPI", "Supabase", "Stripe", "KKiaPay"],
    },
  ],
  // Screenshots: drop files in public/projects/<slug>/ and list them below, e.g.
  // screenshots: [{ src: "/projects/blood4all/1.png", alt: "Blood bag search map" }]
  projects: [
    {
      slug: "blood4all",
      platform: "mobile",
      title: "Blood4All V2",
      categories: ["Mobile", "Backend"],
      year: "2026",
      featured: true,
      role: "Design, architecture & development",
      description:
        "Connects doctors, blood banks and donors in Benin: find and reserve compatible blood, manage stock and call donors in — with signed QR codes for traceability.",
      href: "https://github.com/devdoud/blood4all_new_version",
      stack: ["NestJS", "Flutter", "PostGIS", "Prisma", "Redis", "Docker"],
      problem:
        "Finding a compatible blood product means checking blood banks one by one, and a bank running short has few ways to reach donors. Blood4All brings the three sides into one app: doctors find and reserve blood, blood banks manage their stock and requests, and donors know when and where their blood is needed.",
      features: [
        "Doctors: search by patient blood group, product and urgency; compatible blood banks sorted by distance with PostgreSQL + PostGIS.",
        "Blood banks: stock by blood group with alert thresholds, an inbox to accept or refuse requests, and a QR scan to release bags at pickup.",
        "Donors: calls from blood banks that need their group, appointment booking, a map of nearby banks, a donation log and a pre-donation questionnaire.",
        "Reservations secured by signed QR codes, verified at pickup for traceability.",
        "Full product: NestJS API, Flutter app with light and dark themes, Prisma, Redis and Docker.",
        "CI with GitHub Actions: lint, build and 74 unit tests on every pull request.",
      ],
      cover: {
        src: "/projects/blood4all/cover.png",
        alt: "Blood4All: donor home, blood bank stock and pre-donation questionnaire on three phones",
      },
      screenshots: [
        {
          src: "/projects/blood4all/20-medecin-recherche.png",
          alt: "Doctor search: patient blood group, product, number of bags and urgency",
        },
        {
          src: "/projects/blood4all/21-medecin-resultats.png",
          alt: "Search results: blood banks with compatible bags, sorted by distance",
        },
        {
          src: "/projects/blood4all/23-medecin-suivi.png",
          alt: "Reservation ready for pickup with a QR code and a time-limited code",
        },
        {
          src: "/projects/blood4all/31-banque-reservations.png",
          alt: "Blood bank inbox: doctors' requests to accept or refuse, by urgency",
        },
        {
          src: "/projects/blood4all/30-banque-tableau.png",
          alt: "Blood bank stock by blood group with low-stock and shortage alerts",
        },
        {
          src: "/projects/blood4all/32-banque-verdict.png",
          alt: "Pickup scan: valid QR code, bags to release, doctor and patient details",
        },
        {
          src: "/projects/blood4all/10-donneur-accueil.png",
          alt: "Donor home: confirmed blood group, eligibility and a blood bank's call for O+",
        },
        {
          src: "/projects/blood4all/13-donneur-alerte.png",
          alt: "Donor answering a blood bank's call by picking a day and time slot",
        },
        {
          src: "/projects/blood4all/14-donneur-carte.png",
          alt: "Map of nearby blood banks with opening hours and booking",
        },
        {
          src: "/projects/blood4all/15-donneur-carnet.png",
          alt: "Donor log: donations, visits and milestones",
        },
        {
          src: "/projects/blood4all/16-questionnaire.png",
          alt: "Pre-donation health questionnaire",
        },
        {
          src: "/projects/blood4all/11-donneur-accueil-sombre.png",
          alt: "Donor home in dark mode",
        },
      ],
    },
    {
      slug: "majestic-cinema",
      platform: "mobile",
      title: "Majestic Cinema ticketing (BeninRestoo)",
      categories: ["Mobile"],
      year: "2025",
      role: "Flutter development",
      description:
        "In-app cinema tickets with QR codes, plus a scanner app for entrance validation.",
      stack: ["Flutter", "Dart", "QR codes"],
      clientProject: true,
      features: [
        "Cinema tickets bought in the BeninRestoo app (10,000+ downloads), delivered as QR codes.",
        "A dedicated scanner app to validate tickets at the entrance.",
      ],
      screenshots: [],
    },
    {
      slug: "noli",
      platform: "mobile",
      title: "Noli",
      categories: ["Mobile", "Backend"],
      year: "2026",
      role: "Full stack & mobile development",
      description:
        "Pay-per-episode video streaming: viewers buy coins with Mobile Money and unlock series one episode at a time.",
      stack: ["Flutter", "NestJS", "KKiaPay"],
      clientProject: true,
      features: [
        "Flutter streaming app: featured series, continue watching, catalogue search, series pages and a video player.",
        "Pay-per-episode model: episodes unlocked with coins one at a time, or a whole series at a discount.",
        "Coin wallet: packs priced in CFA francs, paid by Mobile Money through KKiaPay or by card, with a transaction history and optional auto-unlock of the next episode.",
        "NestJS API and an admin dashboard to manage the platform.",
      ],
      screenAspect: "1080 / 2043",
      screenshots: [
        {
          src: "/projects/noli/02-accueil.png",
          alt: "Home screen with a featured series, genre tabs and Watch / My list buttons",
        },
        {
          src: "/projects/noli/03-accueil-rangees.png",
          alt: "Home rows: continue watching with progress, and recommended series",
        },
        {
          src: "/projects/noli/04-explorer.png",
          alt: "Explore screen: series search and catalogue grid",
        },
        {
          src: "/projects/noli/05-fiche-serie.png",
          alt: "Series page with rating, genres, episodes and an unlock-the-series button",
        },
        {
          src: "/projects/noli/06-episodes-verrouilles.png",
          alt: "Episode list: first episodes free, the next ones locked behind coins",
        },
        {
          src: "/projects/noli/07-deblocage.png",
          alt: "Unlock sheet: pay 2 coins for an episode or 7 coins for the whole series",
        },
        {
          src: "/projects/noli/08-lecteur.png",
          alt: "Video player with seek controls and the season's episode list",
        },
        {
          src: "/projects/noli/09-profil-coins.png",
          alt: "Profile with coin balance, auto-unlock setting and Buy coins button",
        },
        {
          src: "/projects/noli/10-boutique.png",
          alt: "Coin packs priced in CFA francs, paid by Mobile Money or card",
        },
        {
          src: "/projects/noli/11-historique.png",
          alt: "Coin history: purchases and unlocked episodes with running balance",
        },
      ],
    },
    {
      slug: "osho",
      platform: "mobile",
      title: "Osho",
      categories: ["Mobile", "Backend"],
      year: "2026",
      role: "Full stack & mobile development",
      description: "Made-to-measure fashion platform connecting customers and tailors.",
      stack: ["Flutter", "FastAPI", "Supabase", "Stripe"],
      clientProject: true,
      features: [
        "Two Flutter apps: one for customers, one for tailors.",
        "FastAPI backend with Supabase.",
        "Card payments with Stripe.",
      ],
      screenshots: [],
    },
    {
      slug: "agroshop",
      platform: "web",
      title: "AgroShop",
      categories: ["Web"],
      year: "2025",
      description: "Marketplace for farmers and artisans with Mobile Money payments.",
      stack: ["React", "Redux", "Tailwind", "FedaPay"],
      href: "https://github.com/devdoud/agroshop",
      features: ["Mobile Money payments through FedaPay."],
      screenshots: [],
    },
    {
      slug: "tcheke",
      platform: "mobile",
      title: "Tchéké",
      categories: ["Mobile"],
      year: "2025",
      description: "Classifieds app for cars, houses and electronics.",
      stack: ["Flutter", "GetX"],
      href: "https://github.com/devdoud/tcheke",
      screenshots: [],
    },
  ],
  stack: [
    {
      name: "Flutter",
      href: "https://flutter.dev",
      description: "My preferred framework for crafting natively compiled, beautiful mobile applications.",
    },
    {
      name: "Dart",
      href: "https://dart.dev",
      description: "A highly productive, type-safe language optimized for UI development.",
    },
    {
      name: "NestJS",
      href: "https://nestjs.com",
      description: "Structured, typed APIs — my default for product backends.",
    },
    {
      name: "TypeScript",
      href: "https://www.typescriptlang.org",
      description: "The baseline for reliable JavaScript at scale.",
    },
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
      name: "PostgreSQL",
      href: "https://www.postgresql.org",
      description: "A dependable database whenever product data starts to matter.",
    },
    {
      name: "Supabase",
      href: "https://supabase.com",
      description: "Auth, Postgres and storage to get a backend running fast.",
    },
    {
      name: "Payments",
      description: "Stripe, KKiaPay and FedaPay — card and Mobile Money payments in production.",
    },
    {
      name: "Python",
      href: "https://www.python.org",
      description: "FastAPI backends and automation.",
    },
  ],
};
