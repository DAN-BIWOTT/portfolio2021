type PortfolioProject = {
  title: string;
  descriptionSectionsArr: string[];
  techStackArr: string[];
  liveLinkArr: { linkDesc: string; link: string }[];
  ipadPhotoLink?: string;
  iphonePhotoLink?: string;
  githubLink?: string;
  articleLink?: string;
  featured?: boolean;
};

export const allProjectItems: PortfolioProject[] = [
  {
    title: "CKC Induction Platform",
    featured: true,
    descriptionSectionsArr: [
      "A staff induction and operations platform for Cambridge Kids Club, with dedicated staff, playleader, and admin workspaces. It brings together learning modules, evidence submissions, task reviews, practical training schedules, staff availability, and progress reporting.",
      "Recent work adds club-specific tutorial authoring alongside global induction content, account-scoped data access, and practical session editing with revision checks. The platform combines a Next.js frontend with an Express API, PostgreSQL persistence, PDF learning media, and container-based deployment. CKC Assist remains a preview.",
    ],
    techStackArr: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "TanStack Query",
      "Editor.js",
      "Google Cloud Storage",
      "Docker",
      "Caddy",
    ],
    liveLinkArr: [],
  },
  {
    title: "Childcare Workforce Systems",
    featured: true,
    descriptionSectionsArr: [
      "A website for presenting childcare workforce software, with case studies for staff induction and prototypes for recruitment and staff administration.",
      "Built with Next.js and React, the site pairs responsive project pages with anonymised demonstration screenshots and a demo enquiry journey. It distinguishes existing platform workflows from early concepts and future integrations.",
    ],
    techStackArr: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Lucide",
    ],
    liveLinkArr: [
      { linkDesc: "Website", link: "https://childworkforcesystems.co.uk/" },
    ],
  },
  {
    title: "Staff Induction Platform Showcase",
    featured: true,
    descriptionSectionsArr: [
      "An interactive frontend showcase of staff, manager, and admin workflows, using fictional people and records. A guided walkthrough follows tutorial publishing, practical training requests and sign-off, task feedback and resubmission, supervision, and progress exports.",
      "Built with HTML, CSS, and JavaScript, with browser-local persistence and resettable demo data. Role switching is a presentation control; authentication, file storage, AI, and external integrations are not connected. The hosted presentation is private.",
    ],
    techStackArr: [
      "JavaScript",
      "HTML",
      "CSS",
      "localStorage",
      "Node.js",
      "Playwright",
    ],
    liveLinkArr: [],
  },
  {
    title: "Childcare Workforce Prototypes",
    descriptionSectionsArr: [
      "A set of interactive product concepts exploring childcare onboarding, staff administration, recruitment pipelines, compliance tracking, training, and multi-setting workforce oversight.",
      "The prototypes use Next.js, React, and TypeScript to explore role-based navigation and staff-to-manager handoffs. They are frontend demonstrations; integrations, notifications, and AI assistance are simulated or presented as future work.",
    ],
    techStackArr: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Lucide",
    ],
    liveLinkArr: [],
  },
  {
    title: "Lab 004 - Proprietary Capital Systems",
    featured: true,
    articleLink: "/writing/lab-004-proprietary-capital-systems",
    descriptionSectionsArr: [
      "A months-long machine learning research and execution system that extended the ideas behind Arasaka into a complete experimental capital pipeline. I eventually stopped the live experiment after the evidence did not justify continuing it, but the project remains one of my strongest research and systems-engineering case studies.",
      "The project is organized as a modular Python system covering MT5 broker connectivity, data ingestion, cleaning, feature engineering, regime detection, ML-driven model signals, strategy construction, backtesting, risk aggregation, paper execution, loss-guard monitoring, scheduled jobs, logs, and post-run analysis.",
    ],
    techStackArr: ["Python", "MetaTrader5", "scikit-learn", "MQL5"],
    liveLinkArr: [],
  },

  {
    title: "Arasaka Neural Bastion",
    ipadPhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/DAN-BIWOTT.github.io/f2348ea26498324dbbf8012e959e42911c5aa92a/assets/img/arasaka%20home.png",
    iphonePhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/refs/heads/main/src/Assets/arasaka.png?raw=true",
    descriptionSectionsArr: [
      "An ongoing forex and financial machine learning research project focused on developing, evaluating, and refining experimental trading strategies.",
      "The system combines model research, automation scripts, MQL5 integration, and AWS EC2 deployment work. The strategies are experimental and only serve to answer 'why not?' questions I have.",
    ],
    techStackArr: [
      "Laravel",
      "PHP",
      "Python",
      "ONNX",
      "MySQL",
      "Heroku",
      "AWS EC2",
      "MQL5",
    ],
    githubLink: "https://github.com/DAN-BIWOTT/Arasaka-Neural-Bastion",
    liveLinkArr: [
      {
        linkDesc: "Frontend demo version",
        link: "https://arasaka-neural-bastion.onrender.com/",
      },
    ],
  },

  {
    title: "Gym Primer",
    featured: true,
    ipadPhotoLink: "/mockups/projects/gym-primer-dashboard.png",
    iphonePhotoLink: "/mockups/projects/gym-primer-mobile.png",
    descriptionSectionsArr: [
      "A multi-role coaching platform for personal trainers, clients, and platform admins. It supports coach workspaces for client management, workout planning, operations, packages, billing, and payments.",
      "The client side handles workout delivery, logging, habits, check-ins, onboarding, and billing, while the admin area covers coach oversight, accounting, bookkeeping, and monitoring.",
    ],
    techStackArr: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Auth.js",
      "Stripe",
      "Stripe Connect",
      "Resend",
      "Sentry",
    ],
    liveLinkArr: [
      {
        linkDesc: "Website",
        link: "https://www.gymprimer.co.uk/",
      },
    ],
  },

  {
    title: "Finance Dashboard",
    featured: true,
    ipadPhotoLink: "/mockups/projects/finance-dashboard.png",
    iphonePhotoLink: "/mockups/projects/finance-mobile.png",
    descriptionSectionsArr: [
      "A personal finance dashboard with statement imports, bill analysis, paid-bill checklists and uploads, saved budget plans, monthly rollover, and visual reporting.",
      "The app pairs a React 19 frontend with a GraphQL Yoga API and PostgreSQL persistence. It also includes a forex investment analysis workspace and deployment support through a Render blueprint.",
    ],
    techStackArr: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "GraphQL Yoga",
      "PostgreSQL",
      "Recharts",
      "Render",
    ],
    liveLinkArr: [],
  },

  {
    title: "EPOS Intake Prototype",
    descriptionSectionsArr: [
      "A CLI and local desktop workflow for reconciling supplier invoices against an EPOS stock catalog. It parses invoice CSVs, reads photographed invoice images through Windows OCR, normalizes product details, and exports matched, review, and unmatched results.",
      "The desktop UI adds file pickers, CSV previews, review queues, manual mapping approvals, and barcode follow-up for images where OCR cannot recover enough product data.",
    ],
    techStackArr: ["Python", "Windows OCR", "Pillow", "CSV", "Desktop UI"],
    liveLinkArr: [],
  },

  {
    title: "World Integrity Engine",
    descriptionSectionsArr: [
      "A proof of concept for helping authors track rules, facts, timelines, and character knowledge across complex fictional worlds. It explores identifying logical and continuity conflicts while leaving creative decisions to the writer.",
    ],
    techStackArr: ["React", "JavaScript", "Vectors", "Azure AI Foundry"],
    githubLink: "https://github.com/DAN-BIWOTT/World-Integrity-Engine",
    liveLinkArr: [
      {
        linkDesc: "Project overview",
        link: "https://dan-biwott.github.io/pages/world-integrity-engine.html",
      },
    ],
  },

  {
    title: "Design System",
    ipadPhotoLink: "/mockups/ipad/component_library_ipad.png",
    iphonePhotoLink: "/mockups/iphone/component_library_iphone.png",
    descriptionSectionsArr: [
      "This is my personal design system/philosophy based on Atomic Design by Brad Frost. This includes my theme and colour palette (used on this website), component primitives built on top of RadixUI and React Aria, and component composites constructed by integrating multiple primitives.",
    ],
    techStackArr: ["TypeScript", "React", "Tailwind CSS", "Vite"],
    githubLink: "https://github.com/DAN-BIWOTT/portfolio2021/tree/master",
    liveLinkArr: [],
  },

  {
    title: "Imaging Relative to Machine Learning",
    ipadPhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/refs/heads/main/src/Assets/machineImage.png?raw=true",
    iphonePhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/refs/heads/main/src/Assets/machineImageMobile.png?raw=true",
    descriptionSectionsArr: [
      "This is a quick website in which I'm documenting my evaluations of classical machine learning, feature extraction, and deep learning methods for binary image classification (Raccoon vs Rifle) using a curated OpenImages dataset.",
      "This is a curiosity project in which I try to answer the question, 'Could machines have the potential for a more intimate connection with reality than beings of flesh and blood?' ",
      "I'm exploring how computer vision allows machines to gain a better understanding of reality because of all the spectrums it can perceive. Whether that leads to 'deeper' connection to reality than animals is a whole other can of worms.",
    ],
    techStackArr: [
      "Python",
      "Machine Learning",
      "Computer Vision",
      "OpenImages",
    ],
    liveLinkArr: [
      {
        linkDesc: "In-depth",
        link: "https://dan-biwott.github.io/pages/ML-imaging.html",
      },
    ],
  },

  {
    title: "CKC Fifa Tournament",
    ipadPhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/refs/heads/main/src/Assets/ckc.png?raw=true",
    iphonePhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/refs/heads/main/src/Assets/ckc%20mobile.png?raw=true",
    descriptionSectionsArr: [
      "This is a quick website intended to spice things up for the kids over the christmas period.",
      "(This Demo project uses anonymised participant data. Names shown are fictional or modified for demonstration purposes. No personal or identifying information of children is shared.)",
    ],
    techStackArr: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Framer Motion",
    ],
    githubLink: "https://github.com/DAN-BIWOTT/ckc-fifa-2026-next",
    liveLinkArr: [
      {
        linkDesc: "Demo Version",
        link: "https://ckc-fifa-2026-next-migration-zqyc.vercel.app/",
      },
    ],
  },

  {
    title: "University of Nurses",
    ipadPhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/DAN-BIWOTT.github.io/97628efc30789b76ae91c6d571e983a11fc450fd/assets/img/UniversityOfNurses.png",
    iphonePhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/refs/heads/main/src/Assets/UON.png?raw=true",
    descriptionSectionsArr: [
      "A client's Start-up Content Management system demo. Designed and built to accommodate nursing assignments and academic paper purchase.",
    ],
    techStackArr: [
      "React",
      "GraphQL",
      "Firebase",
      "Hasura",
      "Netlify",
      "PostgreSQL",
      "Heroku",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    githubLink: "https://github.com/DAN-BIWOTT/UniversityOfNursing",
    liveLinkArr: [
      {
        linkDesc: "Demo version",
        link: "https://university-of-nursing-4i0x3kopc-dan-biwott.vercel.app/",
      },
    ],
  },

  {
    title: "Unreal Destinations",
    ipadPhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/f55f915136b26309e3fe212e4fa0e0d9aa04fa68/src/Assets/unreal.png?raw=true",
    iphonePhotoLink:
      "https://raw.githubusercontent.com/DAN-BIWOTT/portfolio2021/refs/heads/main/src/Assets/unreal%20mobile.png?raw=true",
    descriptionSectionsArr: [
      "A weekend's worth of design experiments with a test project.",
    ],
    techStackArr: ["React", "GraphQL", "HTML", "CSS", "SCSS", "JavaScript"],
    githubLink: "https://github.com/DAN-BIWOTT/gastby-travel",
    liveLinkArr: [
      {
        linkDesc: "Demo",
        link: "https://gastby-travel-xi.vercel.app/",
      },
    ],
  },
];

