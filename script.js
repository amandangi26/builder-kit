
"use strict";

/* ==========================================
   VASUDEV AI — KRYPTON BUILDER KIT
   ========================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ---------- SCROLL REVEALS ---------- */

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealGroups = [
    [".hero-content, .hero-visual", false],
    [".stats .stat", true],
    [".section-heading", false],
    [".project-card", true],
    [".problem-item", true],
    [".prompt-layout", false],
    [".tool-card", true],
    [".roadmap-step", true],
    [".resource-list > a", true],
    [".cta-box, .footer-inner", false]
  ];

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  revealGroups.forEach(([selector, stagger]) => {
    $$(selector).forEach((element, index) => {
      element.classList.add("scroll-reveal");
      if (stagger) {
        element.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
      }
      revealObserver.observe(element);
    });
  });
}

/* ---------- MOBILE NAVIGATION ---------- */

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- PROJECT FILTERS ---------- */

const filterButtons = $$("#projectFilters .filter-btn");
const projectCards = $$(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    projectCards.forEach(card => {
      const visible =
        filter === "all" || card.dataset.category === filter;

      card.hidden = !visible;
    });
  });
});

/* ---------- PROJECT BLUEPRINTS ---------- */

const projects = {
  krishi: {
    title: "Krishi Intelligence",
    description:
      "Build a localized agricultural decision-support platform that combines verified weather information, crop knowledge, market data and multilingual AI assistance. The system should support farmers rather than make unverified agricultural decisions on their behalf.",
    features: [
      "Farmer profiles with location and crop information",
      "Weather and forecast integration",
      "Crop-specific knowledge retrieval",
      "Multilingual voice and text assistant",
      "Market price information from trusted sources",
      "Farm activity and advisory history",
      "Source-backed recommendations and uncertainty warnings"
    ],
    prompt: `Act as a senior product architect and full-stack engineer.

Build Krishi Intelligence, a localized agricultural decision-support platform.

OBJECTIVE:
Help farmers access useful agricultural information using trusted data sources and multilingual AI assistance.

CORE MODULES:
1. Farmer registration and farm profiles.
2. Location-based weather information using a verified weather API.
3. Crop knowledge library with source-backed information.
4. Gemini-powered multilingual question answering.
5. Market price integration using legitimate data sources.
6. Farm activity and advisory history.
7. Responsive farmer dashboard.

TECH STACK:
- React + TypeScript.
- Tailwind CSS.
- Node.js backend.
- Gemini API.
- Firebase or Supabase.
- A suitable weather API.

ENGINEERING REQUIREMENTS:
- Keep API keys server-side.
- Validate external API responses.
- Display source and update timestamps.
- Never invent weather or market prices.
- Clearly distinguish general information from expert advice.
- Support low-bandwidth experiences.
- Include proper loading, error and empty states.

First produce a product specification and architecture.
Then implement the project incrementally.
Do not generate fake production functionality.`
  },

  health: {
    title: "Health Records Intelligence",
    description:
      "Create a document organization and explanation platform that helps users understand their own medical records. It must preserve privacy and never replace qualified medical professionals.",
    features: [
      "Secure document upload and organization",
      "OCR and structured document extraction",
      "Medical terminology explanations",
      "Chronological record timeline",
      "Search across personal documents",
      "Source references to original pages",
      "Privacy controls and document deletion"
    ],
    prompt: `Act as a senior full-stack engineer with experience in privacy-conscious document systems.

Build Health Records Intelligence.

OBJECTIVE:
Help users organize personal medical documents and understand medical terminology.

FEATURES:
1. Secure document uploads.
2. OCR and structured data extraction.
3. Document categorization.
4. Searchable medical record timeline.
5. Gemini-powered terminology explanations.
6. RAG-based search across uploaded documents.
7. Page-level references to original documents.
8. User-controlled document deletion.

REQUIREMENTS:
- Strict authentication and authorization.
- Private storage.
- Server-side AI integration.
- Never expose personal documents to other users.
- Do not diagnose conditions or recommend treatments.
- Clearly identify missing or uncertain extracted information.
- Do not invent values or medical history.
- Maintain audit-friendly error logs without unnecessarily storing sensitive content.

Start with a threat model, data flow and technical specification.
Implement and test one module at a time.`
  },

  learning: {
    title: "Personalized Learning OS",
    description:
      "Build an adaptive learning environment that identifies knowledge gaps, organizes curriculum content, generates learning activities and tracks progress over time.",
    features: [
      "Student learning profiles",
      "Curriculum and topic mapping",
      "Knowledge gap identification",
      "Personalized learning paths",
      "Document-grounded RAG assistant",
      "Adaptive assessments",
      "Progress analytics and teacher dashboard"
    ],
    prompt: `Act as a senior educational technology product architect.

Build Personalized Learning OS.

OBJECTIVE:
Create an adaptive learning platform that helps students understand concepts and identify knowledge gaps.

MODULES:
1. Student and teacher accounts.
2. Subject and curriculum mapping.
3. Learning resource management.
4. Document-grounded AI tutor.
5. Personalized learning roadmaps.
6. Adaptive assessments.
7. Learning progress analytics.
8. Teacher insights dashboard.

AI:
- Gemini API for explanations and question generation.
- Embeddings and retrieval for grounding answers in uploaded resources.
- Structured outputs for assessments and learning plans.

TECH:
React, TypeScript, Tailwind, Node.js, Firebase.

REQUIREMENTS:
- Respect user roles and permissions.
- Keep student data private.
- Include source references for document-grounded responses.
- Avoid claiming an assessment perfectly measures student ability.
- Validate generated educational content.
- Support multiple languages.

Produce a technical architecture and MVP plan first.
Build in independently testable modules.`
  },

  civic: {
    title: "JanSetu — Civic Intelligence",
    description:
      "Create a multilingual public-service discovery and navigation platform. Help people find official scheme information, understand published eligibility criteria and follow service requests.",
    features: [
      "Searchable public-service directory",
      "Official document ingestion and indexing",
      "Multilingual conversational search",
      "Eligibility checklist based on published rules",
      "Official application links",
      "Service request tracking",
      "Location-aware service discovery"
    ],
    prompt: `Act as a civic technology architect and full-stack engineer.

Build JanSetu — Civic Intelligence.

OBJECTIVE:
Make verified public-service information easier to discover and understand.

FEATURES:
1. Searchable public-service directory.
2. Official government document indexing.
3. Multilingual Gemini-powered assistant.
4. Source-grounded eligibility explanations.
5. Official application links.
6. Location-aware service directory.
7. Service request tracking.
8. Accessibility-first interface.

DATA RULES:
- Use official government sources wherever available.
- Show source links and last verified dates.
- Never invent scheme eligibility requirements.
- Clearly communicate when information is incomplete.
- Do not collect unnecessary personal data.
- Never imply government affiliation or official approval.

TECH:
React, TypeScript, Node.js, Gemini API, Firebase.

Begin with a source-data strategy and threat model.
Then define and implement the MVP.`
  },

  waste: {
    title: "Urban Waste Intelligence",
    description:
      "Develop a platform that connects citizens, waste operators and municipal teams through structured reporting, location mapping, task assignment and resolution tracking.",
    features: [
      "Location-based waste reporting",
      "Image-based waste category suggestions",
      "Duplicate report detection",
      "Operations dashboard",
      "Collection and task assignment",
      "Resolution verification",
      "Ward-level analytics"
    ],
    prompt: `Act as a senior smart-city platform architect.

Build Urban Waste Intelligence.

OBJECTIVE:
Improve visibility and coordination in community waste reporting and collection.

MODULES:
1. Citizen reporting application.
2. Geotagged image and description uploads.
3. AI-assisted waste categorization.
4. Duplicate and spam detection.
5. Operations dashboard for authorized teams.
6. Task assignment and status tracking.
7. Resolution evidence.
8. Ward-level analytics.

TECH:
React, TypeScript, Node.js, Gemini API, Firebase, Maps integration.

REQUIREMENTS:
- Obtain location permission only when needed.
- Protect user identity and uploaded images.
- AI classification must be reviewed when uncertain.
- Include report moderation.
- Prevent unauthorized status changes.
- Provide a clear audit trail.
- Include accessibility and low-bandwidth support.

Do not build a fake map or pretend reports were sent to a municipality.
Create a realistic working prototype with clearly labeled demo data where live municipal integrations are unavailable.`
  },

  repository: {
    title: "Repository Intelligence",
    description:
      "Build an engineering assistant that indexes a codebase, maps its architecture, traces dependencies and answers technical questions with references to actual source files.",
    features: [
      "Repository indexing",
      "File and symbol discovery",
      "Architecture visualization",
      "Dependency mapping",
      "Source-referenced code Q&A",
      "Bug investigation workflows",
      "Pull request review assistance"
    ],
    prompt: `Act as a senior developer tools engineer.

Build Repository Intelligence.

OBJECTIVE:
Create a codebase understanding platform for software engineering teams.

MODULES:
1. GitHub repository connection with least-privilege access.
2. Repository file indexing.
3. Symbol and dependency discovery.
4. Architecture visualization.
5. Gemini-powered source-grounded code Q&A.
6. File and line references.
7. Bug investigation assistant.
8. Pull request review support.

REQUIREMENTS:
- Respect repository permissions.
- Do not execute untrusted code automatically.
- Clearly distinguish source facts from AI inferences.
- Include file and line references wherever possible.
- Avoid uploading private repositories without explicit authorization.
- Protect access tokens.
- Support large repositories with incremental indexing.

Start with architecture, indexing strategy and security boundaries.
Then implement a functional MVP.`
  },

  disaster: {
    title: "Disaster Response Network",
    description:
      "Design a community coordination system for collecting verified incident reports, mapping needs, managing resources and distributing trusted information during emergencies.",
    features: [
      "Geotagged incident reporting",
      "Image and report verification workflow",
      "Map-based incident dashboard",
      "Resource and volunteer directory",
      "Emergency request status",
      "Duplicate and misinformation checks",
      "Offline-friendly reporting"
    ],
    prompt: `Act as a disaster technology and geospatial systems architect.

Build Disaster Response Network.

OBJECTIVE:
Support community-level emergency coordination using verified information.

MODULES:
1. Geotagged incident reporting.
2. Incident verification and moderation.
3. Map-based operational dashboard.
4. Resource and volunteer coordination.
5. Request and resolution tracking.
6. Trusted information publishing.
7. Offline-friendly report submission.
8. Authorized administrator dashboard.

TECH:
React, TypeScript, Node.js, Firebase, geospatial APIs and Gemini API.

SAFETY:
- Do not label unverified reports as confirmed.
- Never replace official emergency alerts.
- Display timestamps and verification status.
- Protect vulnerable users' precise locations.
- Prevent public exposure of sensitive reports.
- Require human review before critical information is broadcast.
- Design graceful failure for network outages.

Produce a safety analysis and data architecture first.
Then build a tested MVP.`
  },

  research: {
    title: "Clinical Research Navigator",
    description:
      "Create a research discovery workspace for finding public academic papers, extracting methods and findings, comparing evidence and generating citation-backed summaries.",
    features: [
      "Academic paper discovery",
      "Metadata and abstract extraction",
      "Research question search",
      "Evidence comparison",
      "Citation-backed summaries",
      "Study methodology extraction",
      "Research workspace and collections"
    ],
    prompt: `Act as a research software architect.

Build Clinical Research Navigator.

OBJECTIVE:
Help researchers explore published academic literature with traceable evidence.

MODULES:
1. Search public scholarly sources through permitted APIs.
2. Retrieve paper metadata and abstracts.
3. Organize research collections.
4. Extract methodology and findings.
5. Compare papers by research question.
6. Generate citation-backed summaries.
7. Highlight conflicting findings and limitations.

REQUIREMENTS:
- Use authorized research APIs.
- Respect copyright and licensing.
- Link to original publications.
- Never invent papers or citations.
- Separate an author's findings from AI interpretation.
- Show publication dates and study limitations.
- Never present research summaries as personal medical advice.

Create the data model and source strategy first.
Then implement the discovery and evidence workflow.`
  }
};

