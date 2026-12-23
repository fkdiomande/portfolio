import { clsx } from "clsx";
import { useState } from "react";

import airLiquide from "@/assets/companies/air-liquide.svg";
import deltaRm from "@/assets/companies/delta-rm.png";
import engie from "@/assets/companies/engie.svg";
import mata from "@/assets/companies/mata.svg";
import metaLogo from "@/assets/companies/meta.svg";
import ooneex from "@/assets/companies/ooneex.svg";
import wiztrust from "@/assets/companies/wiztrust.png";
import profileImage from "@/assets/franck-diomande.jpeg";
import awsIcon from "@/assets/tech/expertise/aws.svg";
import cassandraIcon from "@/assets/tech/expertise/cassandra.svg";
import dockerIcon from "@/assets/tech/expertise/docker.svg";
import fastApiIcon from "@/assets/tech/expertise/fast-api.svg";
import kubernetesIcon from "@/assets/tech/expertise/kubernetes.svg";
import lancedbIcon from "@/assets/tech/expertise/lancedb.svg";
import langchainIcon from "@/assets/tech/expertise/langchain.svg";
import mongodbIcon from "@/assets/tech/expertise/mongodb.svg";
import nestIcon from "@/assets/tech/expertise/nest.js.svg";
import nodeIcon from "@/assets/tech/expertise/node.js.svg";
import openrouterIcon from "@/assets/tech/expertise/openrouter.svg";
import postgresIcon from "@/assets/tech/expertise/postgres.svg";
import pythonIcon from "@/assets/tech/expertise/python.svg";
import rabbitMqIcon from "@/assets/tech/expertise/rabbit-mq.svg";
import reactIcon from "@/assets/tech/expertise/react.svg";
import redisIcon from "@/assets/tech/expertise/redis.svg";
import tailwindIcon from "@/assets/tech/expertise/tailwindcss.svg";
import terraformIcon from "@/assets/tech/expertise/terraform.svg";
import typescriptIcon from "@/assets/tech/expertise/typescript.svg";
import { Image } from "@/components/ui/image/Image";

const profile = {
  name: "Franck DIOMANDE",
  title: "Lead Full-Stack Web Developer",
  yearsOfExperience: "14+ years",
  summary:
    "Fullstack engineer with 14+ years building production-grade web applications end-to-end. I design, ship, and lead — combining strong front-end craft, resilient back-end architecture, and modern AI/agentic systems. Comfortable owning the stack from React UIs to cloud infrastructure on AWS, and equally at home shaping product direction with stakeholders or mentoring engineers in code review.",
  approach: [
    "Ship small, ship often — value and feedback over big-bang releases.",
    "Design systems first — consistency, accessibility, and long-term maintainability.",
    "Measure before optimizing — profiling, observability, and data-driven decisions.",
    "Mentor by example — code reviews, pair programming, and shared architecture ownership.",
  ],
  contact: {
    email: "fkdiomande@icloud.com",
    website: "fkdiomande.com",
    github: "github.com/fkdiomande",
    linkedin: "linkedin.com/in/fkdiomande",
  },
};

const techCategories = [
  {
    label: "Frontend",
    icons: [
      { icon: typescriptIcon, name: "TypeScript" },
      { icon: reactIcon, name: "React" },
      { icon: tailwindIcon, name: "Tailwind CSS" },
    ],
  },
  {
    label: "Backend",
    icons: [
      { icon: nodeIcon, name: "Node.js" },
      { icon: nestIcon, name: "NestJS" },
      { icon: pythonIcon, name: "Python" },
      { icon: fastApiIcon, name: "FastAPI" },
    ],
  },
  {
    label: "Databases",
    icons: [
      { icon: postgresIcon, name: "PostgreSQL" },
      { icon: mongodbIcon, name: "MongoDB" },
      { icon: cassandraIcon, name: "Cassandra" },
      { icon: redisIcon, name: "Redis" },
      { icon: rabbitMqIcon, name: "RabbitMQ" },
    ],
  },
  {
    label: "DevOps",
    icons: [
      { icon: dockerIcon, name: "Docker" },
      { icon: kubernetesIcon, name: "Kubernetes" },
      { icon: awsIcon, name: "AWS" },
      { icon: terraformIcon, name: "Terraform" },
    ],
  },
  {
    label: "AI & Agent",
    icons: [
      { icon: langchainIcon, name: "LangChain" },
      { icon: lancedbIcon, name: "LanceDB" },
      { icon: openrouterIcon, name: "OpenRouter" },
    ],
  },
];

