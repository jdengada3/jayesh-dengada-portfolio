// Theme Toggle
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('jd-theme');

if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
  htmlEl.setAttribute('data-theme', 'light');
}

themeToggle?.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('jd-theme', next);
});

// Mobile Menu + Outside Click + Escape
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

const closeMobileMenu = () => {
  navLinks?.classList.remove('open');
  mobileMenuBtn?.setAttribute('aria-expanded', 'false');
};

mobileMenuBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = navLinks?.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('click', (e) => {
  if (navLinks?.classList.contains('open') && navbar && !navbar.contains(e.target)) {
    closeMobileMenu();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});

// Helper: Keyboard Tablist Navigation
function bindTablistKeyboard(tabs, onSelect) {
  const arr = Array.from(tabs);
  arr.forEach((tab, idx) => {
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % arr.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + arr.length) % arr.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = arr.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        arr[nextIdx].focus();
        onSelect(arr[nextIdx]);
      }
    });
  });
}

// Hero Control Plane Lens & Node Inspector
const cpLenses = {
  security: {
    title: 'Zero-Trust Enterprise Boundary',
    desc: 'Private Azure OpenAI endpoints, Key Vault secret governance, and role-scoped retrieval ensuring proprietary documents never leak across tenant boundaries.',
    focus: ['ingress', 'telemetry'],
    nodes: {
      ingress: { label: 'RBAC & Private API', detail: 'Entra ID / JWT claims validated at the .NET API gateway before any prompt or document retrieval executes.' },
      retrieval: { label: 'Security-Trimmed Index', detail: 'Document ACL metadata filters applied inside Azure AI Search so users only retrieve authorized records.' },
      guardrail: { label: 'PII / PHI Isolation', detail: 'Prompt boundaries and schema validation prevent cross-tenant leakage and unsafe tool execution.' },
      telemetry: { label: 'Key Vault & Audit', detail: 'Managed identities + Azure Key Vault secrets with immutable request lineage in Application Insights.' }
    }
  },
  evaluation: {
    title: 'Automated Groundedness & Quality Gates',
    desc: 'LLM-as-a-Judge harnesses verify source citation fidelity, relevance, and hallucination risk before prompt or model releases reach production.',
    focus: ['retrieval', 'guardrail'],
    nodes: {
      ingress: { label: 'Structured Intent', detail: 'Query normalization and intent routing prepare requests for deterministic retrieval pipelines.' },
      retrieval: { label: 'Hybrid Vector + BM25', detail: 'Semantic ranking combined with vector embeddings maximizes recall on domain terminology.' },
      guardrail: { label: 'LLM-as-a-Judge Gate', detail: 'Automated groundedness, context-relevance, and hallucination scoring validate every synthesized answer.' },
      telemetry: { label: 'Quality Scorecards', detail: 'Continuous drift tracking and offline regression benchmarks stored alongside production traces.' }
    }
  },
  finops: {
    title: 'Predictable Unit Economics & Telemetry',
    desc: 'Token budget enforcement, model-tier routing, and distributed tracing in Application Insights keeping inference cost and latency aligned to SLAs.',
    focus: ['retrieval', 'telemetry'],
    nodes: {
      ingress: { label: 'Rate & Quota Control', detail: 'Per-tenant token budgets and request throttling protect downstream Azure OpenAI capacity.' },
      retrieval: { label: 'Precision Top-K', detail: 'Tuned chunk sizing and top-k pruning strip noisy context to reduce prompt token consumption.' },
      guardrail: { label: 'Smart Model Routing', detail: 'Route routine classification to lightweight tiers and reserve frontier models for complex synthesis.' },
      telemetry: { label: 'Cost & Latency SLA', detail: 'Real-time token accounting, p95 latency alerts, and failure-handling telemetry in App Insights.' }
    }
  }
};

let activeCpLens = 'security';
let activeCpNode = null;

