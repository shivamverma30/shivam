// ============================================================
//  data.js — All personal data lives here.
// ============================================================

/* ── PERSONAL INFO ── */
export const personal = {
  name: "Shivam Verma",
  shortName: "SV",
  tagline: "MCA Student | Full-Stack & AI Developer",
  intro: "MCA student at MANIT Bhopal with a 9.07 CGPA, building reliable full-stack applications and applied deep learning products. I focus on secure architecture, clean APIs, and production-ready delivery.",
  location: "Bhopal, Madhya Pradesh, India",
  email: "shivam3006.nitb@gmail.com",
  phone: "+91 9696734218",
  resumeLink: "https://drive.google.com/file/d/1mO14YDQu3hhDQ-mDkN_lfcAuGiZZM-cm/view?usp=drive_link",
  availableForWork: true,
};

/* ── SOCIAL / CODING PROFILES ── */
export const profiles = {
  github:     "https://github.com/shivamverma30",
  linkedin:   "https://www.linkedin.com/in/shivam9514/",
  leetcode:   "https://leetcode.com/u/sv_5271/",
  hackerrank: "https://www.hackerrank.com/vermashivam30201",
  gfg:        "https://www.geeksforgeeks.org/profile/sv5271",
  codechef:   "",
  twitter:    "",
};

/* ── ABOUT ── */
export const about = {
  bio: [
    "I am an MCA student at MANIT Bhopal with a 9.07 CGPA, focused on building full-stack products and applied deep learning systems.",
    "My work centers on secure authentication, payment workflows, scalable CRUD systems, and cloud deployment across Streamlit, Vercel, and Render.",
  ],
  highlights: [
    { label: "University", value: "MANIT Bhopal"            },
    { label: "CGPA",       value: "9.07 / 10"               },
    { label: "Focus",      value: "Full-Stack + Applied AI" },
    { label: "Status",     value: "Open to Internships"     },
  ],
};

/* ── SKILLS ── */
export const skills = {
  languages: [
    { name: "JavaScript", level: 85, icon: "SiJavascript" },
    { name: "Java",       level: 82, icon: "SiJava"       },
    { name: "Python",     level: 84, icon: "SiPython"     },
    { name: "SQL",        level: 72, icon: "SiMysql"      },
  ],
  frameworks: [
    { name: "React.js",    level: 85, icon: "SiReact"       },
    { name: "Node.js",     level: 82, icon: "SiNodedotjs"   },
    { name: "Express.js",  level: 80, icon: "SiExpress"     },
    { name: "Tailwind CSS",level: 85, icon: "SiTailwindcss" },
    { name: "PyTorch",     level: 82, icon: "SiPytorch"     },
    { name: "Streamlit",   level: 80, icon: "SiStreamlit"   },
    { name: "Mongoose",    level: 78, icon: "SiMongodb"     },
    { name: "Bootstrap",   level: 76, icon: "SiBootstrap"   },
  ],
  tools: [
    { name: "Git",        level: 85, icon: "SiGit"              },
    { name: "GitHub",     level: 88, icon: "SiGithub"           },
    { name: "VS Code",    level: 90, icon: "SiVisualstudiocode" },
    { name: "Postman",    level: 78, icon: "SiPostman"          },
    { name: "Vercel",     level: 80, icon: "SiVercel"           },
    { name: "Razorpay",   level: 78, icon: "SiRazorpay"        },
    { name: "Cloudinary", level: 70, icon: "SiCloudinary"       },
    { name: "MySQL",      level: 72, icon: "SiMysql"            },
    { name: "Render",     level: 75, icon: "SiRender"           },
  ],
  concepts: [
    { name: "REST APIs",           level: 86, icon: "FaServer"         },
    { name: "Authentication",      level: 84, icon: "FaLock"           },
    { name: "CRUD Applications",   level: 90, icon: "FaCode"           },
    { name: "MVC Architecture",    level: 82, icon: "FaProjectDiagram" },
    { name: "Responsive Design",   level: 88, icon: "SiHtml5"          },
    { name: "Payment Integration", level: 78, icon: "SiRazorpay"       },
    { name: "Deep Learning",       level: 82, icon: "FaProjectDiagram" },
  ],
};