const companies = [
  {
    logo: metaLogo,
    name: "Meta",
    field: "Social Media",
    description: "Operates Facebook, Instagram, and WhatsApp — social platforms used by billions worldwide.",
    logoClass: "resume-logo-meta",
  },
  {
    logo: engie,
    name: "Engie",
    field: "Energy",
    description:
      "Energy group driving France's energy transition, from renewables and gas networks to energy supply and services.",
    logoClass: "",
  },
  {
    logo: airLiquide,
    name: "Air Liquide",
    field: "Industrial Gases",
    description: "World leader in gases, technologies, and services for industry and healthcare in 70+ countries.",
    logoClass: "",
  },
  {
    logo: mata,
    name: "Mata Capital",
    field: "Real Estate",
    description: "Real estate investment manager with over €1.5bn in assets under management.",
    logoClass: "",
  },
  {
    logo: ooneex,
    name: "Ooneex",
    field: "EdTech",
    description: "Medical study platform that turns lecture notes into smart, exam-ready flashcards.",
    logoClass: "",
  },
  {
    logo: wiztrust,
    name: "Wiztrust",
    field: "Corporate Comms",
    description:
      "PR platform that lets corporate communication teams certify and distribute content on the blockchain.",
    logoClass: "",
  },
  {
    logo: deltaRm,
    name: "Delta RM",
    field: "Risk Management",
    description: "SaaS for enterprise risk, incidents, insurance, and internal control management.",
    logoClass: "",
  },
];

const highlights = [
  { metric: "€2.4B", label: "AUM", detail: "Platform tooling at Mata Capital across France & Germany" },
  { metric: "4M+", label: "Users", detail: "Patient & customer portals at Air Liquide" },
  { metric: "59", label: "Countries", detail: "Covered by Air Liquide multi-region apps" },
  { metric: "80+", label: "Engineers", detail: "International agile team at Facebook" },
  { metric: "70+", label: "Pros served", detail: "Decision-makers using Mata Capital data tools" },
];

const coreSkills = [
  {
    title: "Front-End",
    description: "Performant, accessible, design-system-driven UIs.",
    detail: "React, TypeScript, Tailwind — component libraries, a11y (WCAG), motion, perf budgets.",
  },
  {
    title: "Back-End",
    description: "Robust APIs, secure services, scalable data layers.",
    detail: "Node.js, NestJS, FastAPI — REST, microservices, event-driven patterns, observability.",
  },
  {
    title: "AI & Agent",
    description: "RAG, multi-agent systems, LLM routing & orchestration.",
    detail:
      "LangChain, LangGraph, CrewAI, Temporal, OpenRouter, vector DBs (LanceDB, Pinecone), MCP tool integrations.",
  },
  {
    title: "Dev & Ops",
    description: "Cloud infra, CI/CD, IaC, container orchestration.",
    detail: "AWS, Docker, Kubernetes, Terraform, GitHub Actions — from zero-to-prod pipelines.",
  },
  {
    title: "Leadership",
    description: "Mentoring engineers, code review, technical direction.",
    detail: "Architecture reviews, hiring & onboarding, roadmap alignment with product stakeholders.",
  },
  {
    title: "Design & Tools",
    description: "UX collaboration, product thinking, delivery tooling.",
    detail: "Figma, Sketch — Jira, Notion, Linear — from discovery and specs to release management.",
  },
];

