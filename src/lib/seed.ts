// Initial content, taken from the CV, LinkedIn and GitHub. Editable later from /admin.
type SeedItem = {
  section: "experience" | "project" | "achievement";
  title: string;
  subtitle?: string;
  period?: string;
  body?: string;
  tags?: string[];
  link?: string;
  icon?: string;
  sort: number;
};

export const seedItems: SeedItem[] = [
  // ---- experience ----
  { section: "experience", sort: 1, title: "Software Engineer", subtitle: "TechXdoz (Pvt) Ltd · Colombo · Hybrid", period: "Oct 2026 — Present",
    body: "Design, develop and maintain enterprise ERP, HRIS, POS and SFA systems, including financial modules such as Bank Reconciliation.\nIntegrate REST APIs, optimise SQL Server databases and troubleshoot production issues.\nManage IIS application servers, deploy updates, contribute to code reviews and maintain documentation.",
    tags: ["C#", "ASP.NET", ".NET", "SQL Server", "IIS", "REST APIs"] },
  { section: "experience", sort: 2, title: "Software Engineer (Part-time)", subtitle: "Altus Vera · Colombo · Hybrid", period: "Oct 2026 — Present",
    body: "Work on MLOps and cybersecurity-related software engineering tasks.\nContribute to project management and team leadership.",
    tags: ["MLOps", "Cybersecurity", "Project Management"] },
  { section: "experience", sort: 3, title: "Associate Software Engineer", subtitle: "TechXdoz (Pvt) Ltd", period: "Jan 2026 — Oct 2026",
    body: "Built and enhanced ERP, HRIS, POS and SFA modules; developed Bank Reconciliation and other financial features.\nWorked with C#, ASP.NET, .NET, SQL Server, Java Spring Boot, IIS, REST APIs, Git, Azure, AWS and Docker." },
  { section: "experience", sort: 4, title: "Junior Software Engineer", subtitle: "TechXdoz (Pvt) Ltd", period: "Aug 2025 — Jan 2026",
    body: "Delivered new modules and feature updates, developed application logic, APIs and database functions, and supported IIS deployments." },
  { section: "experience", sort: 5, title: "Trainee Business Solution Analyst", subtitle: "eVision Microsystems · Panadura", period: "Aug 2025 — Jan 2026",
    body: "Project management and business process analysis." },
  { section: "experience", sort: 6, title: "Software Engineer Intern", subtitle: "TechXdoz (Pvt) Ltd", period: "Jan 2025 — Jul 2025",
    body: "Contributed to ERP, HRIS, POS and SFA applications — feature implementation, debugging, database tasks, testing and bug fixing." },

  // ---- projects ----
  { section: "project", sort: 1, icon: "🏢", title: "Enterprise ERP Systems", subtitle: "Professional",
    body: "ERP modules for LAUGFS Holdings and CBL Group — enhancements, bug fixes and performance optimisation.", tags: ["C#", "ASP.NET", "SQL Server"] },
  { section: "project", sort: 2, icon: "🛒", title: "POS, SFA & HRIS Systems", subtitle: "Professional",
    body: "Sales, inventory, billing and reporting features for retail POS, plus SFA and HRIS modules with production support.", tags: [".NET", "React Native", "SQLite"] },
  { section: "project", sort: 3, icon: "📊", title: "MySalesMvc", subtitle: "Open source", link: "https://github.com/DeshanDV1003/MySalesMvc",
    body: "ASP.NET Core MVC web app with Identity authentication and MySQL — customer and item CRUD, dashboard analytics and user management.", tags: ["ASP.NET Core MVC", "Identity", "MySQL"] },
  { section: "project", sort: 4, icon: "👥", title: "MySales CRM", subtitle: "Open source", link: "https://github.com/DeshanDV1003/mysales",
    body: "CRM for managing customers with full CRUD — a C# .NET Core API with a Blazor front end in a client–server pattern.", tags: [".NET Core API", "Blazor"] },
  { section: "project", sort: 5, icon: "🔨", title: "Sky Auction System", subtitle: "Open source", link: "https://github.com/DeshanDV1003/Ruin",
    body: "Auction bidding system that handles bids, with database integration and testing.", tags: ["C#", ".NET", "SQL Server", "Swagger"] },
  { section: "project", sort: 6, icon: "📦", title: "Sales & Inventory System", subtitle: "Microservices",
    body: "Spring Boot microservice application with authentication, customer, item and inventory management.", tags: ["Spring Boot", "Hibernate", "Docker", "AWS"] },
  { section: "project", sort: 7, icon: "🎬", title: "DV Movie Finder", subtitle: "Open source", link: "https://github.com/DeshanDV1003/DV-Movie-Finder",
    body: "Neon-themed web app that searches movies via the OMDb API — title, plot, cast, IMDb rating, runtime and poster, with animations.", tags: ["JavaScript", "CSS", "OMDb API"] },
  { section: "project", sort: 8, icon: "🛍️", title: "Perfume E-Commerce App", subtitle: "Open source", link: "https://github.com/DeshanDV1003/DEA-Final.Assignment.-22.2",
    body: "E-commerce application for a perfume brand built with Java technologies.", tags: ["Java", "Servlets", "MySQL"] },

  // ---- achievements ----
  { section: "achievement", sort: 1, icon: "🎓", title: "First Class Honours", period: "2026",
    body: "BSc (Hons) Software Engineering, NSBM Green University — GPA 3.80 / 4.00, conferred at NSBM Convocation 2026." },
  { section: "achievement", sort: 2, icon: "🏆", title: "1st Place · PROBLEM LAB 1.0", period: "2026",
    body: "Won The Tech Rescue Arena with team “The Java Beans”, organised by the CompuVate Association for NSBM's 10th anniversary." },
  { section: "achievement", sort: 3, icon: "👑", title: "President · CompuVate Association", period: "2024 – 2026",
    body: "Led the Faculty of Computing association at NSBM and conducted its Annual General Meeting 2026." },
  { section: "achievement", sort: 4, icon: "⚙️", title: "Chief Technical Lead · SESA", period: "2025 – 2026",
    body: "Software Engineering Students Association, NSBM Green University." },
  { section: "achievement", sort: 5, icon: "📝", title: "Secretary · IEEE Student Branch", period: "2025 – 2026",
    body: "IEEE Student Branch, NSBM Green University." },
  { section: "achievement", sort: 6, icon: "📜", title: "Certifications & events", period: "2025",
    body: "IEEE membership, IEEE SkillShare, CSSL GenZ game development session, Hackathon Hub's Pixels 2 Podium design workshop, and Coursera Business Analysis & Process Management." },
];

export const seedPosts = [
  {
    slug: "hello-world",
    title: "Welcome to my site",
    excerpt: "Why I built this site, and what I'll write about here.",
    content: `I'm Deshan, a Software Engineer at TechXdoz and Altus Vera.

This site is my home on the web. It holds my experience, projects and achievements in one place, and I'll use this blog to share what I learn building enterprise software.

## What to expect

- Notes from building ERP, HRIS, POS and SFA systems
- .NET, SQL Server and cloud deployment tips
- MLOps, cybersecurity and AI agents as I explore them

Thanks for stopping by. If you'd like to work together, use the **contact form** on the home page.`,
  },
];