const cpTabs = document.querySelectorAll('.cp-tab');
const cpNodes = document.querySelectorAll('#cpFlow .cp-node');
const cpSpecBox = document.getElementById('cpSpecBox');
const cpSpecTitle = document.getElementById('cpSpecTitle');
const cpSpecDesc = document.getElementById('cpSpecDesc');

function renderControlPlane() {
  const lens = cpLenses[activeCpLens];
  if (!lens) return;

  cpTabs.forEach((t) => {
    const isActive = t.getAttribute('data-cp') === activeCpLens;
    t.classList.toggle('active', isActive);
    t.setAttribute('aria-selected', String(isActive));
  });

  if (cpSpecBox) {
    cpSpecBox.setAttribute('aria-labelledby', `cpTab-${activeCpLens}`);
    cpSpecBox.classList.add('is-swapping');
    setTimeout(() => cpSpecBox.classList.remove('is-swapping'), 140);
  }

  cpNodes.forEach((node) => {
    const key = node.getAttribute('data-cp-node');
    const titleEl = node.querySelector('.cp-node-title');
    if (titleEl && lens.nodes[key]) {
      titleEl.textContent = lens.nodes[key].label;
    }
    const isSelected = activeCpNode === key;
    const isFocus = !activeCpNode && lens.focus.includes(key);
    node.classList.toggle('active', isSelected);
    node.classList.toggle('is-focus', isFocus);
    node.setAttribute('aria-pressed', String(isSelected));
  });

  if (cpSpecTitle && cpSpecDesc) {
    if (activeCpNode && lens.nodes[activeCpNode]) {
      cpSpecTitle.textContent = lens.nodes[activeCpNode].label;
      cpSpecDesc.textContent = lens.nodes[activeCpNode].detail;
    } else {
      cpSpecTitle.textContent = lens.title;
      cpSpecDesc.textContent = lens.desc;
    }
  }
}

cpTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeCpLens = tab.getAttribute('data-cp') || 'security';
    activeCpNode = null;
    renderControlPlane();
  });
});

bindTablistKeyboard(cpTabs, (tab) => {
  activeCpLens = tab.getAttribute('data-cp') || 'security';
  activeCpNode = null;
  renderControlPlane();
});

cpNodes.forEach((node) => {
  node.addEventListener('click', () => {
    const key = node.getAttribute('data-cp-node');
    activeCpNode = activeCpNode === key ? null : key;
    renderControlPlane();
  });
});

// Interactive Production Showcase Stage + Clickable SVG Blueprints
function svgWrap(id, content) {
  return `
    <svg class="arch-svg" viewBox="0 0 640 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive System Architecture Diagram">
      <defs>
        <marker id="arrow-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="arrow-muted-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--steel)" />
        </marker>
      </defs>
      ${content}
    </svg>
  `;
}

function svgNode(nodeId, x, y, w, h, tag, title, sub, highlight = false) {
  const stroke = highlight ? 'var(--accent)' : 'var(--rule-strong)';
  const fill = highlight ? 'var(--surface-2)' : 'var(--surface)';
  return `
    <g class="svg-node" data-node-id="${nodeId}" tabindex="0" role="button" aria-label="${title} — ${sub}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.25" />
      <text x="${x + 12}" y="${y + 20}" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.06em">${tag}</text>
      <text x="${x + 12}" y="${y + 39}" fill="var(--text)" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="12.5">${title}</text>
      <text x="${x + 12}" y="${y + 56}" fill="var(--text-muted)" font-family="Inter, sans-serif" font-size="10.5">${sub}</text>
    </g>
  `;
}

function svgEdge(from, to, x1, y1, x2, y2, markerId, muted = false) {
  const stroke = muted ? 'var(--steel)' : 'var(--accent)';
  const dash = muted ? 'stroke-dasharray="4 3"' : '';
  const width = muted ? '1.25' : '1.5';
  return `<line class="svg-edge" data-from="${from}" data-to="${to}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${dash} marker-end="url(#${markerId})" />`;
}

const showcaseOrder = ['genai', 'calpine', 'ecms', 'clinical'];