const techStack = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML", "CSS"] },
  { label: "Front-End", items: ["React", "Tailwind CSS"] },
  { label: "Back-End", items: ["Node.js", "NestJS", "FastAPI", "REST APIs", "Microservices"] },
  { label: "Databases", items: ["PostgreSQL", "MongoDB", "Cassandra", "Redis", "RabbitMQ"] },
  { label: "DevOps & Cloud", items: ["Docker", "Kubernetes", "AWS", "Terraform", "GitHub Actions"] },
  {
    label: "AI & Agentic",
    items: [
      "LangChain",
      "LangGraph",
      "CrewAI",
      "Temporal",
      "OpenAI",
      "Anthropic",
      "OpenRouter",
      "LanceDB",
      "Pinecone",
      "RAG",
      "MCP",
      "Claude Code",
      "Codex",
      "Cursor",
    ],
  },
  { label: "Testing", items: ["Jest", "Bun test", "PyTest", "Vitest"] },
];

const softSkills = [
  { name: "Adaptability", detail: "Thrives in fast-changing contexts and evolving requirements." },
  { name: "Collaboration", detail: "Communicates clearly across product, design, and engineering." },
  { name: "Problem-Solving", detail: "Breaks down ambiguity into shipped, measurable outcomes." },
  { name: "Organization", detail: "Plans roadmaps, priorities, and dependencies end-to-end." },
  { name: "Design Thinking", detail: "Combines UX sensitivity with engineering pragmatism." },
];

const languages = [
  { name: "French", level: "Native", proficiency: 100 },
  { name: "English", level: "Fluent", proficiency: 85 },
];