export const awardItems = [
  {
    title: "Mastercard Foundation's  Social Entrepreneurship Fund ",
    issuer: "MasterCard Foundation",
    awardUrl:
      "https://mastercardfdn.org/mastercard-foundation-announces-new-fund-to-seed-young-african-leaders-social-ventures/",
    desc: "This fund enables young changemakers to seed and kick-start promising social ventures and community projects, creating economic opportunities for themselves and others.",
  },
  {
    title: "International Merit Scholarship",
    issuer: "Anglia Ruskin University",
    awardUrl:
      "https://www.qut.edu.au/study/fees-and-scholarships/scholarships/international-merit-scholarship",
    desc: "A high achievement scholarship for future international postgraduate students.",
  },
];

// Keep homepage summaries and the complete project catalogue in sync.
export const featuredProjects = allProjectItems
  .filter((project) => project.featured)
  .map((project) => ({
    name: project.title,
    description: project.descriptionSectionsArr[0],
    tags: project.techStackArr,
    websiteLink: project.liveLinkArr[0]?.link,
    articleLink: project.articleLink,
    githubLink: project.githubLink,
  }));

export const currentTechStack = [
  {
    area: "Web applications",
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Radix UI",
    ],
  },
  {
    area: "APIs & data",
    technologies: [
      "Node.js",
      "Express",
      "GraphQL Yoga",
      "Prisma",
      "PostgreSQL",
    ],
  },
  {
    area: "Product & operations",
    technologies: [
      "Auth.js",
      "Stripe Connect",
      "Resend",
      "Sentry",
      "Docker",
      "Caddy",
    ],
  },
  {
    area: "Research & automation",
    technologies: [
      "Python",
      "scikit-learn",
      "MetaTrader5",
      "MQL5",
      "Windows OCR",
    ],
  },
];