const showcaseSystems = {
  genai: {
    caption: 'Topology · Hybrid RAG & RBAC Boundary',
    layerTag: 'Azure Private Cloud',
    tag: 'Generative AI · FNF India · 2024 – Present',
    title: 'Enterprise GenAI & Hybrid RAG Platform',
    problem:
      'Enable trusted, low-hallucination document intelligence across complex internal repositories without exposing proprietary data.',
    arch:
      'Automated Azure Blob & Logic Apps ingestion feeding hybrid lexical + vector indexing in Azure AI Search, orchestrated via Azure OpenAI and .NET Core APIs.',
    outcome:
      'Production-grade grounded Q&A with citation fidelity, enterprise RBAC isolation, and deterministic latency budgets.',
    controls: ['Azure OpenAI', 'Azure AI Search', 'Hybrid Vector RAG', '.NET Core API', 'Angular', 'Enterprise RBAC'],
    defaultNode: 'gateway',
    nodes: {
      client: { label: '01 · Angular Workspace', text: 'Enterprise-authenticated Angular UI embedding conversational Q&A and citation inspection directly inside business workflows.' },
      ingest: { label: '02 · Blob + Logic Apps', text: 'Automated lifecycle pipelines ingesting, chunking, and generating vector embeddings whenever source documents update.' },
      gateway: { label: '03 · .NET Core Web API', text: 'Central orchestration API enforcing RBAC access policies, prompt guardrails, and response streaming.' },
      retrieval: { label: '04 · Azure AI Search', text: 'Hybrid semantic + vector index combining keyword precision (BM25) with embedding similarity across large repositories.' },
      reasoning: { label: '05 · Azure OpenAI', text: 'Private-endpoint LLM synthesis grounded strictly in retrieved context chunks with citation output.' },
      assurance: { label: '06 · Eval & Telemetry', text: 'SQL Server state + Application Insights distributed tracing monitoring latency, relevance, and token spend.' }
    },
    svg: svgWrap(
      'genai',
      `
      <rect x="198" y="16" width="424" height="278" rx="6" fill="none" stroke="var(--steel)" stroke-opacity="0.45" stroke-dasharray="5 4" />
      <text x="212" y="34" fill="var(--steel)" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.06em">PRIVATE TENANT &amp; RBAC BOUNDARY</text>

      ${svgNode('client', 16, 55, 166, 70, '01 · CLIENT', 'Angular Workspace', 'Enterprise SSO / RBAC')}
      ${svgNode('ingest', 16, 175, 166, 70, '02 · INGEST', 'Blob + Logic Apps', 'Automated Chunk &amp; Embed')}

      ${svgNode('gateway', 214, 55, 176, 70, '03 · GATEWAY', '.NET Core Web API', 'Auth &amp; Prompt Guardrails', true)}
      ${svgNode('retrieval', 214, 175, 176, 70, '04 · RETRIEVAL', 'Azure AI Search', 'Hybrid Vector + BM25', true)}

      ${svgNode('reasoning', 426, 55, 180, 70, '05 · REASONING', 'Azure OpenAI', 'Grounded Synthesis', true)}
      ${svgNode('assurance', 426, 175, 180, 70, '06 · ASSURANCE', 'Eval &amp; Telemetry', 'SQL + App Insights')}

      ${svgEdge('client', 'gateway', 182, 90, 210, 90, 'arrow-genai')}
      ${svgEdge('ingest', 'retrieval', 182, 210, 210, 210, 'arrow-genai')}
      ${svgEdge('gateway', 'retrieval', 302, 125, 302, 171, 'arrow-genai')}
      ${svgEdge('gateway', 'reasoning', 390, 90, 422, 90, 'arrow-genai')}
      ${svgEdge('retrieval', 'reasoning', 390, 210, 422, 105, 'arrow-muted-genai', true)}
      ${svgEdge('reasoning', 'assurance', 516, 125, 516, 171, 'arrow-muted-genai', true)}
      `
    )
  },

  calpine: {
    caption: 'Topology · Event-Driven Energy Messaging',
    layerTag: 'High-Throughput Cloud',
    tag: 'Energy Cloud · HansIT Serv · 2023 – 2024',
    title: 'Calpine Energy Solutions Platform',
    problem:
      'Process high-throughput energy domain events reliably across distributed consumers without brittle point-to-point coupling.',
    arch:
      '.NET 10 microservices publishing to Azure Service Bus topics and queues, backed by Cosmos DB, Blob Storage, and Angular operations portals.',
    outcome:
      'Resilient, horizontally scalable event-driven architecture with isolated failure recovery and observable cloud SLAs.',
    controls: ['.NET 10 Microservices', 'Azure Service Bus', 'Pub/Sub Topics', 'Cosmos DB', 'Blob Storage', 'CI/CD & Insights'],
    defaultNode: 'broker',
    nodes: {
      portal: { label: '01 · Angular UI', text: 'Operations portal built with Angular and Web APIs for real-time energy workflow visibility.' },
      feeds: { label: '02 · Energy Streams', text: 'High-volume domain events ingested asynchronously without blocking upstream producers.' },
      broker: { label: '03 · Azure Service Bus', text: 'Pub/Sub topics, filtered subscriptions, queues, and dead-letter handling decoupling services under load.' },
      compute: { label: '04 · .NET 10 Workers', text: 'Modular .NET 10 microservices consuming messages idempotently with fault isolation.' },
      storage: { label: '05 · Cosmos DB & Blob', text: 'Globally distributed NoSQL state in Cosmos DB paired with Azure Blob Storage for payload archives.' }
    },
    svg: svgWrap(
      'calpine',
      `
      <rect x="198" y="16" width="424" height="278" rx="6" fill="none" stroke="var(--steel)" stroke-opacity="0.45" stroke-dasharray="5 4" />
      <text x="212" y="34" fill="var(--steel)" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.06em">AZURE EVENT-DRIVEN MESH</text>

      ${svgNode('portal', 16, 55, 166, 70, '01 · PORTAL', 'Angular UI', 'Operations Dashboard')}
      ${svgNode('feeds', 16, 175, 166, 70, '02 · FEEDS', 'Energy Streams', 'High-Volume Telemetry')}

      ${svgNode('broker', 214, 115, 176, 72, '03 · BROKER', 'Azure Service Bus', 'Topics · Queues · DLQ', true)}

      ${svgNode('compute', 426, 55, 180, 70, '04 · COMPUTE', '.NET 10 Workers', 'Idempotent Consumers', true)}
      ${svgNode('storage', 426, 175, 180, 70, '05 · STORAGE', 'Cosmos DB &amp; Blob', 'Low-Latency Persistence')}

      ${svgEdge('portal', 'broker', 182, 90, 210, 136, 'arrow-calpine')}
      ${svgEdge('feeds', 'broker', 182, 210, 210, 164, 'arrow-calpine')}
      ${svgEdge('broker', 'compute', 390, 138, 422, 94, 'arrow-calpine')}
      ${svgEdge('broker', 'storage', 390, 164, 422, 206, 'arrow-muted-calpine', true)}
      ${svgEdge('compute', 'storage', 516, 125, 516, 171, 'arrow-calpine')}
      `
    )
  },

  ecms: {
    caption: 'Topology · Modular Governance & Telemetry',
    layerTag: 'Zero-Trust SaaS',
    tag: 'Enterprise SaaS · HansIT Serv · 2022 – 2024',
    title: 'Enterprise Content Management System (eCMS)',
    problem:
      'Modernize enterprise content workflows with centralized secret governance, modular service boundaries, and rapid incident diagnostics.',
    arch:
      'Modular .NET 10 Web API & MVC Core domain services integrated with Azure Key Vault for managed secrets and Application Insights for end-to-end tracing.',
    outcome:
      'Maintainable multi-module SaaS architecture with zero hardcoded credentials and proactive production observability.',
    controls: ['.NET 10', 'Web API & MVC Core', 'Azure Key Vault', 'Application Insights', 'Modular Architecture', 'CI/CD Pipelines'],
    defaultNode: 'domain',
    nodes: {
      access: { label: '01 · Enterprise Clients', text: 'Web API & MVC Core endpoints serving structured enterprise content management workflows.' },
      domain: { label: '02 · Modular .NET 10', text: 'Cleanly separated domain modules enabling independent maintenance, testing, and extension.' },
      secrets: { label: '03 · Azure Key Vault', text: 'Centralized secret, certificate, and connection governance eliminating hardcoded environment credentials.' },
      telemetry: { label: '04 · App Insights', text: 'End-to-end distributed tracing, dependency timings, and exception diagnostics across environments.' },
      data: { label: '05 · Enterprise Store', text: 'Audited relational and blob storage backing enterprise document and content lifecycles.' }
    },
    svg: svgWrap(
      'ecms',
      `
      <rect x="198" y="16" width="424" height="278" rx="6" fill="none" stroke="var(--steel)" stroke-opacity="0.45" stroke-dasharray="5 4" />
      <text x="212" y="34" fill="var(--steel)" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.06em">GOVERNED SAAS CONTROL PLANE</text>

      ${svgNode('access', 16, 115, 166, 72, '01 · ACCESS', 'Enterprise Clients', 'MVC Core &amp; Web API')}

      ${svgNode('domain', 214, 55, 176, 70, '02 · DOMAIN', 'Modular .NET 10', 'Content &amp; Workflow Core', true)}
      ${svgNode('secrets', 214, 175, 176, 70, '03 · SECRETS', 'Azure Key Vault', 'Managed Identity &amp; Keys', true)}

      ${svgNode('telemetry', 426, 55, 180, 70, '04 · TELEMETRY', 'App Insights', 'Distributed Tracing')}
      ${svgNode('data', 426, 175, 180, 70, '05 · DATA', 'Enterprise Store', 'Audited Content &amp; Blobs')}

      ${svgEdge('access', 'domain', 182, 145, 210, 95, 'arrow-ecms')}
      ${svgEdge('secrets', 'domain', 302, 175, 302, 129, 'arrow-muted-ecms', true)}
      ${svgEdge('domain', 'telemetry', 390, 90, 422, 90, 'arrow-muted-ecms', true)}
      ${svgEdge('domain', 'data', 390, 106, 422, 202, 'arrow-ecms')}
      `
    )
  },

  clinical: {
    caption: 'Topology · Regulated Clinical & OCR Ingestion',
    layerTag: 'HL7 / FHIR / PHI',
    tag: 'Healthcare & OCR · HealthTech & Knovos · 2016 – 2022',
    title: 'Clinical EHR & High-Throughput Extraction',
    problem:
      'Normalize heterogeneous structured and unstructured clinical EHR records while safeguarding PHI—and eliminate bottlenecks in large-scale document extraction.',
    arch:
      'C#/.NET ingestion and multithreaded OCR pipelines normalizing HL7, FHIR, and ICD schemas with automated Puppeteer acquisition and SQL Server warehousing.',
    outcome:
      'Compliant clinical interoperability across EHR sources, paired with up to ~70% faster document & OCR extraction throughput at scale.',
    controls: ['HL7 / FHIR / ICD', 'PHI Protection', '.NET / C#', 'Multithreaded OCR', '~70% Pipeline Speedup', 'SQL Server'],
    defaultNode: 'engine',
    nodes: {
      sources: { label: '01 · Clinical EHR Feeds', text: 'Structured and unstructured medical records arriving from heterogeneous clinical EHR platforms.' },
      capture: { label: '02 · Automated Ingest', text: 'C#/.NET scraping, HTML Agility Pack parsing, and headless Puppeteer extraction across portals.' },
      engine: { label: '03 · Multithreaded OCR', text: 'Parallelized OCR and embedded-text processing achieving up to ~70% faster throughput on scanned and native files.' },
      schema: { label: '04 · Canonical Normalizer', text: 'HL7, FHIR, ICD, and custom JSON normalization enforcing clinical data consistency and PHI protection.' },
      store: { label: '05 · PHI-Safe Store', text: 'Validated clinical data persisted in SQL Server powering downstream analytics and care applications.' }
    },
    svg: svgWrap(
      'clinical',
      `
      <rect x="198" y="16" width="424" height="278" rx="6" fill="none" stroke="var(--steel)" stroke-opacity="0.45" stroke-dasharray="5 4" />
      <text x="212" y="34" fill="var(--steel)" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.06em">PHI COMPLIANCE &amp; NORMALIZATION ZONE</text>

      ${svgNode('sources', 16, 55, 166, 70, '01 · SOURCES', 'Clinical EHR Feeds', 'HL7 · FHIR · Unstructured')}
      ${svgNode('capture', 16, 175, 166, 70, '02 · CAPTURE', 'Automated Ingest', 'Puppeteer &amp; Native Docs')}

      ${svgNode('engine', 214, 55, 176, 70, '03 · ENGINE', 'Multithreaded OCR', '~70% Speed Optimization', true)}
      ${svgNode('schema', 214, 175, 176, 70, '04 · SCHEMA', 'Canonical Normalizer', 'HL7 / FHIR / ICD JSON', true)}

      ${svgNode('store', 426, 115, 180, 72, '05 · CLINICAL CORE', 'PHI-Safe Store', 'SQL Server &amp; Care APIs')}

      ${svgEdge('sources', 'engine', 182, 90, 210, 90, 'arrow-clinical')}
      ${svgEdge('capture', 'schema', 182, 210, 210, 210, 'arrow-clinical')}
      ${svgEdge('engine', 'schema', 302, 125, 302, 171, 'arrow-clinical')}
      ${svgEdge('schema', 'store', 390, 198, 422, 162, 'arrow-clinical')}
      ${svgEdge('engine', 'store', 390, 98, 422, 138, 'arrow-muted-clinical', true)}
      `
    )
  }
};