const experiences = [
  {
    company: "Engie",
    position: "Lead Tech",
    period: "Jul 2026 — Nov 2026",
    field: "Energy",
    context: ["Energy transition", "46,000+ employees in France", "Internal AI tooling", "RAG systems"],
    description:
      "Leading player in France's energy transition, active across the entire energy value chain — renewable production, flexibility solutions, local energy infrastructure, gas networks, and energy supply and services.",
    features: [
      "Led the technical team, setting engineering standards and driving code reviews.",
      "Designed and rolled out AI workflows for product builders, developers, and the wider team to accelerate delivery.",
      "Built RAG (Retrieval-Augmented Generation) systems powering internal tools and giving teams grounded access to company knowledge.",
      "Deployed and operated services on AWS with infrastructure as code using Terraform and containerized workloads with Docker.",
    ],
    skills: [
      "Team leadership & code review",
      "AI workflow design for product & engineering teams",
      "RAG systems & knowledge retrieval",
      "Internal tooling for enterprise teams",
      "Cloud infrastructure as code",
    ],
    tech: ["React", "TypeScript", "Python", "Docker", "AWS", "Terraform"],
  },
  {
    company: "Ooneex",
    position: "Lead Developer",
    period: "Oct 2024 — Mar 2026",
    field: "EdTech / SaaS",
    context: ["Vertical SaaS", "Medical education", "Multi-tenant", "AI-assisted"],
    description:
      "Vertical SaaS platform for medical education unifying content management, scheduling, assessments, and analytics into a single classroom workspace — empowering educators and students to organize, study, and track entire courses from one place.",
    features: [
      "Built an interactive classroom dashboard providing high-level course overviews with year-level tagging, ownership, and participant management.",
      "Developed a rich resource library supporting books, videos, images, notes, MCQ decks, flashcard decks, and clinical case decks with AI-powered chat.",
      "Engineered an agenda and events management system for tutorials, labs, workshops, and exams with priority tracking and weekly analytics.",
      "Implemented a folder-based content organization system with per-topic resource counts, favorites, and granular access control.",
      "Created a resource analytics engine with format distribution charts and top-folder rankings.",
      "Designed a credits-based monetization system separating free and premium content folders.",
    ],
    skills: [
      "SaaS architecture & multi-tenant design",
      "AI integration (RAG, conversational agents)",
      "Real-time data analytics & dashboards",
      "Payment & credits system design",
      "Team leadership & code review",
    ],
    tech: ["React", "Tailwind CSS", "TypeScript", "Node.js", "Python", "Docker", "AWS", "Terraform", "LangChain"],
  },
  {
    company: "Mata Capital",
    position: "Lead Developer",
    period: "Sep 2020 — Oct 2024",
    field: "Real Estate / FinTech",
    context: ["~€2.4B AUM", "France & Germany", "Paris · Lyon · Hamburg", "70+ professionals served"],
    description:
      "Independent real estate investment firm managing ~€2.4B in assets across France and Germany — combining investment management, investor solutions, and asset management with a strong focus on innovation, ESG, and long-term value creation.",
    features: [
      "Built internal tools for an independent, management-owned investment firm operating with full strategic autonomy across fund decisions.",
      "Developed an integrated asset management platform covering the entire value chain — acquisition, active management, property operations, and disposal.",
      "Engineered cross-border investment workflows supporting the Franco-German positioning with offices in Paris, Lyon, and Hamburg.",
      "Implemented portfolio dashboards for three distinct strategies: Core Plus (€1.4B), Value-Added (€810M), and Private Equity Real Estate (€150M).",
      "Created data-driven decision tools leveraging advanced analytics to optimize operational management across 70+ professionals.",
      "Built ESG reporting and responsible investing modules integrating sustainability metrics at the heart of investment strategies.",
    ],
    skills: [
      "Financial data modeling & portfolio analytics",
      "Cross-border compliance workflows",
      "ESG reporting & sustainability tracking",
      "Data-driven decision support tools",
      "Scalable architecture for regulated environments",
    ],
    tech: ["React", "Tailwind CSS", "TypeScript", "Node.js", "Python", "Docker", "AWS", "Terraform", "LangChain"],
  },
  {
    company: "Delta RM",
    position: "Lead Developer",
    period: "Jan 2019 — Sep 2020",
    field: "GRC / SaaS",
    context: ["French SaaS GRC", "Highly configurable", "Compliance-grade security", "Built by risk managers"],
    description:
      "French SaaS GRC platform that centralizes and digitalizes enterprise risk management — risk mapping, incidents, insurance, internal control, audit, and prevention — in a powerful, secure, and highly configurable tool.",
    features: [
      "Built a risk mapping module for enterprise-wide risk identification, analysis, and interactive dashboards.",
      "Developed an incident and claims management system with full lifecycle tracking and reporting.",
      "Engineered an insurance management module covering policies, coverages, and linked risks.",
      "Implemented risk prevention action plans with assignment, deadlines, and follow-up workflows.",
      "Created an internal control engine supporting level 1 and level 2 controls with evidence collection.",
      "Delivered an internal audit module for audit planning, execution, findings, and recommendation tracking.",
    ],
    skills: [
      "GRC domain modeling & risk engines",
      "Highly configurable multi-tenant SaaS",
      "Compliance-grade data security",
      "Workflow & approval system design",
      "Collaborative enterprise tooling",
    ],
    tech: ["React", "Python", "Django", "Node.js", "Docker", "AWS"],
  },
  {
    company: "Air Liquide",
    position: "Senior Developer — Freelance",
    period: "Jan 2018 — Sep 2019",
    field: "Industry / Healthcare",
    context: ["59 countries", "65,000 employees", "4M+ end users", "5,600+ researchers supported"],
    description:
      "Global leader in industrial and medical gases, technologies, and related services, operating in 59 countries and serving over 4 million customers and patients across industry, healthcare, energy transition, and semiconductors.",
    features: [
      "Built internal platforms for a world leader in gases, technologies, and services operating at scale across industry and healthcare.",
      "Engineered multi-region applications supporting operations across 59 countries and a workforce of roughly 65,000 employees.",
      "Developed customer and patient portals serving a base of over 4 million users worldwide.",
      "Implemented tooling around core molecules — oxygen, nitrogen, hydrogen, CO₂ — for industry, energy transition, and health.",
      "Delivered financial and investment dashboards tracking multi-billion-euro sales, net income, and capital allocation decisions.",
      "Created sustainability reporting modules tracking CO₂ reduction targets and extra-financial commitments across environment, health, and inclusion.",
      "Contributed to R&D tooling supporting 5,600+ researchers, patent pipelines, and heavy data and digital initiatives.",
    ],
    skills: [
      "Enterprise-scale multi-region platforms",
      "Industrial & healthcare domain modeling",
      "Sustainability & ESG reporting",
      "High-availability customer portals",
      "Data-intensive R&D tooling",
    ],
    tech: ["React", "Node.js", "Python", "AWS"],
  },
  {
    company: "Facebook",
    position: "Software Engineer",
    period: "Sep 2012 — Oct 2017",
    field: "Big Tech",
    context: ["80-engineer team", "International collaboration", "Back-office tooling", "Agile / R&D"],
    description:
      "Joined as part of an engineering curriculum and worked alongside senior engineers, then moved to the back-office team to develop and improve internal tooling within an 80-engineer international team — gaining deep exposure to agile methodologies and complex problem-solving in a dynamic environment.",
    features: [
      "Contributed to R&D initiatives alongside senior engineers, exploring cutting-edge technologies and patterns.",
      "Designed and implemented algorithms powering back-office tooling and data-processing pipelines.",
      "Built internal APIs and integrated a wide range of external APIs across the back-office ecosystem.",
      "Authored technical documentation for internal tools to accelerate team onboarding and knowledge sharing.",
      "Wired microservices into official APIs and implemented a scalable microservices architecture.",
      "Optimized application performance and hardened security across back-office services.",
      "Collaborated closely with international development teams using agile methodologies.",
    ],
    skills: [
      "Low-level programming in C",
      "Microservices architecture & API design",
      "Algorithm design & performance tuning",
      "Large-team agile collaboration",
      "Technical documentation & knowledge sharing",
    ],
    tech: ["React", "Node.js", "Python", "SQL"],
  },
  {
    company: "Wiztrust",
    position: "Software Engineer",
    period: "Oct 2011 — Sep 2012",
    field: "PR Tech / SaaS",
    context: ["GDPR-compliant", "EU hosting", "Listed-company clients", "Blockchain certification"],
    description:
      "All-in-one, GDPR-compliant PR and communications platform helping corporate communication teams manage newsrooms, media databases, multichannel press distribution, and performance analytics — with blockchain-backed certification of corporate information.",
    features: [
      "Built an all-in-one PR management platform unifying newsrooms, CRM, campaigns, emailing, newswires, social media, and media monitoring with personalized press reviews.",
      "Developed customizable, SEO- and GEO-optimized newsrooms tuned for search and generative engines, meeting banking-grade security standards.",
      "Engineered Wiztrust Protect to certify and timestamp corporate content on blockchain, proving authenticity and reducing corporate liability against fake news.",
      "Created a public one-click verification portal enabling journalists and investors to instantly validate the origin of corporate information.",
      "Implemented the Wiztrust Data analytics suite combining automated and human-curated insights with quarterly KPI dashboards.",
      "Delivered enterprise-grade compliance and security — full GDPR, EU hosting, SSO, granular roles, and high SLAs for listed companies.",
    ],
    skills: [
      "Blockchain certification & content integrity",
      "Multichannel distribution & CRM workflows",
      "SEO / GEO optimization for newsrooms",
      "GDPR compliance & enterprise security",
      "Analytics pipelines & KPI dashboards",
    ],
    tech: ["React", "Node.js", "Python", "AWS"],
  },
];

