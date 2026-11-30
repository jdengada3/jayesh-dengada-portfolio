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

// Hero Interactive Blueprint ("How My AI Systems Work")
const cpLenses = {
  security: {
    title: 'Private Company Data Stays Private',
    desc: 'AI runs inside private Azure cloud boundaries with strict login permissions and Key Vault security—ensuring internal documents are never shared or used to train public models.',
    focus: ['ingress', 'telemetry'],
    nodes: {
      ingress: {
        label: 'Permission Checks',
        detail: 'Every user request is verified against company login rules (.NET API + RBAC) before any AI search begins.'
      },
      retrieval: {
        label: 'Authorized Docs Only',
        detail: 'Azure AI Search filters records by user permissions so people only see documents they are allowed to read.'
      },
      guardrail: {
        label: 'Data Isolation',
        detail: 'Sensitive PII/PHI and internal files remain inside private tenant boundaries with strict schema guardrails.'
      },
      telemetry: {
        label: 'Key Vault & Audit Logs',
        detail: 'Credentials live safely in Azure Key Vault while every request is logged in Application Insights for full accountability.'
      }
    }
  },
  evaluation: {
    title: 'Fact-Checked, Reliable AI Answers',
    desc: 'Automated quality checks test answers against real company sources (LLM-as-a-Judge & RAG) so teams get trustworthy responses with citations instead of guesswork.',
    focus: ['retrieval', 'guardrail'],
    nodes: {
      ingress: {
        label: 'Clear Question Routing',
        detail: 'User questions are structured and routed cleanly so the AI searches the right knowledge base.'
      },
      retrieval: {
        label: 'Smart Hybrid Search',
        detail: 'Combines exact keyword matching with AI meaning search (Azure AI Search + embeddings) for high relevance.'
      },
      guardrail: {
        label: 'Automated Fact-Check',
        detail: 'LLM-as-a-Judge checks groundedness and source citations before answers are shown or released.'
      },
      telemetry: {
        label: 'Quality Scorecards',
        detail: 'Continuous accuracy benchmarks track quality over time so responses stay reliable as documents grow.'
      }
    }
  },
  finops: {
    title: 'Fast Responses & Predictable Cloud Spend',
    desc: 'Smart prompt sizing, model routing, and real-time monitoring keep response times snappy while avoiding runaway AI usage costs.',
    focus: ['retrieval', 'telemetry'],
    nodes: {
      ingress: {
        label: 'Usage & Rate Limits',
        detail: 'Built-in quotas and API controls prevent accidental traffic spikes from driving up cloud bills.'
      },
      retrieval: {
        label: 'Focused Context',
        detail: 'Clean document chunking sends only the most relevant snippets to the AI—faster answers and lower token cost.'
      },
      guardrail: {
        label: 'Right-Sized Models',
        detail: 'Simple tasks use fast, economical models while complex analysis routes to frontier Azure OpenAI models.'
      },
      telemetry: {
        label: 'Cost & Speed Tracking',
        detail: 'Application Insights tracks response speed, token usage, and error recovery in real time.'
      }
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

// Responsive Interactive Project Showcase
const showcaseOrder = ['genai', 'calpine', 'ecms', 'clinical'];

const showcaseSystems = {
  genai: {
    caption: 'System Flow · Smart Document Q&A',
    layerTag: 'Azure Private Cloud',
    boundary: 'Private Company Network & Access Control',
    tag: 'Generative AI · FNF India · 2024 – Present',
    title: 'Enterprise AI Q&A & Document Search',
    problem:
      'Teams needed fast, accurate answers from thousands of internal company documents without risking data leaks or made-up AI responses.',
    arch:
      'Automated Azure Blob & Logic Apps ingestion feeding hybrid search in Azure AI Search, connected to Azure OpenAI through secure .NET Core APIs and an Angular web app.',
    outcome:
      'Employees get reliable, source-backed answers in seconds while company permissions (RBAC) and cloud cost controls stay fully enforced.',
    controls: ['Azure OpenAI', 'Azure AI Search', 'RAG Pipelines', '.NET Core API', 'Angular', 'Access Control'],
    defaultNode: 'gateway',
    steps: [
      {
        id: 'client',
        step: 'STEP 01 · USER APP',
        name: 'Angular Web Workspace',
        sub: 'Company login & chat interface',
        detail: 'Business users ask plain-English questions inside an Angular web app protected by existing company sign-in.'
      },
      {
        id: 'ingest',
        step: 'STEP 02 · AUTO-SYNC',
        name: 'Automated Document Sync',
        sub: 'Azure Blob Storage + Logic Apps',
        detail: 'Whenever new files are uploaded, Azure Logic Apps automatically splits, prepares, and indexes them without manual work.'
      },
      {
        id: 'gateway',
        step: 'STEP 03 · SECURITY API',
        name: '.NET Core API Gateway',
        sub: 'Permission checks & safety rules',
        detail: 'Core backend service checks user permissions (RBAC), applies prompt safety rules, and coordinates the AI response.',
        core: true
      },
      {
        id: 'retrieval',
        step: 'STEP 04 · SMART SEARCH',
        name: 'Azure AI Search',
        sub: 'Keyword + meaning search',
        detail: 'Finds the exact paragraphs relevant to the user’s question across large repositories using hybrid vector and keyword search.',
        core: true
      },
      {
        id: 'reasoning',
        step: 'STEP 05 · AI ANSWER',
        name: 'Azure OpenAI',
        sub: 'Source-backed synthesis',
        detail: 'Generates clear, helpful answers strictly from the verified company documents found in Step 04.',
        core: true
      },
      {
        id: 'assurance',
        step: 'STEP 06 · MONITORING',
        name: 'Logs & Cost Tracking',
        sub: 'SQL Server + App Insights',
        detail: 'Tracks response speed, usage costs, and answer quality in Application Insights for full production reliability.'
      }
    ]
  },

  calpine: {
    caption: 'System Flow · High-Volume Cloud Messaging',
    layerTag: 'Event-Driven Azure',
    boundary: 'Azure Event-Driven Messaging Mesh',
    tag: 'Energy Cloud · HansIT Serv · 2023 – 2024',
    title: 'Calpine Energy Solutions Platform',
    problem:
      'Energy systems generate massive streams of live updates—if services are tightly connected, a slowdown in one area can stall the whole platform.',
    arch:
      'Modular .NET 10 microservices exchanging messages asynchronously through Azure Service Bus topics and queues, backed by Cosmos DB, Blob Storage, and Angular.',
    outcome:
      'A resilient, high-throughput energy platform that scales smoothly under heavy traffic and recovers cleanly from isolated faults.',
    controls: ['.NET 10', 'Azure Service Bus', 'Cosmos DB', 'Blob Storage', 'Angular', 'CI/CD & Monitoring'],
    defaultNode: 'broker',
    steps: [
      {
        id: 'portal',
        step: 'STEP 01 · OPERATIONS UI',
        name: 'Angular Control Portal',
        sub: 'Live workflow dashboard',
        detail: 'Gives operations teams real-time visibility into energy workflows, account updates, and system status.'
      },
      {
        id: 'feeds',
        step: 'STEP 02 · LIVE DATA',
        name: 'High-Volume Energy Events',
        sub: 'Continuous data streams',
        detail: 'Captures incoming energy events reliably without making upstream systems wait.'
      },
      {
        id: 'broker',
        step: 'STEP 03 · MESSAGING HUB',
        name: 'Azure Service Bus',
        sub: 'Reliable queues & retry safety',
        detail: 'Acts as a shock absorber between services using topics, queues, and automatic dead-letter retries so no message is lost.',
        core: true
      },
      {
        id: 'compute',
        step: 'STEP 04 · PROCESSING',
        name: '.NET 10 Workers',
        sub: 'Independent microservices',
        detail: 'Fast .NET 10 services process tasks independently in the background and scale automatically during peak demand.',
        core: true
      },
      {
        id: 'storage',
        step: 'STEP 05 · CLOUD STORAGE',
        name: 'Cosmos DB & Blob Storage',
        sub: 'Fast database + file archive',
        detail: 'Stores operational state in globally fast Cosmos DB alongside reliable Azure Blob Storage for large payloads.'
      }
    ]
  },

  ecms: {
    caption: 'System Flow · Secure Enterprise SaaS',
    layerTag: 'Zero-Trust Cloud',
    boundary: 'Governed Cloud SaaS Boundary',
    tag: 'Enterprise SaaS · HansIT Serv · 2022 – 2024',
    title: 'Enterprise Content Management (eCMS)',
    problem:
      'Legacy content systems are hard to update safely, often mix credentials into code, and make troubleshooting production issues slow.',
    arch:
      'Clean modular .NET 10 Web API and MVC Core services paired with Azure Key Vault for secret management and Application Insights for full observability.',
    outcome:
      'Faster feature delivery with modular architecture, zero hardcoded passwords/keys, and rapid production issue diagnosis.',
    controls: ['.NET 10', 'Web API & MVC Core', 'Azure Key Vault', 'App Insights', 'Modular Design', 'CI/CD'],
    defaultNode: 'domain',
    steps: [
      {
        id: 'access',
        step: 'STEP 01 · WEB & API',
        name: 'Enterprise Web Portal',
        sub: 'MVC Core & REST APIs',
        detail: 'Provides clean, role-based web workflows and APIs for managing enterprise content at scale.'
      },
      {
        id: 'domain',
        step: 'STEP 02 · CORE ENGINE',
        name: 'Modular .NET 10 Services',
        sub: 'Clean, maintainable modules',
        detail: 'Separates content, workflow, and user modules cleanly so teams can ship updates without breaking other areas.',
        core: true
      },
      {
        id: 'secrets',
        step: 'STEP 03 · SECRET SAFETY',
        name: 'Azure Key Vault',
        sub: 'Centralized key governance',
        detail: 'Stores all passwords, API keys, and certificates securely outside code using managed cloud identities.',
        core: true
      },
      {
        id: 'telemetry',
        step: 'STEP 04 · DIAGNOSTICS',
        name: 'Application Insights',
        sub: 'End-to-end health tracking',
        detail: 'Monitors live response speeds and traces errors across services so engineers spot and fix issues in minutes.'
      }
    ]
  },

  clinical: {
    caption: 'System Flow · Healthcare & Fast OCR',
    layerTag: 'PHI & Document Pipelines',
    boundary: 'Protected Health Data & OCR Pipeline',
    tag: 'Healthcare & OCR · HealthTech & Knovos · 2016 – 2022',
    title: 'Clinical Data & High-Speed Document OCR',
    problem:
      'Hospital systems store patient records in incompatible formats, and scanning large volumes of PDF/image documents created major slowdowns.',
    arch:
      'C#/.NET ingestion and multithreaded OCR pipelines normalizing HL7, FHIR, and ICD healthcare standards with automated web capture (Puppeteer) and SQL Server.',
    outcome:
      'Reliable, privacy-safe healthcare interoperability across EHR systems—plus up to ~70% faster document and OCR extraction at scale.',
    controls: ['HL7 / FHIR / ICD', 'Patient Privacy (PHI)', '.NET / C#', 'Multithreaded OCR', '~70% Speedup', 'SQL Server'],
    defaultNode: 'engine',
    steps: [
      {
        id: 'sources',
        step: 'STEP 01 · MEDICAL DATA',
        name: 'Hospital & EHR Records',
        sub: 'Structured & scanned files',
        detail: 'Collects patient data and clinical documents arriving from multiple healthcare portals and EHR formats.'
      },
      {
        id: 'capture',
        step: 'STEP 02 · AUTOMATION',
        name: 'Automated Data Capture',
        sub: 'C#/.NET + Puppeteer',
        detail: 'Replaces manual data entry by automatically extracting portal records and parsing embedded files safely.'
      },
      {
        id: 'engine',
        step: 'STEP 03 · HIGH SPEED',
        name: 'Parallel OCR Engine',
        sub: '~70% faster text extraction',
        detail: 'Re-engineered multithreaded OCR and text extraction pipelines to process native and scanned files up to ~70% faster.',
        core: true
      },
      {
        id: 'schema',
        step: 'STEP 04 · STANDARDIZATION',
        name: 'HL7 / FHIR Normalizer',
        sub: 'Clean, unified medical format',
        detail: 'Converts mismatched clinical codes (HL7, FHIR, ICD) into one clean, privacy-safe JSON structure.',
        core: true
      },
      {
        id: 'store',
        step: 'STEP 05 · CLINICAL STORE',
        name: 'Protected SQL Database',
        sub: 'Analytics & care apps',
        detail: 'Safeguards sensitive patient information (PHI) while feeding clean data to downstream healthcare apps.'
      }
    ]
  }
};

let activeSysKey = 'genai';
const showcaseTabs = document.querySelectorAll('.showcase-tab');
const showcaseStage = document.getElementById('showcaseStage');
const bpFlowGrid = document.getElementById('bpFlowGrid');
const dossierPane = document.getElementById('dossierPane');
const diagramCaption = document.getElementById('diagramCaption');
const diagramLayerTag = document.getElementById('diagramLayerTag');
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

function selectFlowStep(sysKey, stepId) {
  const sys = showcaseSystems[sysKey];
  if (!sys) return;
  const step = sys.steps.find((s) => s.id === stepId);
  if (!step) return;

  bpFlowGrid?.querySelectorAll('.bp-node').forEach((btn) => {
    const active = btn.getAttribute('data-step-id') === stepId;
    btn.classList.toggle('is-selected', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (diLabel) diLabel.textContent = `${step.step} — ${step.name}`;
  if (diText) diText.textContent = step.detail;
}

function renderBlueprintGrid(sysKey) {
  const sys = showcaseSystems[sysKey];
  if (!sys || !bpFlowGrid) return;

  const nodesHtml = sys.steps
    .map(
      (s) => `
      <button type="button" class="bp-node ${s.core ? 'is-core' : ''}" data-step-id="${s.id}" aria-pressed="false">
        <span class="bp-node-step">${s.step}</span>
        <span class="bp-node-name">${s.name}</span>
        <span class="bp-node-sub">${s.sub}</span>
      </button>
    `
    )
    .join('');

  bpFlowGrid.innerHTML = `
    <div class="bp-flow-banner">
      <span>${sys.boundary || sys.layerTag}</span>
      <span>Tap any step to inspect</span>
    </div>
    ${nodesHtml}
  `;

  bpFlowGrid.querySelectorAll('.bp-node').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectFlowStep(sysKey, btn.getAttribute('data-step-id'));
    });
  });

  selectFlowStep(sysKey, sys.defaultNode);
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

  bpFlowGrid?.classList.add('is-swapping');
  dossierPane?.classList.add('is-swapping');

  setTimeout(() => {
    if (diagramCaption) diagramCaption.textContent = sys.caption;
    if (diagramLayerTag) diagramLayerTag.textContent = sys.layerTag;
    renderBlueprintGrid(key);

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

    bpFlowGrid?.classList.remove('is-swapping');
    dossierPane?.classList.remove('is-swapping');
  }, 90);

  if (updateHash && history.replaceState) {
    history.replaceState(null, '', `#showcase-${key}`);
  }
}

showcaseTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    selectSystem(tab.getAttribute('data-sys'), true);
    tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });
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