/* ---------- PROJECT MODAL ---------- */

const modal = $("#projectModal");
const modalClose = $("#modalClose");
let activeProjectPrompt = "";

function openProject(key) {
  const project = projects[key];
  if (!project) return;

  $("#modalTitle").textContent = project.title;
  $("#modalDescription").textContent = project.description;
  $("#modalFeatures").innerHTML = project.features
    .map(feature => `<li>${escapeHTML(feature)}</li>`)
    .join("");

  $("#modalPrompt").textContent = project.prompt;
  activeProjectPrompt = project.prompt;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$$("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    openProject(button.dataset.prompt);
  });
});

modalClose.addEventListener("click", closeProject);

modal.addEventListener("click", event => {
  if (event.target === modal) closeProject();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeProject();
  }
});

/* ---------- SAFE HTML ESCAPING ---------- */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

/* ---------- TOAST ---------- */

let toastTimeout;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

/* ---------- CLIPBOARD ---------- */

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();

      const copied = document.execCommand("copy");
      textarea.remove();

      if (!copied) throw new Error("Clipboard unavailable");
    }

    showToast("Copied successfully!");
  } catch (error) {
    console.error("Copy failed:", error);
    showToast("Copy unavailable. Please select the text manually.");
  }
}

$("#copyProjectPrompt").addEventListener("click", () => {
  if (activeProjectPrompt) copyText(activeProjectPrompt);
});