export const meta = {
  title: "Resume — Franck DIOMANDE",
  description:
    "Resume of Franck Diomande, Lead Full-Stack Web Developer with 14+ years building production-grade web applications end-to-end.",
};

const DOWNLOAD_LABEL = "Download PDF";

/** Wait until every picture of `root` is loaded and decoded, so the capture shows them all. */
const waitForImages = async (root: HTMLElement) => {
  const images = Array.from(root.querySelectorAll("img"));
  await Promise.all(
    images.map((img) => {
      img.loading = "eager";
      if (img.complete && img.naturalWidth > 0) {
        return img.decode().catch(() => undefined);
      }
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      }).then(() => img.decode().catch(() => undefined));
    }),
  );
};

/** Capture the resume sheet and save it as an A4 PDF, page after page. */
const downloadPdf = async () => {
  const sheet = document.querySelector<HTMLElement>(".resume-sheet");
  if (!sheet) return;

  const originalPadding = sheet.style.padding;
  sheet.style.padding = "6mm 8mm";

  try {
    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas-pro"), import("jspdf")]);
    await waitForImages(sheet);

    const canvas = await html2canvas(sheet, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
      imageTimeout: 0,
    });

    const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 0;
    const imgWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const contentHeight = pageHeight - margin * 2;
    const imgData = canvas.toDataURL("image/png");

    let heightLeft = imgHeight;
    let position = margin;

    pdf.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight, undefined, "FAST");
    heightLeft -= contentHeight;

    while (heightLeft > 0) {
      position = margin - (imgHeight - heightLeft);
      pdf.addPage();
      pdf.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight, undefined, "FAST");
      heightLeft -= contentHeight;
    }

    pdf.save("Franck-Diomande-Resume.pdf");
  } catch (err) {
    console.error("PDF generation failed", err);
    const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    alert(`PDF generation failed.\n\n${msg}\n\nCheck the browser console for the full stack trace.`);
  } finally {
    sheet.style.padding = originalPadding;
  }
};