export const featuredLinks: { desc: string; url: string }[] = [];

export const galleryPagePhotos = [
  {
    imageName: "ikb-night.jpg",
    size: 16,
  },
  {
    imageName: "moon.jpg",
    size: 80,
  },
  {
    imageName: "ubc-nest-lights.jpg",
    size: 140,
  },
  {
    imageName: "flower.jpg",
    size: 122,
  },
  {
    imageName: "ponderosa.JPG",
    size: 134,
  },
  {
    imageName: "radisson-kigali.jpg",
    size: 188,
  },
  {
    imageName: "winter-lamp.jpg",
    size: 172,
  },
  {
    imageName: "orchard-stairs.jpg",
    size: 186,
  },
  {
    imageName: "kits-beach.jpg",
    size: 291,
  },
  // {
  //   imageName: "east-van.jpg",
  //   size: 135,
  // },
  {
    imageName: "lion-gate-flower.jpg",
    size: 199,
  },
  {
    imageName: "jet.jpg",
    size: 205,
  },
  {
    imageName: "nairobi-westlands.JPG",
    size: 210,
  },
  {
    imageName: "ubc-alumni.JPG",
    size: 213,
  },
  {
    imageName: "clock-tv-room.JPG",
    size: 219,
  },
  {
    imageName: "street-lamp.jpg",
    size: 225,
  },
  {
    imageName: "celebration-of-light.JPG",
    size: 236,
  },
  {
    imageName: "vgh-window.JPG",
    size: 258,
  },
  {
    imageName: "ubc-beach.JPG",
    size: 263,
  },
  {
    imageName: "lion-gate.jpg",
    size: 120,
  },
  {
    imageName: "vpl.JPG",
    size: 271,
  },
  {
    imageName: "gastown.JPG",
    size: 284,
  },
  {
    imageName: "kigali.JPG",
    size: 293,
  },

  {
    imageName: "east-van.jpg",
    size: 135,
  },
  {
    imageName: "siwash-rock.JPG",
    size: 304,
  },
  {
    imageName: "basketball.JPG",
    size: 324,
  },
  {
    imageName: "ship-steering.JPG",
    size: 330,
  },
  {
    imageName: "downtown-van.JPG",
    size: 346,
  },
  {
    imageName: "ubc-chem.JPG",
    size: 354,
  },
  {
    imageName: "downtown-van2.jpg",
    size: 215,
  },
  {
    imageName: "ubc-macmillan.JPG",
    size: 361,
  },
  {
    imageName: "winter-tree.JPG",
    size: 387,
  },
  {
    imageName: "vancouver-letters-art.JPG",
    size: 388,
  },
  {
    imageName: "ocean-trees.JPG",
    size: 429,
  },
  {
    imageName: "home-trees.JPG",
    size: 444,
  },
  {
    imageName: "kicc.JPG",
    size: 479,
  },
  {
    imageName: "purple-flowers.jpg",
    size: 532,
  },
  {
    imageName: "africa-painting.JPG",
    size: 597,
  },
  {
    imageName: "flowers.JPG",
    size: 629,
  },
  {
    imageName: "ubc-residence.jpg",
    size: 678,
  },
  {
    imageName: "snowy-trees.JPG",
    size: 726,
  },
  {
    imageName: "home-farm.JPG",
    size: 730,
  },
  {
    imageName: "ikb.jpg",
    size: 794,
  },
  {
    imageName: "ubc-allard.jpg",
    size: 831,
  },
  {
    imageName: "bluey-ocean.JPG",
    size: 905,
  },
  {
    imageName: "bird-ocean.jpg",
    size: 942,
  },
  {
    imageName: "mountains.JPG",
    size: 943,
  },
  {
    imageName: "snow-trees.jpg",
    size: 1100,
  },
  {
    imageName: "nairobi-national-park.JPG",
    size: 110,
  },
  {
    imageName: "rehani.jpg",
    size: 240,
  },
];

