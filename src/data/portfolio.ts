export interface ArchitectureLayer {
  id: string;
  step: string;
  title: string;
  summary: string;
  nodes: string[];
  highlight: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  dates: string;
  location: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
}

export interface CaseStudy {
  id: string;
  domain: string;
  year: string;
  title: string;
  tagline: string;
  overview: string;
  challenge: string;
  architecture: string[];
  impact: string[];
  stack: string[];
}

export interface SkillItem {
  name: string;
  category: "ai" | "cloud" | "backend" | "frontend";
  verified?: boolean;
}

export const PROFILE = {
  name: "Jayesh Dengada",
  initials: "JD",
  headline: "Senior AI Engineer & GenAI Architect",
  subheadline: "Azure OpenAI · RAG · Agentic AI · .NET / C# · Python · Cloud-Native Azure",
  availability: "Open to GenAI Architect · Staff / Lead AI Engineer Roles",
  location: "Ahmedabad, Gujarat, India",
  currentCompany: "FNF India Private Limited",
  email: "jayesh.dengada8@gmail.com",
  phone: "+91 9998482281",
  linkedin: "https://www.linkedin.com/in/jdengada/",
  github: "https://github.com/jdengada3/",
  summary:
    "I bridge the gap between cutting-edge Generative AI and enterprise-grade engineering—transforming AI concepts into secure, observable, production-ready platforms across regulated healthcare, energy, and enterprise domains.",
  philosophy:
    "AI systems must be more than impressive demos. They must be secure by design, grounded in enterprise knowledge, measurable in quality, observable in production, and economically viable at scale.",
  stats: [
    { value: "10+", label: "Years Engineering" },
    { value: "7.5K+", label: "LinkedIn Followers" },
    { value: "~70%", label: "Pipeline Speedup" },
    { value: "4", label: "Enterprise Domains" },
  ],
  services: [
    "AI & RAG Architecture",
    "Cloud & SaaS Development",
    "Enterprise .NET / Azure",
    "IT & Technical Consulting",
  ],
};

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "orchestration",
    step: "01",
    title: "Agentic & LLM Orchestration",
    summary:
      "Multi-step reasoning, tool calling, and enterprise copilot workflows built for deterministic business outcomes.",
    nodes: ["Azure OpenAI", "Azure AI Foundry", "Semantic Kernel", "AutoGen", "Copilot Studio"],
    highlight: "Structured prompt orchestration with guardrails & fallback routing",
  },
  {
    id: "retrieval",
    step: "02",
    title: "Knowledge & Hybrid Retrieval",
    summary:
      "End-to-end RAG ingestion pipelines with smart chunking, embeddings, and semantic + vector hybrid search.",
    nodes: ["RAG Pipelines", "Azure AI Search", "Embeddings", "Hybrid Vector Search", "Logic Apps"],
    highlight: "Automated unstructured document indexing & RBAC-aware retrieval",
  },
  {
    id: "trust",
    step: "03",
    title: "Trustworthy AI & Observability",
    summary:
      "Continuous evaluation of groundedness, relevance, and hallucinations alongside token cost & latency telemetry.",
    nodes: ["LLM-as-a-Judge", "Groundedness Eval", "Hallucination Checks", "App Insights", "Cost Telemetry"],
    highlight: "Measurable response quality and production SLA reliability",
  },
  {
    id: "backbone",
    step: "04",
    title: "Enterprise Cloud Backbone",
    summary:
      "Event-driven microservices, secure secret governance, and high-throughput APIs powering regulated workloads.",
    nodes: [".NET 8 / C#", "Python", "Angular", "Service Bus", "Cosmos DB", "Key Vault"],
    highlight: "Loosely coupled Pub/Sub architecture across Azure Container Apps & Functions",
  },
];

