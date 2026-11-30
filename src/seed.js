const User = require("./models/User");
const Project = require("./models/Project");
const TechStack = require("./models/TechStack");
const About = require("./models/About");
const Experience = require("./models/Experience");
const Contact = require("./models/Contact");
const Achievement = require("./models/Achievement");
const Section = require("./models/Section");
const { ROLES } = require("./models/User");
const {
  aboutPayload,
  experiencePayload,
  contactPayload,
  sectionPayload,
  achievementPayload,
} = require("./lib/content");
const { copySeedAsset } = require("./lib/uploads");

const PORTFOLIO_PROJECTS = [
  {
    title: "Tunescribers",
    subtitle: "Music Services Platform",
    role: "Full Stack Developer",
    timeline: "2024 – Present",
    description:
      "A centralized music processing platform with complex workflow orchestration, scalable design system, and high-throughput API architecture handling large-scale audio operations.",
    highlights: [
      "Spearheaded centralized state management architecture with Redux Toolkit, building reusable components that orchestrate complex musical processing workflows.",
      "Designed a scalable design system using Shadcn/UI and Tailwind CSS, ensuring consistent, responsive UI across all screens and devices.",
      "Built high-throughput RESTful APIs with Express.js for large-scale audio data operations; deployed cloud-native infrastructure on AWS.",
      "Leveraged Google Analytics 4 for custom event modeling and conversion analysis, driving a 15% improvement in marketing funnel performance.",
    ],
    tags: ["Next.js", "Shadcn/UI", "Redux Toolkit", "AWS", "Express.js"],
    metrics: "15% funnel improvement",
    link: "#",
    featured: true,
  },
  {
    title: "Code Blue",
    subtitle: "Emergency Communications",
    role: "Full Stack Developer",
    timeline: "2020 – 2022",
    description:
      "Real-time device monitoring system with WebSocket-powered live status tracking for emergency communication devices across multiple locations.",
    highlights: [
      "Developed a real-time device monitoring system using WebSocket APIs and React.js, providing live online/offline status for emergency devices across multiple locations.",
      "Engineered robust Node.js APIs and optimized Next.js SSR/CSR strategies, enhancing page performance and user experience by 35%.",
      "Built a real-time notification system for instant device status alerts with multi-server architecture ensuring 99.9% uptime for critical systems.",
    ],
    tags: ["Next.js", "WebSocket APIs", "Node.js", "TypeScript"],
    metrics: "35% faster performance",
    link: "#",
    featured: false,
  },
  {
    title: "West River Academy",
    subtitle: "Global Educational Platform",
    role: "Full Stack Developer",
    timeline: "2020 – 2024",
    description:
      "Migrated legacy systems to a modern React platform spanning 50+ countries. Cloud-native video streaming with micro-frontend architecture and integrated payment processing.",
    highlights: [
      "Orchestrated migration of a legacy FileMaker Pro database to a modern React.js-powered web platform spanning 50+ countries, maintaining absolute data integrity.",
      "Integrated Stripe and PayPal payment gateways, facilitating $100K+ in transaction volume with secure, cross-browser compatible checkout flows.",
      "Architected a cloud-native video streaming platform on AWS with micro-frontend architecture, ensuring reliable, scalable delivery of educational content globally.",
    ],
    tags: ["React.js", "Laravel", "AWS", "Micro Frontends", "Stripe"],
    metrics: "$100K+ transactions",
    link: "#",
    featured: false,
  },
  {
    title: "Easy Tax AI",
    subtitle: "AI-Powered Tax Platform",
    role: "Solo Developer",
    timeline: "Personal Project",
    description:
      "End-to-end AI tax calculation platform with dynamic smart forms, real-time AI chatbot consultation, and automated liability assessment for Indian tax compliance.",
    highlights: [
      "Built an AI-powered tax calculation platform for Indian tax liability assessment featuring dynamic smart forms and automated liability explanations.",
      "Integrated an AI chatbot for real-time consultation, showcasing ability to deliver end-to-end React/Next.js products independently.",
    ],
    tags: ["Next.js", "TypeScript", "AI APIs", "Tailwind CSS", "Vercel"],
    metrics: "Personal Project",
    link: "#",
    featured: false,
  },
];

