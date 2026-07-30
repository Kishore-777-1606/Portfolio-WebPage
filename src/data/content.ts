import HireReady from "../components/assets/HireReady.png";
import SmartPark from "../components/assets/Smart_Park.png";
import Resort from "../components/assets/Resort.png";
import FloodSense from "../components/assets/FloodSense.png";

export const SITE = {
  LogoName: "KishoreDev",
  name: "Kishore Kumar C",
  role: "Software Developer | Full-Stack Developer",
  email: "kishorecs9080@gmail.com",
  location: "Madurai, TamilNadu.",
  // resumeUrl is imported directly in Contact.tsx — keep data layer clean
  bio: "Final-year Computer Science student passionate about building scalable web applications, intelligent software solutions, and desktop applications. Experienced with React, Spring Boot, Node.js, and currently expanding into Python, Django, and .NET development.",
  socials: {
    github: "https://github.com/Kishore-777-1606",
    linkedin: "https://www.linkedin.com/in/kishore-kumar-714221219/",
    // Update with your actual X/Twitter profile URL when available
    twitter: "",
  },
};

export const ROLES = [
  "A Software Developer",
  "A Full-Stack Developer",
  "Building Scalable Web Apps",
  "Always Learning",
] as const;

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export const EXPERIENCE = [
  {
    id: "exp-1",
    company: "Infosys Springboard",
    role: "Java Full-Stack Intern",
    period: "2026 — Present",
    location: "Virtual",
    description:
      "Working on a Government Grant Disbursement System using Spring Boot, Java, MySQL, and REST APIs while collaborating in an Agile team environment.",
      highlights: [
        "Developing REST APIs using Spring Boot",
        "Designed MySQL database schema and ER diagrams",
        "Collaborated with a 5-member development team",
        "Used Git and Postman for development and testing"
      ],
  },
  {
    id: "exp-2",
    company: "Digitalyte",
    role: "Frontend Intern",
    period: "june 2025 — july 2025",
    location: "Madurai, TamilNadu",
    description:
      "Gained workexperience and skills such as HTML,CSS and JS. Learned to create a website with a responsive",
    highlights: [
      "Built responsive web pages using HTML, CSS, and JavaScript",
      "Implemented interactive UI components with DOM manipulation",        
      "Strengthened frontend fundamentals through hands-on mini projects",
    ],
  },
  {
    id: "exp-3",
    company: "Kevell Corp",
    role: "AI/ML Engineer intern",
    period: "june 2025 — july 2025",
    location: "Madurai, TamilNadu",
    description:
      "Developed a simple billing system for a grocery shop using python, numpy and pandas library",
    highlights: [
      "Developed a grocery billing system using Python, NumPy, and Pandas",
      "Applied data manipulation and analysis techniques on real-world datasets",
      "Strengthened Python programming and machine learning fundamentals",
    ],
  },
] as const;

export const PROJECTS = [
  {
    id: "proj-1",
    title: "HireReady",
    description:
      "A full-stack job application tracking platform that helps users organize applications, monitor progress, and manage their job search through a modern dashboard and secure authentication.",
    image: HireReady,
    alt: "HireReady dashboard showing a job applications list with status tracking and progress overview",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://hire-ready-final-1mhf.vercel.app/",
    repoUrl: "#",
  },
  {
    id: "proj-2",
    title: "FloodSense",
    description:
      "An interactive flood risk visualization platform that presents ward-level flood analysis through maps, dashboards, and data-driven insights for improved disaster awareness.",
    image: FloodSense,
    alt: "FloodSense map dashboard showing ward-level flood risk zones with colour-coded overlays",
    tags: ["React", "Python", "Flask", "Leaflet"],
    liveUrl: "https://flood-sense-frontend-v2.vercel.app/dashboard",
    repoUrl: "#",
  },
  {
    id: "proj-3",
    title: "Smart Parking System",
    description:
      "A responsive web application for discovering, booking, and managing parking spaces with an intuitive interface and real-time booking workflow.",
    image: SmartPark,
    alt: "Smart Parking System showing a parking slot grid with available and booked space indicators",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://smart-parking-system-gules.vercel.app/",
    repoUrl: "#",
  },
  {
    id: "proj-4",
    title: "Resort Website",
    description:
      "A modern responsive resort website featuring immersive layouts, room showcases, destination highlights, and an elegant user experience built with frontend technologies.",
    image: Resort,
    alt: "Resort website homepage showing a hero banner with lush resort surroundings and navigation",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://resort-drab-delta.vercel.app/index.html",
    repoUrl: "#",
  },
] as const;