let activeSysKey = 'genai';
const showcaseTabs = document.querySelectorAll('.showcase-tab');
const showcaseStage = document.getElementById('showcaseStage');
const dossierPane = document.getElementById('dossierPane');
const diagramCaption = document.getElementById('diagramCaption');
const diagramLayerTag = document.getElementById('diagramLayerTag');
const diagramSvgWrap = document.getElementById('diagramSvgWrap');
const diLabel = document.getElementById('diLabel');
const diText = document.getElementById('diText');
const dpTag = document.getElementById('dpTag');
const dpTitle = document.getElementById('dpTitle');
const dpProblem = document.getElementById('dpProblem');
const dpArch = document.getElementById('dpArch');
const dpOutcome = document.getElementById('dpOutcome');
const dpControls = document.getElementById('dpControls');
const stageCounter = document.getElementById('stageCounter');
const prevSysBtn = document.getElementById('prevSysBtn');
const nextSysBtn = document.getElementById('nextSysBtn');

function selectDiagramNode(sysKey, nodeId) {
  const sys = showcaseSystems[sysKey];
  if (!sys || !sys.nodes[nodeId]) return;

  const svgNodes = diagramSvgWrap?.querySelectorAll('.svg-node') || [];
  const svgEdges = diagramSvgWrap?.querySelectorAll('.svg-edge') || [];

  svgNodes.forEach((n) => {
    n.classList.toggle('is-selected', n.getAttribute('data-node-id') === nodeId);
  });

  svgEdges.forEach((edge) => {
    const connected =
      edge.getAttribute('data-from') === nodeId || edge.getAttribute('data-to') === nodeId;
    edge.classList.toggle('is-lit', connected);
    edge.classList.toggle('is-dim', !connected);
  });

  if (diLabel) diLabel.textContent = sys.nodes[nodeId].label;
  if (diText) diText.textContent = sys.nodes[nodeId].text;
}