export const ResumePage = () => {
  const [generating, setGenerating] = useState(false);

  const onDownload = async () => {
    setGenerating(true);
    try {
      await downloadPdf();
    } finally {
      setGenerating(false);
    }
  };

  return (
    <main className="resume-page">
      {/* Action bar (hidden in print) */}
      <div className="resume-actions print:hidden">
        <a href="/" className="resume-btn resume-btn-ghost" aria-label="Back to portfolio">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back to portfolio
        </a>
        <div className="resume-actions-right">
          <button id="print-btn" type="button" className="resume-btn resume-btn-ghost" onClick={() => window.print()}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" rx="1" />
            </svg>
            Print
          </button>
          <button
            id="download-btn"
            type="button"
            className="resume-btn resume-btn-primary"
            disabled={generating}
            onClick={onDownload}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span data-download-label>{generating ? "Generating…" : DOWNLOAD_LABEL}</span>
          </button>
        </div>
      </div>

      <article className="resume-sheet">
        {/* Header */}
        <header className="resume-header">
          <div className="resume-header-left">
            <div className="resume-avatar">
              <Image src={profileImage} alt={profile.name} width={120} height={120} />
            </div>
            <div className="resume-identity">
              <h1 className="resume-name">{profile.name}</h1>
              <p className="resume-title">{profile.title}</p>
              <p className="resume-tagline">{profile.yearsOfExperience} crafting digital products</p>
            </div>
          </div>
          <ul className="resume-contact">
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <a href={`https://${profile.contact.website}`} target="_blank" rel="noopener noreferrer">
                {profile.contact.website}
              </a>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.16c-3.2.7-3.88-1.37-3.88-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.04.78 2.1v3.11c0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <a href={`https://${profile.contact.github}`} target="_blank" rel="noopener noreferrer">
                {profile.contact.github}
              </a>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
              <a href={`https://${profile.contact.linkedin}`} target="_blank" rel="noopener noreferrer">
                {profile.contact.linkedin}
              </a>
            </li>
          </ul>
        </header>

        {/* Showcase: Tech stack icons + company cards */}
        <section className="resume-showcase">
          <div className="resume-showcase-tech">
            {techCategories.map(({ label, icons }) => (
              <div key={label} className="resume-tech-cat">
                <span className="resume-tech-cat-label">{label}</span>
                <div className="resume-tech-cat-icons">
                  {icons.map(({ icon, name }) => (
                    <div key={name} className="resume-tech-chip-icon" title={name}>
                      <Image src={icon} alt={name} width={18} height={18} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="resume-showcase-companies">
            <span className="resume-showcase-companies-label">Companies I've worked with</span>
            <div className="resume-company-grid">
              {companies.map(({ logo, name, field, description, logoClass }) => (
                <div key={name} className="resume-company-card">
                  <div className="resume-company-top">
                    <div className={clsx("resume-company-logo", logoClass)}>
                      <Image src={logo} alt={name} className="resume-company-logo-img" />
                    </div>
                    <span className="resume-company-field">{field}</span>
                  </div>
                  <h3 className="resume-company-name">{name}</h3>
                  <p className="resume-company-desc">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Profile */}
        <section className="resume-block resume-profile">
          <div className="resume-block-head">
            <span className="resume-block-index">01</span>
            <h2 className="resume-block-title">Profile</h2>
          </div>
          <div className="resume-profile-body">
            <p className="resume-summary">{profile.summary}</p>
            <ul className="resume-approach">
              {profile.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Highlights */}
        <section className="resume-block">
          <div className="resume-block-head">
            <span className="resume-block-index">02</span>
            <h2 className="resume-block-title">Highlights</h2>
          </div>
          <div className="resume-stat-grid">
            {highlights.map((h) => (
              <div key={h.label} className="resume-stat-card">
                <span className="resume-stat-metric">{h.metric}</span>
                <span className="resume-stat-label">{h.label}</span>
                <span className="resume-stat-detail">{h.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Core Skills */}
        <section className="resume-block">
          <div className="resume-block-head">
            <span className="resume-block-index">03</span>
            <h2 className="resume-block-title">Core Skills</h2>
          </div>
          <div className="resume-skill-grid">
            {coreSkills.map((skill, idx) => (
              <div key={skill.title} className="resume-skill-card">
                <span className="resume-skill-card-num">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="resume-skill-card-title">{skill.title}</h3>
                <p className="resume-skill-card-desc">{skill.description}</p>
                <p className="resume-skill-card-detail">{skill.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="resume-block">
          <div className="resume-block-head">
            <span className="resume-block-index">04</span>
            <h2 className="resume-block-title">Tech Stack</h2>
          </div>
          <div className="resume-stack-grid">
            {techStack.map((group) => (
              <div key={group.label} className="resume-stack-group">
                <span className="resume-stack-group-label">{group.label}</span>
                <div className="resume-stack-items">
                  {group.items.map((item) => (
                    <span key={item} className="resume-stack-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Soft Skills + Languages */}
        <div className="resume-split">
          <section className="resume-block resume-block-flex">
            <div className="resume-block-head">
              <span className="resume-block-index">05</span>
              <h2 className="resume-block-title">Soft Skills</h2>
            </div>
            <ul className="resume-soft-grid">
              {softSkills.map((s) => (
                <li key={s.name} className="resume-soft-card">
                  <span className="resume-soft-name">{s.name}</span>
                  <span className="resume-soft-detail">{s.detail}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-block resume-block-flex">
            <div className="resume-block-head">
              <span className="resume-block-index">06</span>
              <h2 className="resume-block-title">Languages</h2>
            </div>
            <ul className="resume-lang-list">
              {languages.map((lang) => (
                <li key={lang.name} className="resume-lang-item">
                  <div className="resume-lang-row">
                    <span className="resume-lang-name">{lang.name}</span>
                    <span className="resume-lang-level">{lang.level}</span>
                  </div>
                  <div className="resume-lang-bar">
                    <div className="resume-lang-bar-fill" style={{ width: `${lang.proficiency}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Experience: full width */}
        <section className="resume-main">
          <h2 className="resume-section-title resume-section-title-main">Experience</h2>
          <ol className="resume-experience">
            {experiences.map((exp) => (
              <li key={`${exp.company}-${exp.period}`} className="resume-experience-item">
                <header className="resume-exp-header">
                  <div className="resume-exp-heading">
                    <div className="resume-exp-title-row">
                      <h3 className="resume-exp-company">{exp.company}</h3>
                      <span className="resume-exp-field">{exp.field}</span>
                    </div>
                    <div className="resume-exp-meta">
                      <span className="resume-exp-position">{exp.position}</span>
                      <span className="resume-exp-dot">·</span>
                      <span className="resume-exp-period">{exp.period}</span>
                    </div>
                  </div>
                </header>
                <ul className="resume-exp-context">
                  {exp.context.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>

                <p className="resume-exp-desc">{exp.description}</p>

                <div className="resume-exp-block">
                  <h4 className="resume-exp-subtitle">Key contributions</h4>
                  <ul className="resume-exp-features">
                    {exp.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="resume-exp-block">
                  <h4 className="resume-exp-subtitle">Skills developed</h4>
                  <div className="resume-exp-skills">
                    {exp.skills.map((s) => (
                      <span key={s} className="resume-exp-skill-chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="resume-exp-block">
                  <h4 className="resume-exp-subtitle">Tech stack</h4>
                  <div className="resume-exp-tech">
                    {exp.tech.map((t) => (
                      <span key={t} className="resume-exp-tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </main>
  );
};