/* ---------- PROMPT LIBRARY ---------- */

const promptLibrary = {
  discovery: {
    title: "Understand the problem before coding",
    text: `Act as a product researcher and senior software engineer.

I want to solve this problem:
[DESCRIBE THE REAL PROBLEM]

Do not start coding.

First:
1. Identify the target users and their actual pain points.
2. Separate verified facts from assumptions.
3. Suggest questions for user interviews.
4. Analyze existing alternatives and their limitations.
5. Define a realistic MVP and measurable success criteria.
6. Identify privacy, safety and accessibility concerns.

Return a structured product discovery document.
Challenge weak assumptions instead of agreeing with everything.`
  },

  architecture: {
    title: "Design a production-minded architecture",
    text: `Act as a senior software architect.

My project:
[PROJECT DESCRIPTION]

Propose a practical architecture.

Cover:
1. Frontend and user interface.
2. Backend services and APIs.
3. AI model integration.
4. Database and data model.
5. Authentication and authorization.
6. External integrations.
7. Deployment architecture.
8. Security and privacy boundaries.
9. Scalability and expected bottlenecks.
10. Testing strategy.

Prefer simple, maintainable architecture over unnecessary complexity.

Explain your technology choices and their trade-offs.
Do not begin implementation until the architecture is reviewed.`
  },

  build: {
    title: "Implement the project incrementally",
    text: `Act as a senior full-stack engineer working in my existing repository.

Project:
[PROJECT NAME AND REQUIREMENTS]

Use:
- React and TypeScript.
- Tailwind CSS.
- Node.js backend where required.
- Gemini API for AI capabilities.
- Firebase or Supabase where appropriate.

Before coding:
1. Inspect the existing project.
2. Understand its conventions.
3. Identify missing dependencies.
4. Present an implementation plan.

Implementation:
- Build one feature at a time.
- Use reusable components.
- Implement real functionality.
- Add validation and proper error states.
- Keep secrets server-side.
- Avoid unnecessary dependencies.
- Do not delete working functionality without justification.

After each feature, run relevant tests and report what was verified.`
  },

  review: {
    title: "Review the application like a senior engineer",
    text: `Act as an independent senior software engineer.

Review this project:
[PROJECT CONTEXT]

Inspect:
1. Security and authorization.
2. API key handling.
3. Input validation.
4. Data integrity.
5. Runtime and logical errors.
6. API failure handling.
7. Performance.
8. Accessibility.
9. Test coverage.
10. Maintainability.

For each issue:
- Explain the impact.
- Identify the affected file.
- Describe the root cause.
- Suggest the smallest safe fix.
- Verify the fix with an appropriate test.

Do not claim something is fixed unless it has actually been tested.
Do not rewrite the entire application unnecessarily.`
  },

  deploy: {
    title: "Prepare the application for deployment",
    text: `Act as a DevOps and application reliability engineer.

Prepare this application for deployment:
[PROJECT CONTEXT]

Check:
1. Production build.
2. Environment variables.
3. Secret management.
4. API configuration.
5. Authentication settings.
6. Database security rules.
7. CORS and allowed origins.
8. Error handling.
9. Logging and monitoring.
10. Deployment configuration.

Provide a deployment checklist.
Identify every manual step and any potential cost.
Never expose secrets in frontend bundles or Git history.

Only mark deployment successful after verifying the live application.`
  }
};

const promptTabs = $$(".prompt-tab");

promptTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    promptTabs.forEach(item => item.classList.remove("active"));
    tab.classList.add("active");

    const prompt = promptLibrary[tab.dataset.tab];
    $("#promptTitle").textContent = prompt.title;
    $("#promptText").textContent = prompt.text;
  });
});

$("#copyPrompt").addEventListener("click", () => {
  copyText($("#promptText").textContent);
});

/* ---------- FOOTER YEAR ---------- */

const year = new Date().getFullYear();
document.title = `AI Builder Kit | Vasudev AI × KRYPTON`;
console.info(`Vasudev AI Builder Kit initialized · ${year}`);