function bindDiagramNodes(sysKey) {
  const svgNodes = diagramSvgWrap?.querySelectorAll('.svg-node') || [];
  svgNodes.forEach((node) => {
    const nodeId = node.getAttribute('data-node-id');
    const activate = () => selectDiagramNode(sysKey, nodeId);
    node.addEventListener('click', activate);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
}

function selectSystem(key, updateHash = false) {
  const sys = showcaseSystems[key];
  if (!sys) return;
  activeSysKey = key;

  showcaseTabs.forEach((tab) => {
    const active = tab.getAttribute('data-sys') === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (showcaseStage) {
    showcaseStage.setAttribute('aria-labelledby', `sysTab-${key}`);
  }

  diagramSvgWrap?.classList.add('is-swapping');
  dossierPane?.classList.add('is-swapping');

  setTimeout(() => {
    if (diagramCaption) diagramCaption.textContent = sys.caption;
    if (diagramLayerTag) diagramLayerTag.textContent = sys.layerTag;
    if (diagramSvgWrap) {
      diagramSvgWrap.innerHTML = sys.svg;
      bindDiagramNodes(key);
      selectDiagramNode(key, sys.defaultNode);
    }
    if (dpTag) dpTag.textContent = sys.tag;
    if (dpTitle) dpTitle.textContent = sys.title;
    if (dpProblem) dpProblem.textContent = sys.problem;
    if (dpArch) dpArch.textContent = sys.arch;
    if (dpOutcome) dpOutcome.textContent = sys.outcome;
    if (dpControls) {
      dpControls.innerHTML = sys.controls.map((c) => `<span>${c}</span>`).join('');
    }
    if (stageCounter) {
      const idx = showcaseOrder.indexOf(key) + 1;
      stageCounter.textContent = `0${idx} / 0${showcaseOrder.length}`;
    }

    diagramSvgWrap?.classList.remove('is-swapping');
    dossierPane?.classList.remove('is-swapping');
  }, 90);

  if (updateHash && history.replaceState) {
    history.replaceState(null, '', `#showcase-${key}`);
  }
}

showcaseTabs.forEach((tab) => {
  tab.addEventListener('click', () => selectSystem(tab.getAttribute('data-sys'), true));
});

bindTablistKeyboard(showcaseTabs, (tab) => selectSystem(tab.getAttribute('data-sys'), true));

prevSysBtn?.addEventListener('click', () => {
  const idx = showcaseOrder.indexOf(activeSysKey);
  const prevKey = showcaseOrder[(idx - 1 + showcaseOrder.length) % showcaseOrder.length];
  selectSystem(prevKey, true);
});

nextSysBtn?.addEventListener('click', () => {
  const idx = showcaseOrder.indexOf(activeSysKey);
  const nextKey = showcaseOrder[(idx + 1) % showcaseOrder.length];
  selectSystem(nextKey, true);
});

// Initialize from URL hash if present (e.g. #showcase-calpine)
const hashMatch = window.location.hash.match(/^#showcase-(genai|calpine|ecms|clinical)$/);
if (hashMatch) {
  selectSystem(hashMatch[1], false);
  document.getElementById('showcase')?.scrollIntoView();
} else {
  selectSystem('genai', false);
}

// Expandable Role Details in Experience & Track Record
document.querySelectorAll('.pedigree-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('aria-controls');
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    btn.textContent = expanded ? 'Details +' : 'Details −';
    panel.classList.toggle('open', !expanded);
  });
});

// Toast & Inline Copy Button
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2200);
}

document.querySelectorAll('.contact-copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = 'Copied ✓';
      btn.classList.add('is-copied');
      showToast(`Copied: ${value}`);
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 2000);
    } catch {
      showToast('Copy unavailable — use email link');
    }
  });
});

// Scroll Progress & Reliable Active Nav Scroll-Spy
const scrollProgress = document.getElementById('scrollProgress');
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navItems = document.querySelectorAll('.nav-links a');

function updateScrollUI() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress) {
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  let activeId = sections[0]?.getAttribute('id') || 'hero';
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
    activeId = sections[sections.length - 1]?.getAttribute('id') || activeId;
  } else {
    const offset = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.getAttribute('id') || activeId;
      }
    }
  }

  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

// Scroll Reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// Current Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