// Initialize from URL hash if present
const hashMatch = window.location.hash.match(/^#showcase-(genai|calpine|ecms|clinical)$/);
if (hashMatch) {
  selectSystem(hashMatch[1], false);
  document.getElementById('showcase')?.scrollIntoView();
} else {
  selectSystem('genai', false);
}

// Skills & Architecture Filter Highlight
const archFilterBtns = document.querySelectorAll('.filter-btn');
const archCols = document.querySelectorAll('#archGrid .arch-col');

function applyArchFilter(cat) {
  archFilterBtns.forEach((btn) => {
    const active = btn.getAttribute('data-arch-filter') === cat;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  archCols.forEach((col) => {
    const colCat = col.getAttribute('data-arch-cat');
    if (cat === 'all') {
      col.classList.remove('is-dimmed', 'is-highlighted');
    } else {
      const match = colCat === cat;
      col.classList.toggle('is-highlighted', match);
      col.classList.toggle('is-dimmed', !match);
    }
  });
}

archFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => applyArchFilter(btn.getAttribute('data-arch-filter')));
});

bindTablistKeyboard(archFilterBtns, (btn) => applyArchFilter(btn.getAttribute('data-arch-filter')));

// Expandable Role Details in Career & Education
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

// Scroll Progress & Active Nav Scroll-Spy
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