export const galleryPagePhotoUrls = galleryPagePhotos.map(
  (photo) => `/shooting/${photo.imageName}`,
);

export const miscLinks: { desc: string; descUrl: string; url: string }[] = [];

export const readBooks = [
  {
    name: "It's written in the massive stars: The role of stellar physics in the formation of black holes",
    authors: "E. Laplace, F. R. N. Schneider, and Ph. Podsiadlowski",
    finishDate: "06/26",
    link: "https://www.aanda.org/articles/aa/full_html/2025/03/aa51077-24/aa51077-24.html",
  },
  {
    name: "Borophene: A 2D wonder shaping the future of nanotechnology and materials science",
    authors:
      "Raghvendra Kumar Mishra, Jayati Sarkar, Kartikey Verma, Iva Chianella, Saurav Goel, and Hamed Yazdani Nezhad",
    finishDate: "06/26",
    link: "https://www.sciencedirect.com/science/article/pii/S2589965124000412",
  },
  {
    name: "Programming in C, 4th Edition",
    authors: "Stephen G. Kochan",
    finishDate: "05/24",
    link: "https://www.oreilly.com/library/view/programming-in-c/9780132781206/",
  },
  {
    name: "C# For Programmers",
    authors: "Paul Deitel and Harvey Deitel",
    finishDate: "04/24",
    link: "https://deitel.com/c-sharp-6-for-programmers/",
  },
  {
    name: "C++20 For Programmers, An Objects Natural Approach",
    authors: "Paul Deitel and Harvey Deitel",
    finishDate: "01/24",
    link: "https://deitel.com/c-plus-plus-20-for-programmers/",
  },
  {
    name: "Java Foundations: Introduction to Program Design and Data Structures, 5th Edition",
    authors: "John Lewis",
    finishDate: "12/23",
    link: "https://www.pearson.com/en-us/subject-catalog/p/java-foundations-introduction-to-program-design-and-data-structures/P200000003413/9780137518401",
  },
  {
    name: "Java How To Program, Early Objects 11th edition",
    authors: "Paul Deitel and Harvey Deitel",
    finishDate: "10/23",
    link: "https://deitel.com/java-how-to-program-11-e-early-objects-version/",
  },
  {
    name: "Python for Programmers with Introductory AI Case Studies",
    authors: "Paul Deitel and Harvey Deitel",
    finishDate: "09/23",
    link: "https://deitel.com/python-for-programmers-book/",
  },
  {
    name: "Head First Java, 3rd Edition",
    authors: "Kathy Sierra, Bert Bates, and Trisha Gee",
    finishDate: "09/23",
    link: "https://www.oreilly.com/library/view/head-first-java/9781492091646/",
  },
  {
    name: "How Not To Be Wrong - The Power Of Mathematical Thinking",
    authors: "Jordan Ellenberg",
    finishDate: "07/23",
    link: "https://www.jordanellenberg.com/book/how-not-to-be-wrong/",
  },
  {
    name: "A Doll's House",
    authors: "Henrik Ibsen",
    finishDate: "07/23",
    link: "https://en.wikipedia.org/wiki/A_Doll%27s_House",
  },
  {
    name: "The Pearl",
    authors: "John Steinbeck",
    finishDate: "06/23",
    link: "https://en.wikipedia.org/wiki/The_Pearl_(novella)",
  },
  {
    name: "The Caucasian Chalk Circle",
    authors: " Bertolt Brecht",
    finishDate: "06/23",
    link: "https://en.wikipedia.org/wiki/The_Caucasian_Chalk_Circle",
  },
  {
    name: "React Key Concepts",
    authors: "Maximilian Schwarzmüller",
    finishDate: "03/23",
    link: "https://www.packtpub.com/en-gb/product/react-key-concepts-9781803234502?=type=ebook#toc",
  },
  {
    name: "Web Development with Node and Express, 2nd Edition",
    authors: "Ethan Brown",
    finishDate: "03/23",
    link: "https://www.oreilly.com/library/view/web-development-with/9781492053507/",
  },
  {
    name: "Learning React, 2nd Edition",
    authors: "Alex Banks, and Eve Porcello",
    finishDate: "02/23",
    link: "https://www.oreilly.com/library/view/learning-react-2nd/9781492051718/",
  },
  {
    name: "Frankenstein: The 1818 Text",
    authors: "Mary Shelley",
    finishDate: "08/22",
    link: "https://www.penguinrandomhouse.com/books/557081/frankenstein-the-1818-text-by-mary-shelley-introduction-by-charlotte-gordon-editorial-apparatus-by-charles-e-robinson/",
  },
  {
    name: "Things Fall Apart",
    authors: "Chinua Achebe",
    finishDate: "07/22",
    link: "https://www.penguinrandomhouse.ca/books/565351/things-fall-apart-by-chinua-achebe/9780385667838",
  },
  {
    name: "The Secret Agent",
    authors: "Joseph Conrad",
    finishDate: "06/22",
    link: "https://en.wikipedia.org/wiki/The_Secret_Agent",
  },
  {
    name: "The Lean Startup",
    authors: "Eric Ries",
    finishDate: "04/22",
    link: "https://theleanstartup.com/book",
  },
  {
    name: "A Fine Balance",
    authors: "Rohinton Mistry",
    finishDate: "01/22",
    link: "https://www.penguinrandomhouse.ca/books/115368/a-fine-balance-by-rohinton-mistry/9780771060540",
  },
];