/* ── FEATURED PROJECTS ── */
// Flagship work — displayed first with large, visually emphasized cards.
export const featuredProjects = [
  {
    id: 7,
    title: "ROBIN AI — Retrieval-Oriented Bot for Intelligent Navigation",
    description:
      "Built a multi-tenant Retrieval-Augmented Generation platform that turns private PDF knowledge bases into grounded, source-cited answers. It combines document ingestion and semantic search with configurable LLM providers, tenant-isolated retrieval, knowledge-base management, and an embeddable public chat widget.",
    highlights: [
      "PDF ingestion, semantic chunking, and source-cited RAG answers",
      "Jina AI embeddings with tenant-scoped Qdrant vector search",
      "Gemini, Groq, and OpenRouter provider fallback",
      "Embeddable chat widget with English/Hindi voice input and playback",
    ],
    tech: ["Python", "FastAPI", "React", "PostgreSQL", "Jina AI", "Qdrant", "Gemini", "Groq", "OpenRouter"],
    github: "https://github.com/shivamverma30/ROBIN",
    live: "https://robinai2201.vercel.app/",
    gradient: "from-cyan-500 to-blue-600",
    label: "Applied AI · RAG Platform",
  },
  {
    id: 1,
    title: "HemoScan AI — Blood Group Prediction via Fingerprint Analysis",
    description:
      "Engineered a non-invasive AI system to predict all 8 blood groups from fingerprint images using deep learning. Benchmarked CNN, ResNet, EfficientNet, and Vision Transformer architectures; achieved 93.83% test accuracy with Swin Transformer. Shipped a production Streamlit app with automated PDF report generation and SMTP email delivery to patients.",
    highlights: [
      "93.83% test accuracy — Swin Transformer",
      "8 blood group classes, non-invasive prediction",
      "Automated PDF reports with email delivery",
    ],
    tech: ["Python", "PyTorch", "Streamlit", "Swin Transformer", "CNN", "SMTP", "PDF Reports"],
    github: "https://github.com/shivamverma30/AI-Based-Blood-Group-Prediction-Using-Fingerprint-Pattern-Analysis",
    live: "https://hemoscan.streamlit.app/",
    gradient: "from-indigo-500 to-sky-500",
    label: "Applied AI · Deep Learning",
  },
  {
    id: 2,
    title: "GreenCart — Full-Stack E-Commerce Grocery Platform",
    description:
      "Architected a production-grade MERN-stack grocery platform with JWT authentication, role-based access control, real-time inventory management, Cloudinary-powered asset handling, and Razorpay payment integration. Migrated the frontend to React 19 with Vite, reducing initial load time and improving responsiveness by 40%.",
    highlights: [
      "MERN stack with JWT + RBAC auth",
      "Razorpay payments + Cloudinary assets",
      "40% load time improvement after React 19 migration",
    ],
    tech: ["React 19", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Razorpay", "Cloudinary", "JWT"],
    github: "https://github.com/shivamverma30/GREENCART",
    live: "https://greencart-three-iota.vercel.app/",
    gradient: "from-green-500 to-emerald-500",
    label: "Full-Stack · MERN",
  },
];

/* ── OTHER PROJECTS ── */
// Additional projects displayed in a compact secondary grid.
export const otherProjects = [
  {
    id: 3,
    title: "Stayhub — Full-Stack Property Listing Platform",
    description:
      "Scalable Airbnb-style property discovery platform built on MVC architecture. Features Passport.js authentication, Mapbox geocoding, Joi schema validation, and Cloudinary image uploads with secure owner-only listing management.",
    tech: ["Node.js", "Express.js", "MongoDB", "EJS", "Mapbox", "Bootstrap 5", "Passport.js"],
    github: "https://github.com/shivamverma30/Stayhub",
    live: "https://sstayhub.onrender.com/",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: 4,
    title: "SaveKaro — Video Downloader",
    description:
      "Lightweight React + Vite frontend paired with an Express backend that uses yt-dlp for media extraction. Features a paste-and-download UI with backend rate-limiting.",
    tech: ["React", "Vite", "Express.js", "yt-dlp", "Node.js", "Axios"],
    github: "https://github.com/shivamverma30/savekaro-app",
    live: "https://savekaro-sv.vercel.app/",
    gradient: "from-stone-500 to-slate-600",
  },
  {
    id: 5,
    title: "Testify — Online Assessment Platform",
    status: "paused",
    description:
      "Modular online assessment platform designed with a separated frontend, backend, and AI service layer. Architecture and planning phases were completed, covering test workflow design, API contracts, and service boundaries. Development is currently paused due to shifting project priorities. The roadmap remains active and future development is planned as an open-source contribution.",
    tech: ["TypeScript", "JavaScript", "Python", "REST API", "AI Service"],
    github: "https://github.com/shivamverma30/testify-platform",
    live: "",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    id: 6,
    title: "CaraKart — Responsive E-Commerce Frontend",
    description:
      "Multi-page e-commerce frontend built with vanilla HTML, CSS, and JavaScript as a foundational frontend engineering project. Implements product browsing, product detail views, a cart UI, and consistent component layouts across pages. Fully responsive across mobile and desktop. This project helped establish core UI/UX, layout structuring, and responsive design fundamentals early in my development journey.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    github: "https://github.com/shivamverma30/carakart",
    live: "https://shivamverma30.github.io/carakart/",
    gradient: "from-rose-500 to-pink-500",
  },
];

/* ── WORK EXPERIENCE ── */
export const workExperience = [
  {
    id: 1,
    role: "Full-Stack Software Engineer",
    company: "Safwe Energy",
    badge: "Freelance Client Project",
    project: "SolarCompare",
    period: "May 2026 — Present",
    location: "Remote",
    live: "https://www.solarcompare.in/",
    github: "https://github.com/shivamverma30/solarCampare_client",
    tech: [
      "Next.js 16", "React 19", "Node.js", "Express.js",
      "PostgreSQL", "Prisma ORM", "JWT", "Groq AI",
      "Resend", "Vercel", "Railway", "Tailwind CSS",
    ],
    // Shown by default — keep it short and human.
    summary:
      "Safwe Energy needed a platform where solar buyers could find local installers, get quotes, and track their consultation end-to-end. I built and shipped the entire thing — frontend, backend, database, and deployment — working directly with the client from the first requirement to production launch.",
    // Revealed on "Show details" — one sentence each, grouped by area.
    details: [
      {
        area: "Auth & Security",
        text: "Three separate auth flows for Admin, User, and Vendor — each with JWT sessions and 6-digit OTP email verification.",
      },
      {
        area: "Vendor Matching",
        text: "Wrote a geospatial scoring algorithm that ranks approved vendors by pincode, city, and state proximity so buyers get the most relevant installer first.",
      },
      {
        area: "Consultation Workflow",
        text: "10-stage consultation lifecycle with role-specific permissions, forward-only transitions, and automatic notifications to all three parties at each step.",
      },
      {
        area: "AI Assistant",
        text: "Embedded a Groq-powered solar assistant that handles customer questions, persists conversation history, and routes qualified leads to the admin dashboard.",
      },
      {
        area: "Solar Calculator",
        text: "Client-side ROI calculator covering all 29 Indian states — uses local tariff data, PM Surya Ghar subsidy tiers, and property type to estimate payback period and savings.",
      },
      {
        area: "Infra & Deployment",
        text: "Resolved a production email delivery failure caused by IPv6 blocking by migrating from Nodemailer to the Resend SDK — zero downtime.",
      },
    ],
    gradient: "from-amber-400 to-orange-500",
    icon: "⚡",
  },
];

/* ── EDUCATION ── */
export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "MANIT Bhopal",
    fullName: "Maulana Azad National Institute of Technology, Bhopal",
    period: "Aug 2024 — Present",
    grade: "CGPA: 9.07 / 10",
    description:
      "Focused on full-stack development, applied deep learning, and software engineering fundamentals. NIMCET AIR-418, 400+ LeetCode problems solved, and a 5★ Java rating on HackerRank.",
    icon: "🎓",
    color: "from-accent to-blue-400",
  },
  {
    degree: "Bachelor of Science (B.Sc.)",
    institution: "Dr. RMLAU",
    fullName: "Dr. Ram Manohar Lohia Avadh University",
    period: "July 2019 — July 2022",
    grade: "Score: 66.55%",
    description:
      "Built a foundation in mathematics, statistics, and analytical problem solving.",
    icon: "🏛️",
    color: "from-purple-400 to-pink-400",
  },
];

/* ── CODING STATS ── */
export const codingStats = [
  { platform: "LeetCode",   stat: "400+ Problems", color: "#FFA116" },
  { platform: "HackerRank", stat: "5-star Java",   color: "#00EA64" },
  { platform: "NIMCET",     stat: "AIR-418",       color: "#00D4AA" },
];