export const PILLARS = [
  {
    title: "Production-Ready GenAI",
    description:
      "End-to-end RAG pipelines, vector & hybrid search, embeddings, and agentic workflows using Azure OpenAI, Azure AI Foundry, Semantic Kernel, AutoGen, and Copilot Studio.",
    icon: "brain",
  },
  {
    title: "Trustworthy AI Engineering",
    description:
      "Apply LLM-as-a-Judge, groundedness & relevance evaluation, hallucination assessment, and AI observability to systematically improve reliability.",
    icon: "shield",
  },
  {
    title: "Enterprise Integration",
    description:
      "Connect AI capabilities seamlessly with .NET 8, C#, REST APIs, microservices, Angular frontends, and regulated business workflows.",
    icon: "layers",
  },
  {
    title: "Event-Driven Architecture",
    description:
      "Build asynchronous, loosely coupled distributed systems using Azure Service Bus, Pub/Sub patterns, topics, subscriptions, and queues.",
    icon: "workflow",
  },
  {
    title: "Cloud-Native Delivery",
    description:
      "Leverage Azure Container Apps, Azure Functions, Logic Apps, Azure AI Search, Cosmos DB, Blob Storage, and Key Vault at scale.",
    icon: "cloud",
  },
  {
    title: "Operational Excellence",
    description:
      "Optimize latency, token consumption, inference cost, distributed tracing, application monitoring, failure handling, and production reliability.",
    icon: "gauge",
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Senior Software Engineer",
    company: "FNF India Private Limited",
    type: "Full-time",
    dates: "Sep 2024 – Present",
    location: "Bengaluru, Karnataka, India · Hybrid",
    current: true,
    bullets: [
      "Architected and led an enterprise-grade Generative AI platform using Azure OpenAI, RAG, and Azure AI Search for secure, intelligent document-based Q&A.",
      "Designed end-to-end RAG pipelines—document ingestion, chunking strategies, embedding generation, vector indexing, and response orchestration for high relevance and low latency.",
      "Implemented semantic and hybrid search with embeddings across large-scale internal document repositories.",
      "Owned full-stack AI integration with .NET Core Web API and Angular alongside automated ingestion pipelines via Azure Blob Storage and Logic Apps.",
    ],
    stack: ["Azure OpenAI", "RAG", "Azure AI Search", "Embeddings", ".NET Core", "Angular", "Azure Logic Apps", "SQL Server"],
  },
  {
    role: "Sr. Full Stack .NET Developer",
    company: "HansIT Serv Pvt Ldt",
    type: "Full-time",
    dates: "Nov 2022 – Aug 2024",
    location: "Tirupati, Andhra Pradesh, India · Remote",
    bullets: [
      "Acted as Technical Lead across multiple enterprise cloud-native applications using .NET 8, Web APIs, Angular, and Azure services.",
      "Architected modular microservice-based systems and integrated Azure App Services, Service Bus, Queues, Key Vault, App Insights, Cosmos DB, and Blob Storage.",
      "Led backend and cloud architecture for Calpine Energy Solutions and the eCMS enterprise content management platform.",
      "Implemented CI/CD pipelines and cloud observability, improving deployment reliability and incident diagnosis.",
    ],
    stack: [".NET 8", "C#", "Angular", "Azure Service Bus", "Cosmos DB", "Key Vault", "App Insights", "CI/CD"],
  },
  {
    role: "Sr. Software Developer",
    company: "HealthTech India",
    type: "Full-time",
    dates: "Jul 2019 – Nov 2022",
    location: "Ahmedabad, Gujarat, India",
    bullets: [
      "Architected healthcare data processing pipelines for large-scale clinical applications handling structured and unstructured EHR data.",
      "Designed data normalization and interoperability workflows using HL7, FHIR, ICD, and custom JSON schemas while safeguarding sensitive PHI.",
      "Built automated clinical data ingestion and scraping frameworks using C#/.NET, HTML Agility Pack, and headless browser automation (Puppeteer).",
    ],
    stack: [".NET 6", "C#", "HL7", "FHIR", "ICD", "SQL Server", "Puppeteer", "Healthcare Pipelines"],
  },
  {
    role: "Software Engineer",
    company: "Knovos",
    type: "Full-time",
    dates: "Dec 2016 – Jul 2019",
    location: "Gandhinagar, Gujarat, India",
    bullets: [
      "Led the migration of a large-scale desktop application to a modern ASP.NET web-based architecture.",
      "Optimized document processing and text extraction pipelines, achieving up to ~70% performance improvement for native and scanned files at scale.",
      "Architected multithreaded OCR extraction, embedded content parsing, and search/indexing subsystems for enterprise eDiscovery platforms.",
    ],
    stack: ["C#", "ASP.NET", "WCF Services", "SignalR", "Multithreading", "OCR", "Ext JS", "SQL Server"],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "enterprise-genai",
    domain: "Generative AI · Enterprise RAG",
    year: "2024 – Present",
    title: "Enterprise GenAI & RAG Knowledge Platform",
    tagline: "Secure, citation-grounded document intelligence powered by Azure OpenAI & Azure AI Search.",
    overview:
      "Architected and delivered an enterprise Generative AI platform enabling business teams to query large-scale internal document repositories with high accuracy, low latency, and strict access controls.",
    challenge:
      "Unstructured enterprise documents varied widely in format and size, requiring reliable automated ingestion, high retrieval precision without hallucinations, and predictable inference cost.",
    architecture: [
      "Automated document ingestion & lifecycle triggers using Azure Blob Storage and Azure Logic Apps.",
      "Custom chunking strategies, embedding generation, and hybrid semantic + vector indexing in Azure AI Search.",
      ".NET Core Web API orchestration layer with enterprise access control and Angular conversational UI.",
    ],
    impact: ["Hybrid Vector + Semantic Search", "Automated Ingestion Pipeline", "Enterprise-Grade Security"],
    stack: ["Azure OpenAI", "Azure AI Search", "RAG", "Embeddings", ".NET Core", "Angular", "Logic Apps", "Blob Storage"],
  },
  {
    id: "calpine-energy",
    domain: "Energy · Event-Driven Cloud",
    year: "2023 – 2024",
    title: "Calpine Energy Solutions Platform",
    tagline: "High-throughput, event-driven cloud architecture for large-scale energy operations.",
    overview:
      "Led backend and cloud architecture for an enterprise energy platform built on modular .NET 8 microservices, Angular, and asynchronous Azure messaging.",
    challenge:
      "Handling bursty, high-volume operational events reliably across distributed services while maintaining strict observability and fault isolation.",
    architecture: [
      "Modular .NET 8 Web API microservices with clean separation of concerns.",
      "Asynchronous Pub/Sub messaging and decoupled queues using Azure Service Bus.",
      "Globally scalable persistence with Azure Cosmos DB and Blob Storage.",
    ],
    impact: ["High-Throughput Messaging", "Fault-Isolated Microservices", "CI/CD & Cloud Observability"],
    stack: [".NET 8", "C#", "Angular", "Azure Service Bus", "Queues", "Cosmos DB", "Blob Storage"],
  },
  {
    id: "ecms-platform",
    domain: "Enterprise SaaS · Content Management",
    year: "2022 – 2024",
    title: "eCMS Enterprise Content Platform",
    tagline: "Modular content management with zero-trust secret governance and end-to-end telemetry.",
    overview:
      "Architected a scalable content management platform using .NET 8, Web API, MVC Core, and Azure cloud services with centralized secret management and live diagnostics.",
    challenge:
      "Modernizing content workflows into a maintainable multi-layer platform with strict security posture and rapid incident diagnosis.",
    architecture: [
      ".NET 8 Web API & MVC Core backend with clean domain boundaries.",
      "Centralized secret and certificate governance via Azure Key Vault.",
      "Distributed tracing and live performance telemetry via Application Insights.",
    ],
    impact: ["Zero-Trust Secret Governance", "Live Distributed Tracing", "Modular Extensibility"],
    stack: [".NET 8", "Web API", "MVC Core", "Azure Key Vault", "App Insights", "Azure App Services"],
  },
  {
    id: "clinical-ehr",
    domain: "Healthcare · Interoperability",
    year: "2019 – 2022",
    title: "Clinical EHR & PHI Data Pipelines",
    tagline: "Compliant clinical data normalization and automated ingestion across HL7 & FHIR ecosystems.",
    overview:
      "Designed and built large-scale healthcare data pipelines to extract, normalize, and exchange structured and unstructured patient records across diverse EHR systems.",
    challenge:
      "Clinical portals and EHR sources exposed inconsistent formats while requiring strict accuracy, reliability, and PHI data protection.",
    architecture: [
      "Interoperability mapping and normalization pipelines supporting HL7, FHIR, ICD, and custom JSON.",
      "Automated ingestion & portal extraction using C#/.NET, HTML Agility Pack, and Puppeteer.",
      "High-reliability SQL Server persistence and validation for downstream clinical analytics.",
    ],
    impact: ["HL7 / FHIR / ICD Compliance", "Automated EHR Ingestion", "Reduced Manual Turnaround"],
    stack: [".NET 6", "C#", "HL7", "FHIR", "ICD", "SQL Server", "Puppeteer", "HTML Agility Pack"],
  },
];