export const ACHIEVEMENTS = [
  { id: "ach-1", value: 5, suffix: "+", label: "Real-World Projects" },
  { id: "ach-2", value: 100, suffix: "+", label: "DSA Problems" },
  { id: "ach-3", value: 4, suffix: "+", label: "Full-Stack Technologies" },
  { id: "ach-4", value: 2, suffix: "", label: "Industry Internships" },
] as const;

export const MARQUEE_ITEMS = [
  "Java",
  "Spring Boot",
  "React",
  "JavaScript",
  "Node.js",
  "Express.js",
  "Python",
  "Django",
  "C#",
  ".NET",
  "HTML5",
  "CSS3",
  "MySQL",
  "MongoDB",
  "REST APIs",
  "Git",
  "GitHub",
  "Postman",
  "Full-Stack Development",
  "Desktop Applications",
  "Responsive Design",
  "Problem Solving",
  "Data Structures",
] as const;

export const PROFILE_IMAGE =
  "https://images.pexels.com/photos/6964161/pexels-photo-6964161.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";

// ─── Tech Stack ────────────────────────────────────────────────────────────────
export const STACK_CATEGORIES = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
  "Learning",
  "AI",
  "Concepts",
] as const;

export type StackCategory = (typeof STACK_CATEGORIES)[number];

export const STACK = [
  // Languages
  { name: "Java",            category: "Languages" as const, note: "Primary language"  },
  { name: "JavaScript",      category: "Languages" as const, note: "Web scripting"     },
  { name: "C#",              category: "Languages" as const, note: "Desktop & .NET"    },
  { name: "Python",          category: "Languages" as const, note: "AI / scripting"    },
  { name: "C",               category: "Languages" as const, note: "Systems"           },
  // Frontend
  { name: "React",           category: "Frontend"  as const, note: "UI library"        },
  { name: "HTML5",           category: "Frontend"  as const, note: "Markup"            },
  { name: "CSS3",            category: "Frontend"  as const, note: "Styles"            },
  // Backend
  { name: "Spring Boot",     category: "Backend"   as const, note: "Core framework"    },
  { name: "Spring Data JPA", category: "Backend"   as const, note: "ORM layer"         },
  { name: "Hibernate",       category: "Backend"   as const, note: "ORM engine"        },
  { name: "Node.js",         category: "Backend"   as const, note: "JS runtime"        },
  { name: "Express.js",      category: "Backend"   as const, note: "HTTP framework"    },
  { name: "REST APIs",       category: "Backend"   as const, note: "API design"        },
  { name: "JWT Auth",        category: "Backend"   as const, note: "Authentication"    },
  // Database
  { name: "MySQL",           category: "Database"  as const, note: "Relational DB"     },
  { name: "MongoDB",         category: "Database"  as const, note: "NoSQL"             },
  // Tools
  { name: "Git",             category: "Tools"     as const, note: "Version control"   },
  { name: "GitHub",          category: "Tools"     as const, note: "Code hosting"      },
  { name: "Postman",         category: "Tools"     as const, note: "API testing"       },
  { name: "Maven",           category: "Tools"     as const, note: "Build tool"        },
  { name: "IntelliJ IDEA",   category: "Tools"     as const, note: "Java IDE"          },
  { name: "VS Code",         category: "Tools"     as const, note: "Editor"            },
  { name: "MySQL Workbench", category: "Tools"     as const, note: "DB client"         },
  { name: "Vercel",          category: "Tools"     as const, note: "Deployments"       },
  // Learning
  { name: ".NET",            category: "Learning"  as const, note: "Framework"         },
  { name: "Avalonia UI",     category: "Learning"  as const, note: "Cross-platform"    },
  { name: "Dep. Injection",  category: "Learning"  as const, note: "Design pattern"    },
  { name: "Clean Arch.",     category: "Learning"  as const, note: "Architecture"      },
  // AI
  { name: "OpenAI API",      category: "AI"        as const, note: "AI integration"    },
  { name: "AI Integration",  category: "AI"        as const, note: "HireReady"         },
  { name: "Prompt Eng.",     category: "AI"        as const, note: "LLM prompting"     },
  // Concepts
  { name: "OOP",             category: "Concepts"  as const, note: "Design paradigm"   },
  { name: "MVC Arch.",       category: "Concepts"  as const, note: "Pattern"           },
  { name: "Layered Arch.",   category: "Concepts"  as const, note: "Architecture"      },
  { name: "CRUD",            category: "Concepts"  as const, note: "Core ops"          },
  { name: "Auth & Authz.",   category: "Concepts"  as const, note: "Security"          },
  { name: "DB Design",       category: "Concepts"  as const, note: "Schema planning"   },
] as const;