const ABOUT_CONTENT = {
  eyebrow: "About Me",
  headingPrefix: "Frontend-focused",
  headingAccent: "Full Stack Engineer",
  bio: "I specialize in building scalable, high-performance React.js applications with deep expertise in component architecture, state management, and rendering optimization. I bridge the gap between design and engineering to deliver fast, accessible experiences.",
  stats: [
    { value: "6+", label: "Years Experience" },
    { value: "10K+", label: "Users Served" },
    { value: "40%", label: "Faster Page Loads" },
    { value: "50+", label: "Countries Reached" },
  ],
  skills: [
    { category: "Core", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
    { category: "React Ecosystem", items: ["React.js", "Next.js", "Redux Toolkit", "React Hooks"] },
    { category: "UI Systems", items: ["Tailwind CSS", "Shadcn/UI", "Vue.js", "Responsive Design"] },
    { category: "Backend & APIs", items: ["Node.js", "Express.js", "GraphQL", "WebSocket"] },
    { category: "Cloud & DevOps", items: ["AWS", "Docker", "Jenkins", "Git"] },
    { category: "AI Tools", items: ["LangChain", "Cursor AI", "GitHub Copilot", "Ollama"] },
  ],
};

const EXPERIENCE_ROLES = [
  {
    title: "Associate Software Engineer",
    company: "Rubico",
    period: "2020 — 2022",
    summary:
      "Built scalable, high-performance React.js applications with reusable component systems and Redux Toolkit state management. Collaborated with UX/UI designers to deliver accessible, responsive interfaces and wrote unit and integration tests with Jest to maintain code quality across cross-functional teams.",
    sortOrder: 0,
  },
  {
    title: "Software Engineer",
    company: "Rubico",
    period: "2022 — 2026",
    summary:
      "Led frontend development across high-traffic client products serving 10,000+ active users. Optimized Core Web Vitals through SSR/CSR strategies in Next.js, integrated AI development tools into engineering workflows, and applied OWASP security principles across frontend implementations and RESTful API integrations.",
    sortOrder: 1,
  },
];

const CONTACT_CONTENT = {
  eyebrow: "Get In Touch",
  headingLine1: "Let's build",
  headingLine2: "something",
  headingAccent: "extraordinary.",
  blurb:
    "I'm always open to new opportunities and collaborations. Whether it's a complex React application or a creative engineering challenge — let's connect.",
  email: "rishabhandari01@gmail.com",
  phone: "++1-555-0019",
  linkedinUrl: "https://linkedin.com/in/",
  githubUrl: "https://github.com/",
  location: "Dehradun, India",
  copyrightName: "Risha Gusain",
  resumeUrl: "/Risha_Gusain_Resume.docx",
};

const SECTION_CONTENT = [
  {
    key: "projects",
    eyebrow: "Selected Work",
    heading: "Projects that",
    headingAccent: "matter",
    description:
      "Real-world applications serving thousands of users across industries — from emergency systems to global education platforms.",
  },
  {
    key: "experience",
    eyebrow: "Experience",
    heading: "Where I've made",
    headingAccent: "impact",
    description: "",
  },
  {
    key: "achievements",
    eyebrow: "Recognition",
    heading: "Achie",
    headingAccent: "vements",
    description: "",
  },
];

const ACHIEVEMENTS = [
  {
    title: "AI Hackathon Champion",
    description:
      "Won 1st place in Rubico's DevDerby AI Hackathon — recognised for spirit and innovation in building a high-performance GenAI solution.",
    label: "DevDerby · May 2026",
    imageFile: "cert-hackathon.png",
    accent: "from-[#8b5cf6]/20 to-[#22d3ee]/10",
    border: "hover:border-[#8b5cf6]/40",
    glow: "group-hover:bg-[#8b5cf6]/15",
    sortOrder: 0,
  },
  {
    title: "Technical Excellence Award",
    description:
      "Recognised by Rubico for high-level contributions towards the company's vision with outstanding technical expertise and problem-solving skills.",
    label: "Technical Competency · Jan 2026",
    imageFile: "cert-technical.png",
    accent: "from-[#22d3ee]/20 to-[#f472b6]/10",
    border: "hover:border-[#22d3ee]/40",
    glow: "group-hover:bg-[#22d3ee]/15",
    sortOrder: 1,
  },
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function resolveTechStackIds(names) {
  const ids = [];

  for (const name of names) {
    let tech = await TechStack.findOne({
      project_tech_stack: new RegExp(`^${escapeRegex(name)}$`, "i"),
    });

    if (!tech) {
      tech = await TechStack.create({ project_tech_stack: name });
    }

    ids.push(tech._id);
  }

  return ids;
}

async function seedAdminPortal() {
  // Remove legacy sub-user accounts from earlier schema
  const removed = await User.deleteMany({ role: { $ne: ROLES.ADMIN } });
  if (removed.deletedCount > 0) {
    console.log(`Removed ${removed.deletedCount} non-admin user(s)`);
  }

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@portfolio.local").toLowerCase();

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: "Admin",
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || "Admin@123",
      role: ROLES.ADMIN,
    });
    console.log(`Seeded admin user: ${adminEmail}`);
  }

  // Migrate legacy project docs (owner/tech from older schema)
  const legacyProjects = await Project.collection.find({
    $or: [{ owner: { $exists: true } }, { tech: { $exists: true } }],
  }).toArray();

  for (const doc of legacyProjects) {
    const tags =
      Array.isArray(doc.tags) && doc.tags.length
        ? doc.tags
        : Array.isArray(doc.tech)
          ? doc.tech
          : [];

    await Project.collection.updateOne(
      { _id: doc._id },
      {
        $set: {
          subtitle: doc.subtitle || "",
          role: doc.role || "",
          timeline: doc.timeline || "",
          highlights: Array.isArray(doc.highlights) ? doc.highlights : [],
          tags,
          metrics: doc.metrics || "",
          link: doc.link || "#",
        },
        $unset: { owner: "", tech: "" },
      }
    );
  }

  if (legacyProjects.length > 0) {
    console.log(`Migrated ${legacyProjects.length} legacy project(s)`);
  }

  let seeded = 0;
  // Newest first so public list order matches the homepage array
  const createdAtBase = Date.now();

  for (let i = 0; i < PORTFOLIO_PROJECTS.length; i += 1) {
    const item = PORTFOLIO_PROJECTS[i];
    const payload = {
      title: item.title,
      subtitle: item.subtitle,
      role: item.role,
      timeline: item.timeline,
      description: item.description,
      highlights: item.highlights,
      metrics: item.metrics,
      link: item.link,
      featured: item.featured,
      tech_stack: await resolveTechStackIds(item.tags),
      createdAt: new Date(createdAtBase - i * 1000),
    };

    let existing = await Project.findOne({
      title: new RegExp(`^${escapeRegex(item.title)}$`, "i"),
    });
    if (!existing) {
      existing = await Project.findOne({
        title: new RegExp(`^${escapeRegex(item.title)}\\b`, "i"),
      });
    }

    if (existing) {
      await Project.collection.updateOne(
        { _id: existing._id },
        { $set: { ...payload, updatedAt: new Date() } }
      );
    } else {
      await Project.create(payload);
      seeded += 1;
    }
  }

  if (seeded > 0) {
    console.log(`Seeded ${seeded} portfolio project(s)`);
  }

  const existingAbout = await About.findOne({ key: "about" });
  if (!existingAbout) {
    await About.create({ key: "about", ...aboutPayload(ABOUT_CONTENT) });
    console.log("Seeded about content");
  }

  let seededRoles = 0;
  for (const role of EXPERIENCE_ROLES) {
    const existingRole = await Experience.findOne({
      title: new RegExp(`^${escapeRegex(role.title)}$`, "i"),
      company: new RegExp(`^${escapeRegex(role.company)}$`, "i"),
    });
    if (existingRole) {
      await Experience.findByIdAndUpdate(existingRole._id, experiencePayload(role));
    } else {
      await Experience.create(experiencePayload(role));
      seededRoles += 1;
    }
  }
  if (seededRoles > 0) {
    console.log(`Seeded ${seededRoles} experience role(s)`);
  }

  const existingContact = await Contact.findOne({ key: "contact" });
  if (!existingContact) {
    await Contact.create({ key: "contact", ...contactPayload(CONTACT_CONTENT) });
    console.log("Seeded contact content");
  } else if (!existingContact.resumeUrl) {
    existingContact.resumeUrl = CONTACT_CONTENT.resumeUrl;
    await existingContact.save();
  }

  for (const item of SECTION_CONTENT) {
    const existingSection = await Section.findOne({ key: item.key });
    if (!existingSection) {
      await Section.create({ key: item.key, ...sectionPayload(item) });
      console.log(`Seeded ${item.key} section`);
    }
  }

  let seededAchievements = 0;
  for (const item of ACHIEVEMENTS) {
    const image = copySeedAsset(item.imageFile);
    const existing = await Achievement.findOne({
      title: new RegExp(`^${escapeRegex(item.title)}$`, "i"),
    });
    const payload = achievementPayload({
      title: item.title,
      description: item.description,
      label: item.label,
      image,
      accent: item.accent,
      border: item.border,
      glow: item.glow,
      sortOrder: item.sortOrder,
    });
    if (existing) {
      if (!existing.image) {
        await Achievement.findByIdAndUpdate(existing._id, payload);
      }
    } else {
      await Achievement.create(payload);
      seededAchievements += 1;
    }
  }
  if (seededAchievements > 0) {
    console.log(`Seeded ${seededAchievements} achievement(s)`);
  }

  return { admin };
}

module.exports = { seedAdminPortal };