export const SKILLS: SkillItem[] = [
  { name: "Azure OpenAI", category: "ai" },
  { name: "Retrieval-Augmented Generation (RAG)", category: "ai" },
  { name: "Azure AI Foundry", category: "ai" },
  { name: "Semantic Kernel", category: "ai" },
  { name: "AutoGen", category: "ai" },
  { name: "Microsoft Copilot Studio", category: "ai" },
  { name: "Azure AI Search", category: "ai" },
  { name: "Embeddings & Vector Search", category: "ai" },
  { name: "LLM-as-a-Judge", category: "ai" },
  { name: "Python", category: "ai" },

  { name: "Microsoft Azure", category: "cloud" },
  { name: "Azure Container Apps", category: "cloud" },
  { name: "Azure Functions & Logic Apps", category: "cloud" },
  { name: "Azure Service Bus", category: "cloud" },
  { name: "Azure Key Vault", category: "cloud" },
  { name: "Application Insights", category: "cloud" },
  { name: "Kubernetes", category: "cloud" },
  { name: "CI/CD & DevOps", category: "cloud" },
  { name: "Git", category: "cloud", verified: true },

  { name: "C#", category: "backend", verified: true },
  { name: ".NET 8 / .NET Core", category: "backend" },
  { name: ".NET Framework", category: "backend", verified: true },
  { name: "ASP.NET MVC & Web API", category: "backend" },
  { name: "Microservices & Systems Design", category: "backend" },
  { name: "REST APIs & SignalR", category: "backend" },
  { name: "OOP", category: "backend", verified: true },
  { name: "Multithreading & OCR", category: "backend" },

  { name: "Angular", category: "frontend" },
  { name: "TypeScript & JavaScript", category: "frontend" },
  { name: "Cosmos DB", category: "frontend" },
  { name: "Microsoft SQL Server", category: "frontend" },
  { name: "Azure Data Lake & Blob Storage", category: "frontend" },
  { name: "HL7 / FHIR / ICD", category: "frontend" },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    field: "Computer Science",
    school: "RK University",
    dates: "2015 – 2017",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Science",
    school: "Kamani Science College, Amreli",
    dates: "2012 – 2015",
  },
];

export const RECOMMENDATION = {
  quote:
    "There is no better colleague than Jayesh. He is one of the most dedicated technology expert professionals. His expertise as a developer is considerable, and it helped our team come up with more efficient solutions on different projects. I highly recommend Jayesh.",
  author: "Sejal Sosa",
  initials: "SS",
  context: "Studied & collaborated together · April 2022",
};
