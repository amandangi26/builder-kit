/* ==========================================
   VASUDEV AI â€” KRYPTON BUILDER KIT
   Premium interactive behavior
   ========================================== */
(() => {
  'use strict';

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* ---------- DATA ---------- */
  const projects = {
    krishi: {
      title: 'Krishi Intelligence',
      description:
        'Build a localized agricultural decision-support platform that combines verified weather information, crop knowledge, market data and multilingual AI assistance. The system should support farmers rather than make unverified agricultural decisions on their behalf.',
      features: [
        'Farmer profiles with location and crop information',
        'Weather and forecast integration',
        'Crop-specific knowledge retrieval',
        'Multilingual voice and text assistant',
        'Market price information from trusted sources',
        'Farm activity and advisory history',
        'Source-backed recommendations and uncertainty warnings'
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
      title: 'Health Records Intelligence',
      description:
        'Create a document organization and explanation platform that helps users understand their own medical records. It must preserve privacy and never replace qualified medical professionals.',
      features: [
        'Secure document upload and organization',
        'OCR and structured document extraction',
        'Medical terminology explanations',
        'Chronological record timeline',
        'Search across personal documents',
        'Source references to original pages',
        'Privacy controls and document deletion'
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
      title: 'Personalized Learning OS',
      description:
        'Build an adaptive learning environment that identifies knowledge gaps, organizes curriculum content, generates learning activities and tracks progress over time.',
      features: [
        'Student learning profiles',
        'Curriculum and topic mapping',
        'Knowledge gap identification',
        'Personalized learning paths',
        'Document-grounded RAG assistant',
        'Adaptive assessments',
        'Progress analytics and teacher dashboard'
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
      title: 'JanSetu â€” Civic Intelligence',
      description:
        'Create a multilingual public-service discovery and navigation platform. Help people find official scheme information, understand published eligibility criteria and follow service requests.',
      features: [
        'Searchable public-service directory',
        'Official document ingestion and indexing',
        'Multilingual conversational search',
        'Eligibility checklist based on published rules',
        'Official application links',
        'Service request tracking',
        'Location-aware service discovery'
      ],
      prompt: `Act as a civic technology architect and full-stack engineer.

Build JanSetu â€” Civic Intelligence.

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
      title: 'Urban Waste Intelligence',
      description:
        'Develop a platform that connects citizens, waste operators and municipal teams through structured reporting, location mapping, task assignment and resolution tracking.',
      features: [
        'Location-based waste reporting',
        'Image-based waste category suggestions',
        'Duplicate report detection',
        'Operations dashboard',
        'Collection and task assignment',
        'Resolution verification',
        'Ward-level analytics'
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
      title: 'Repository Intelligence',
      description:
        'Build an engineering assistant that indexes a codebase, maps its architecture, traces dependencies and answers technical questions with references to actual source files.',
      features: [
        'Repository indexing',
        'File and symbol discovery',
        'Architecture visualization',
        'Dependency mapping',
        'Source-referenced code Q&A',
        'Bug investigation workflows',
        'Pull request review assistance'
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
      title: 'Disaster Response Network',
      description:
        'Design a community coordination system for collecting verified incident reports, mapping needs, managing resources and distributing trusted information during emergencies.',
      features: [
        'Geotagged incident reporting',
        'Image and report verification workflow',
        'Map-based incident dashboard',
        'Resource and volunteer directory',
        'Emergency request status',
        'Duplicate and misinformation checks',
        'Offline-friendly reporting'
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
      title: 'Clinical Research Navigator',
      description:
        'Create a research discovery workspace for finding public academic papers, extracting methods and findings, comparing evidence and generating citation-backed summaries.',
      features: [
        'Academic paper discovery',
        'Metadata and abstract extraction',
        'Research question search',
        'Evidence comparison',
        'Citation-backed summaries',
        'Study methodology extraction',
        'Research workspace and collections'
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

  const promptLibrary = {
    discovery: {
      title: 'Understand the problem before coding',
      file: 'discovery.prompt',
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
      title: 'Design a production-minded architecture',
      file: 'architecture.prompt',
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
      title: 'Implement the project incrementally',
      file: 'development.prompt',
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
      title: 'Review the application like a senior engineer',
      file: 'review.prompt',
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
      title: 'Prepare the application for deployment',
      file: 'deployment.prompt',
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

  const toolData = {
    antigravity: {
      kicker: 'AI DEVELOPMENT ENVIRONMENT',
      title: 'Google Antigravity',
      desc: 'Agent-assisted coding, project implementation, debugging and development workflows. Use it to move from idea to working code faster.',
      meta: ['Build', 'Debug', 'Ship'],
      link: 'https://antigravity.google/',
      linkText: 'Explore Antigravity'
    },
    aistudio: {
      kicker: 'MODEL PLAYGROUND',
      title: 'Google AI Studio',
      desc: 'Experiment with Gemini models, test prompts and prototype AI experiences before integrating them into your product.',
      meta: ['Prototype', 'Prompts', 'Gemini'],
      link: 'https://aistudio.google.com/',
      linkText: 'Open AI Studio'
    },
    gemini: {
      kicker: 'AI INTEGRATION',
      title: 'Gemini API',
      desc: 'Connect model capabilities to your own applications through APIs. Build features like summarization, chat, extraction and reasoning.',
      meta: ['API', 'Multimodal', 'Production'],
      link: 'https://ai.google.dev/gemini-api/docs',
      linkText: 'Read documentation'
    },
    firebase: {
      kicker: 'BACKEND PLATFORM',
      title: 'Firebase',
      desc: 'Authentication, Firestore, storage and application services that help you ship real products without heavy backend setup.',
      meta: ['Auth', 'Database', 'Storage'],
      link: 'https://firebase.google.com/docs',
      linkText: 'Explore Firebase'
    },
    cloudrun: {
      kicker: 'DEPLOYMENT',
      title: 'Google Cloud Run',
      desc: 'Deploy containerized services and backend applications with a scalable, production-friendly runtime.',
      meta: ['Deploy', 'Scale', 'Containers'],
      link: 'https://cloud.google.com/run/docs',
      linkText: 'Read documentation'
    },
    github: {
      kicker: 'VERSION CONTROL',
      title: 'GitHub',
      desc: 'Manage repositories, track changes and collaborate with developers. Keep your build history clean and reviewable.',
      meta: ['Repos', 'Collaboration', 'History'],
      link: 'https://github.com/',
      linkText: 'Explore GitHub'
    },
    maps: {
      kicker: 'GEOSPATIAL',
      title: 'Google Maps Platform',
      desc: 'Build location-aware applications and mapping experiences for civic, logistics, and real-world problem solving.',
      meta: ['Maps', 'Location', 'Context'],
      link: 'https://developers.google.com/maps',
      linkText: 'Explore Maps'
    },
    functioncalling: {
      kicker: 'AGENT WORKFLOWS',
      title: 'Gemini Function Calling',
      desc: 'Connect model decisions to application-defined tools and functions so your AI can take structured actions safely.',
      meta: ['Tools', 'Agents', 'Structured'],
      link: 'https://ai.google.dev/gemini-api/docs/function-calling',
      linkText: 'Read documentation'
    }
  };

  const canvasNodeInfo = {
    problem: {
      title: 'Start with a real problem',
      text: 'Every meaningful product starts with a real user, a real constraint, and a problem worth solving.'
    },
    idea: {
      title: 'Shape a focused idea',
      text: 'Turn the problem into a clear product direction with a specific user, outcome, and scope.'
    },
    data: {
      title: 'Ground it in context',
      text: 'Use trusted data, documents, APIs, and real-world signals so the product is useful and reliable.'
    },
    core: {
      title: 'Build the core system',
      text: 'Combine interface, backend, and AI into a working MVP that solves one problem well.'
    },
    ship: {
      title: 'Ship and validate',
      text: 'Deploy, test with real users, and measure whether the product actually helps.'
    },
    learn: {
      title: 'Learn and improve',
      text: 'Use feedback and evidence to refine the product instead of guessing what to build next.'
    }
  };
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- UTIL ---------- */
  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    }[ch]));

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        if (!ok) throw new Error('copy failed');
      }
      showToast('Copied to clipboard');
      return true;
    } catch (e) {
      showToast('Copy unavailable. Please copy manually.');
      return false;
    }
  }

  /* ---------- LOADER ---------- */
  function initLoader() {
    const loader = $('#loader');
    if (!loader) return;
    const hide = () => loader.classList.add('hidden');
    // Let the logo/ring show briefly, then reveal.
    window.addEventListener('load', () => {
      setTimeout(hide, prefersReduced ? 0 : 900);
    });
    // Fallback
    setTimeout(hide, 2200);
  }

  /* ---------- NAVBAR ---------- */
  function initNav() {
    const header = $('#siteHeader');
    const toggle = $('#menuToggle');
    const mobile = $('#mobileMenu');
    const mobileLinks = $$('.mobile-link', mobile || document.createElement('div'));

    const setCompact = () => {
      if (!header) return;
      header.classList.toggle('compact', window.scrollY > 24);
    };
    setCompact();
    window.addEventListener('scroll', setCompact, { passive: true });

    const closeMobile = () => {
      if (!mobile || !toggle) return;
      mobile.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    };
    const openMobile = () => {
      if (!mobile || !toggle) return;
      mobile.classList.add('open');
      toggle.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
    };

    if (toggle) {
      toggle.addEventListener('click', () => {
        const isOpen = mobile && mobile.classList.contains('open');
        if (isOpen) closeMobile(); else openMobile();
      });
    }
    mobileLinks.forEach((a) => a.addEventListener('click', closeMobile));

    // Close mobile on outside click
    document.addEventListener('click', (e) => {
      if (!mobile || !toggle) return;
      if (!mobile.classList.contains('open')) return;
      if (header && header.contains(e.target)) return;
      closeMobile();
    });

    // Active section link
    const links = $$('.nav-link[data-nav]');
    const sections = links.map((l) => $(l.getAttribute('href'))).filter(Boolean);
    const setActive = () => {
      let current = '';
      const offset = 140;
      sections.forEach((sec) => {
        const top = sec.offsetTop - offset;
        const bottom = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) current = '#' + sec.id;
      });
      links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === current));
    };
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();
  }
  /* ---------- COMMAND PALETTE / SEARCH ---------- */
  function initSearch() {
    const overlay = $('#searchOverlay');
    const input = $('#searchInput');
    const results = $('#searchResults');
    const openBtn = $('#openSearch');
    const openBtnMobile = $('#openSearchMobile');
    const closeBtn = $('#closeSearch');
    if (!overlay || !input || !results) return;

    const items = [];

    const add = (type, title, desc, action, keywords) => {
      items.push({ type, title, desc, action, keywords: (keywords || '').toLowerCase() });
    };

    add('Section', 'Project Lab', '8 ambitious AI project blueprints', () => goTo('#projects'), 'projects ideas blueprints bento krishi health civic');
    add('Section', 'Problem Discovery', 'Real-world problems worth solving', () => goTo('#problems'), 'problems research agriculture waste disaster education');
    add('Section', 'Prompt Studio', 'Copy-ready engineering prompts', () => goTo('#prompts'), 'prompts studio ide copy architecture build review deploy');
    add('Section', 'Developer Toolkit', 'Google-first builder stack', () => goTo('#toolkit'), 'tools toolkit gemini firebase antigravity maps github cloud');
    add('Section', 'Build Roadmap', 'From idea to production', () => goTo('#roadmap'), 'roadmap steps ship learn mvp');
    add('Section', 'Learning Library', 'Docs and research references', () => goTo('#resources'), 'resources docs learning library mdn firebase gemini');

    Object.keys(projects).forEach((key) => {
      const p = projects[key];
      add('Project', p.title, p.description.slice(0, 72) + '...', () => { close(); openProject(key); }, p.title + ' ' + p.features.join(' '));
    });

    Object.keys(promptLibrary).forEach((key) => {
      const p = promptLibrary[key];
      add('Prompt', p.file, p.title, () => { close(); goTo('#prompts'); setTimeout(() => selectPromptTab(key), 250); }, p.title + ' ' + p.text);
    });

    Object.keys(toolData).forEach((key) => {
      const t = toolData[key];
      add('Tool', t.title, t.desc.slice(0, 70) + '...', () => { close(); goTo('#toolkit'); setTimeout(() => selectTool(key), 250); }, t.title + ' ' + t.kicker + ' ' + t.desc);
    });

    $$('.lib-item').forEach((a) => {
      const title = $('strong', a)?.textContent?.trim() || a.textContent.trim();
      const desc = $('small', a)?.textContent?.trim() || '';
      add('Resource', title, desc, () => { window.open(a.href, '_blank', 'noopener'); close(); }, title + ' ' + desc + ' ' + (a.dataset.libName || ''));
    });

    let activeIndex = 0;
    let filtered = items.slice(0, 8);

    function goTo(hash) {
      const el = $(hash);
      if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }

    function render(list) {
      filtered = list;
      if (!list.length) {
        results.innerHTML = '<div class="search-empty">No results found. Try a different search.</div>';
        return;
      }
      const groups = {};
      list.forEach((item) => {
        if (!groups[item.type]) groups[item.type] = [];
        groups[item.type].push(item);
      });
      let html = '';
      Object.keys(groups).forEach((type) => {
        html += '<div class="search-group"><div class="search-group-label">' + escapeHTML(type.toUpperCase()) + '</div>';
        groups[type].forEach((item) => {
          const idx = list.indexOf(item);
          html += '<button class="search-item' + (idx === activeIndex ? ' active' : '') + '" data-search-idx="' + idx + '">'
            + '<span class="search-item-icon">' + escapeHTML(type.slice(0, 2).toUpperCase()) + '</span>'
            + '<span class="search-item-text"><strong>' + escapeHTML(item.title) + '</strong><small>' + escapeHTML(item.desc) + '</small></span>'
            + '<span class="search-item-type">' + escapeHTML(type) + '</span></button>';
        });
        html += '</div>';
      });
      results.innerHTML = html;
      $$('.search-item', results).forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.searchIdx);
          if (filtered[idx]) filtered[idx].action();
        });
        btn.addEventListener('mousemove', () => {
          activeIndex = Number(btn.dataset.searchIdx);
          $$('.search-item', results).forEach((b) => b.classList.toggle('active', Number(b.dataset.searchIdx) === activeIndex));
        });
      });
    }

    function open() {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      input.value = '';
      activeIndex = 0;
      render(items.slice(0, 8));
      setTimeout(() => input.focus(), 30);
      document.body.style.overflow = 'hidden';
    }
    function close() {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    openBtn && openBtn.addEventListener('click', open);
    openBtnMobile && openBtnMobile.addEventListener('click', () => { closeMobileNav(); open(); });
    closeBtn && closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      activeIndex = 0;
      if (!q) { render(items.slice(0, 8)); return; }
      const matched = items.filter((it) =>
        it.title.toLowerCase().includes(q) ||
        it.desc.toLowerCase().includes(q) ||
        it.type.toLowerCase().includes(q) ||
        it.keywords.includes(q)
      ).slice(0, 12);
      render(matched);
    });

    document.addEventListener('keydown', (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        overlay.classList.contains('open') ? close() : open();
      }
      if (!overlay.classList.contains('open')) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length) { activeIndex = (activeIndex + 1) % filtered.length; render(filtered); scrollActive(); }
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length) { activeIndex = (activeIndex - 1 + filtered.length) % filtered.length; render(filtered); scrollActive(); }
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[activeIndex]) filtered[activeIndex].action();
      }
    });

    function scrollActive() {
      const active = $('.search-item.active', results);
      if (active) active.scrollIntoView({ block: 'nearest' });
    }

    function closeMobileNav() {
      const mobile = $('#mobileMenu');
      const toggle = $('#menuToggle');
      if (mobile) mobile.classList.remove('open');
      if (toggle) { toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
      document.body.classList.remove('nav-open');
    }
  }
  /* ---------- HERO CANVAS ---------- */
  function initCanvas() {
    const nodes = $$('.node[data-node]');
    const infoTitle = $('#canvasInfoTitle');
    const infoText = $('#canvasInfoText');
    const conns = $$('.conn');
    if (!nodes.length || !infoTitle || !infoText) return;

    const connections = {
      problem: ['problem'],
      idea: ['problem'],
      data: ['problem'],
      core: ['problem', 'idea', 'data'],
      ship: ['core'],
      learn: ['core']
    };
    // Map which paths connect to a node
    const nodeConnections = {
      problem: ['problem-idea', 'problem-data'],
      idea: ['problem-idea', 'idea-core'],
      data: ['problem-data', 'data-core'],
      core: ['idea-core', 'data-core', 'core-ship', 'core-learn'],
      ship: ['core-ship'],
      learn: ['core-learn']
    };

    function setNode(name) {
      nodes.forEach((n) => n.classList.toggle('active', n.dataset.node === name));
      const info = canvasNodeInfo[name];
      if (info) {
        infoTitle.textContent = info.title;
        infoText.textContent = info.text;
      }
      // highlight related connections
      conns.forEach((c) => {
        const from = c.dataset.from;
        const to = c.dataset.to;
        const key = from + '-' + to;
        const active = (nodeConnections[name] || []).includes(key);
        c.classList.toggle('active', active);
        c.style.stroke = active ? 'rgba(26,226,250,0.85)' : '';
        c.style.strokeOpacity = active ? '1' : '';
      });
    }

    nodes.forEach((node) => {
      node.addEventListener('mouseenter', () => setNode(node.dataset.node));
      node.addEventListener('focus', () => setNode(node.dataset.node));
      node.addEventListener('click', () => setNode(node.dataset.node));
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
    });

    // config toggle
    const toggle = $('#configToggle');
    const panel = $('#configPanel');
    if (toggle && panel) {
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        panel.classList.toggle('open', !open);
      });
    }
  }

  /* ---------- PROJECTS: filter + search ---------- */
  function initProjects() {
    const grid = $('#projectGrid');
    const cards = $$('.p-card', grid || document);
    const filters = $$('.filter-pill[data-filter]');
    const search = $('#projectSearch');
    const empty = $('#projectEmpty');
    const clearBtn = $('#clearProjectFilters');
    const count = $('#projectCount');
    if (!grid) return;

    let activeFilter = 'all';
    let query = '';

    function apply() {
      let visible = 0;
      cards.forEach((card) => {
        const cat = card.dataset.category;
        const name = (card.dataset.name || card.textContent).toLowerCase();
        const matchFilter = activeFilter === 'all' || cat === activeFilter;
        const matchQuery = !query || name.includes(query);
        const show = matchFilter && matchQuery;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (count) count.textContent = String(visible);
      if (empty) empty.hidden = visible !== 0;
    }

    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        filters.forEach((b) => b.classList.toggle('active', b === btn));
        apply();
      });
    });

    if (search) {
      search.addEventListener('input', () => {
        query = search.value.trim().toLowerCase();
        apply();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        activeFilter = 'all';
        query = '';
        if (search) search.value = '';
        filters.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
        apply();
      });
    }

    // "Explore the complete project library" action from blueprint: scroll/focus
    // (No extra button in markup; search handles it.)
    apply();
  }
  /* ---------- PROBLEM ACCORDION ---------- */
  function initProblems() {
    const items = $$('.problem-item[data-problem]');
    const nav = $$('.problem-nav-item[data-problem-nav]');
    if (!items.length) return;

    function setActive(index, scroll) {
      items.forEach((item, i) => {
        const active = i === index;
        item.classList.toggle('active', active);
        const trigger = $('.problem-trigger', item);
        if (trigger) trigger.setAttribute('aria-expanded', String(active));
      });
      nav.forEach((btn) => btn.classList.toggle('active', Number(btn.dataset.problemNav) === index));
      if (scroll) {
        const target = items[index];
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 110;
          window.scrollTo({ top: y, behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      }
    }

    items.forEach((item, index) => {
      const trigger = $('.problem-trigger', item);
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        if (isActive) {
          // keep one open; do nothing
          setActive(index, false);
        } else {
          setActive(index, false);
        }
      });
    });

    nav.forEach((btn) => {
      btn.addEventListener('click', () => setActive(Number(btn.dataset.problemNav), true));
    });

    // default first open
    setActive(0, false);
  }

  /* ---------- PROMPT STUDIO ---------- */
  let currentPromptKey = 'discovery';
  function getCurrentPromptText() {
    const editor = $('#promptEditor');
    const code = $('#promptText');
    if (editor && !editor.hidden) return editor.value;
    return code ? code.textContent : '';
  }

  function selectPromptTab(key) {
    const data = promptLibrary[key];
    if (!data) return;
    currentPromptKey = key;
    $$('.studio-file[data-tab]').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === key));
    const title = $('#promptTitle');
    const code = $('#promptText');
    const tabName = $('#studioTabName');
    const editor = $('#promptEditor');
    const customize = $('#customizePrompt');
    if (title) title.textContent = data.title;
    if (code) code.textContent = data.text;
    if (tabName) tabName.textContent = data.file;
    if (editor) {
      editor.value = data.text;
      editor.hidden = true;
    }
    if (code) code.parentElement.style.display = '';
    if (customize) { customize.classList.remove('active'); customize.setAttribute('aria-pressed', 'false'); customize.querySelector('span').textContent = 'Customize'; }
    syncPromptMeta();
  }

  function syncPromptMeta() {
    const text = getCurrentPromptText();
    const lines = text ? text.split('\n').length : 0;
    const chars = text.length;
    const linesEl = $('#studioLines');
    const charsEl = $('#studioChars');
    const gutter = $('#studioGutter');
    if (linesEl) linesEl.textContent = lines + ' lines';
    if (charsEl) charsEl.textContent = chars + ' chars';
    if (gutter) {
      let out = '';
      for (let i = 1; i <= Math.max(lines, 1); i++) out += '<div>' + i + '</div>';
      gutter.innerHTML = out;
    }
  }

  function initPromptStudio() {
    selectPromptTab('discovery');

    $$('.studio-file[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => selectPromptTab(btn.dataset.tab));
    });

    const copyBtn = $('#copyPrompt');
    if (copyBtn) copyBtn.addEventListener('click', () => copyText(getCurrentPromptText()));

    const exportBtn = $('#exportPrompt');
    if (exportBtn) exportBtn.addEventListener('click', () => {
      const key = currentPromptKey || 'prompt';
      const name = (promptLibrary[key] && promptLibrary[key].file) || (key + '.prompt.txt');
      const blob = new Blob([getCurrentPromptText()], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name.replace('.prompt', '.prompt') + '.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 500);
      showToast('Prompt exported');
    });

    const customizeBtn = $('#customizePrompt');
    const editor = $('#promptEditor');
    const pre = $('#promptText') ? $('#promptText').parentElement : null;
    if (customizeBtn && editor && pre) {
      customizeBtn.addEventListener('click', () => {
        const editing = !editor.hidden;
        if (editing) {
          // close editor, apply to display
          const val = editor.value;
          $('#promptText').textContent = val;
          editor.hidden = true;
          pre.style.display = '';
          customizeBtn.classList.remove('active');
          customizeBtn.setAttribute('aria-pressed', 'false');
          customizeBtn.querySelector('span').textContent = 'Customize';
        } else {
          editor.value = getCurrentPromptText();
          editor.hidden = false;
          pre.style.display = 'none';
          customizeBtn.classList.add('active');
          customizeBtn.setAttribute('aria-pressed', 'true');
          customizeBtn.querySelector('span').textContent = 'Preview';
          autoSizeEditor();
          editor.focus();
        }
        syncPromptMeta();
      });

      editor.addEventListener('input', () => {
        autoSizeEditor();
        syncPromptMeta();
      });
    }

    function autoSizeEditor() {
      if (!editor) return;
      editor.style.height = 'auto';
      editor.style.height = Math.max(320, editor.scrollHeight) + 'px';
    }
  }
  /* ---------- TOOLKIT ECOSYSTEM ---------- */
  function selectTool(key) {
    const data = toolData[key];
    if (!data) return;
    const kicker = $('#ecoKicker');
    const title = $('#ecoTitle');
    const desc = $('#ecoDesc');
    const meta = $('#ecoMeta');
    const link = $('#ecoLink');
    const linkText = $('#ecoLinkText');
    if (kicker) kicker.textContent = data.kicker;
    if (title) title.textContent = data.title;
    if (desc) desc.textContent = data.desc;
    if (meta) meta.innerHTML = data.meta.map((m) => '<span class="eco-meta-tag">' + escapeHTML(m) + '</span>').join('');
    if (link) link.href = data.link;
    if (linkText) linkText.textContent = data.linkText;

    $$('.eco-node[data-eco]').forEach((n) => n.classList.toggle('active', n.dataset.eco === key));
    $$('.tool-row[data-tool]').forEach((n) => n.classList.toggle('active', n.dataset.tool === key));
    $$('.eco-lines [data-eco-line]').forEach((line) => {
      const on = line.dataset.ecoLine === key;
      line.classList.toggle('eco-line-active', on);
      line.setAttribute('stroke-opacity', on ? '0.9' : '0.22');
    });
  }

  function initToolkit() {
    const nodes = $$('.eco-node[data-eco]');
    const rows = $$('.tool-row[data-tool]');
    if (!nodes.length && !rows.length) return;

    nodes.forEach((node) => {
      node.addEventListener('mouseenter', () => selectTool(node.dataset.eco));
      node.addEventListener('click', () => selectTool(node.dataset.eco));
      node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectTool(node.dataset.eco); } });
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
    });

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => selectTool(row.dataset.tool));
      row.addEventListener('focus', () => selectTool(row.dataset.tool));
      row.addEventListener('click', () => {
        selectTool(row.dataset.tool);
        const data = toolData[row.dataset.tool];
        if (data) window.open(data.link, '_blank', 'noopener');
      });
    });

    // default
    selectTool('antigravity');
  }
  /* ---------- ROADMAP ---------- */
  function initRoadmap() {
    const steps = $$('.roadmap-step');
    const fill = $('#roadmapFill');
    const timeline = $('#roadmapTimeline');
    if (!steps.length) return;

    // Expand/collapse details
    $$('.roadmap-expand').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const id = btn.getAttribute('aria-controls');
        const body = id ? document.getElementById(id) : null;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (body) body.classList.toggle('open', !expanded);
        const label = btn.querySelector('.roadmap-expand-label');
        if (label) label.textContent = expanded ? 'Details' : 'Hide';
      });
    });

    // Scroll fill + active marker
    function onScroll() {
      if (!timeline || !fill) return;
      const rect = timeline.getBoundingClientRect();
      const viewport = window.innerHeight;
      const total = rect.height;
      const progressed = Math.min(total, Math.max(0, viewport * 0.55 - rect.top));
      const pct = total > 0 ? (progressed / total) * 100 : 0;
      fill.style.height = Math.max(0, Math.min(100, pct)) + '%';

      let activeIndex = 0;
      steps.forEach((step, i) => {
        const r = step.getBoundingClientRect();
        const mid = r.top + r.height * 0.35;
        const visible = mid < viewport * 0.75;
        step.classList.toggle('is-visible', visible);
        if (mid < viewport * 0.55) activeIndex = i;
      });
      steps.forEach((step, i) => step.classList.toggle('active', i === activeIndex));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ---------- LEARNING LIBRARY ---------- */
  function initLibrary() {
    const cats = $$('.library-cat[data-lib]');
    const items = $$('.lib-item[data-lib-cat]');
    const search = $('#librarySearch');
    const empty = $('#libraryEmpty');
    if (!cats.length) return;

    let active = 'all';
    let q = '';

    function apply() {
      let visible = 0;
      items.forEach((item) => {
        const cat = item.dataset.libCat;
        const name = (item.dataset.libName || item.textContent).toLowerCase();
        const matchCat = active === 'all' || cat === active;
        const matchQ = !q || name.includes(q);
        const show = matchCat && matchQ;
        item.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    }

    cats.forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.lib;
        cats.forEach((b) => b.classList.toggle('active', b === btn));
        apply();
      });
    });

    if (search) {
      search.addEventListener('input', () => {
        q = search.value.trim().toLowerCase();
        apply();
      });
    }
    apply();
  }
  /* ---------- PROJECT MODAL ---------- */
  let activeProjectPrompt = '';
  let lastFocusBeforeModal = null;

  function openProject(key) {
    const data = projects[key];
    const modal = $('#projectModal');
    if (!data || !modal) return;
    lastFocusBeforeModal = document.activeElement;
    $('#modalTitle').textContent = data.title;
    $('#modalDescription').textContent = data.description;
    $('#modalFeatures').innerHTML = data.features.map((f) => '<li>' + escapeHTML(f) + '</li>').join('');
    $('#modalPrompt').textContent = data.prompt;
    activeProjectPrompt = data.prompt;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const close = $('#modalClose');
    if (close) close.focus();
  }

  function closeProject() {
    const modal = $('#projectModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
      lastFocusBeforeModal.focus();
    }
  }

  function initModal() {
    const modal = $('#projectModal');
    const closeBtn = $('#modalClose');
    const copyBtn = $('#copyProjectPrompt');
    if (!modal) return;

    $$('.p-link[data-prompt]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openProject(btn.dataset.prompt);
      });
    });

    // also handle inline "Build this" buttons (already have data-prompt)
    $$('[data-prompt]').forEach((btn) => {
      if (btn.classList.contains('p-link')) return;
      btn.addEventListener('click', (e) => {
        const key = btn.dataset.prompt;
        if (!key || !projects[key]) return;
        e.preventDefault();
        openProject(key);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeProject);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeProject(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeProject();
    });

    if (copyBtn) copyBtn.addEventListener('click', () => copyText(activeProjectPrompt));
  }

  // expose for search
  window.__openProject = openProject;
  // local reference for search module
  function expose() { window.openProject = openProject; window.selectPromptTab = selectPromptTab; window.selectTool = selectTool; }
  expose();

  /* ---------- SCROLL REVEAL ---------- */
  function initReveal() {
    const selectors = [
      '.hero-eyebrow', '.hero-title', '.hero-lead', '.hero-actions', '.hero-proof', '.engine-canvas',
      '.section-head', '.project-controls', '.p-card', '.section-note',
      '.problem-sticky', '.problem-item',
      '.studio',
      '.ecosystem', '.tool-row', '.free-tier-note',
      '.roadmap-step',
      '.library-cats', '.library-main',
      '.final-cta-inner'
    ];
    const els = [];
    selectors.forEach((sel) => $$(sel).forEach((el) => { if (!els.includes(el)) els.push(el); }));

    els.forEach((el, i) => {
      el.classList.add('reveal');
      // small stagger for cards/rows
      if (el.classList.contains('p-card') || el.classList.contains('tool-row') || el.classList.contains('problem-item') || el.classList.contains('roadmap-step')) {
        const parent = el.parentElement;
        if (parent) {
          const index = Array.from(parent.children).indexOf(el);
          el.style.setProperty('--delay', Math.min(index, 6) * 70 + 'ms');
        }
      }
    });

    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- INIT ---------- */
  function init() {
    initLoader();
    initNav();
    initSearch();
    initCanvas();
    initProjects();
    initProblems();
    initPromptStudio();
    initToolkit();
    initRoadmap();
    initLibrary();
    initModal();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

