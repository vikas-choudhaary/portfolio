/* ─────────────────────────────────────
   AI AGENT — vikas.portfolio.js
   Knowledge-based portfolio assistant
   with IDE-style interface
   ───────────────────────────────────── */

// ══════════════════════════════════════
//  KNOWLEDGE BASE
// ══════════════════════════════════════
const VIKAS = {
  name: 'Vikas Parihar B',
  role: 'Software Engineer | Java Full Stack Developer | AI & ML Engineer',
  location: 'Bangalore, India',
  email: 'vikaspariharb2004@gmail.com',
  phone: '+91 6363099258',
  linkedin: 'linkedin.com/in/vikaspariharb',
  github: 'github.com/vikaspariharb',
  education_status: 'Final year B.E. student, graduating 2026',
  cgpa: '8.02 / 10',

  summary: `Results-driven CS (AI & ML) engineer with hands-on expertise in Java, Spring Boot, Angular, and full stack development. Strong command of OOP, DSA, REST API design, and relational database management. Builds scalable, production-grade applications spanning intelligent dashboards, real-time analytics platforms, and AI-powered services. Passionate about clean, maintainable code and Agile collaboration.`,

  skills: {
    languages:  ['Java', 'Python', 'C', 'C++'],
    frameworks: ['Spring Boot', 'Angular', 'React'],
    web:        ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Tailwind CSS'],
    databases:  ['MySQL', 'PostgreSQL', 'Supabase', 'SQL'],
    aiml:       ['Machine Learning', 'Deep Learning', 'Natural Language Processing'],
    coreCS:     ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems'],
    tools:      ['REST APIs', 'Git', 'GitHub', 'VS Code'],
  },

  projects: [
    {
      id: 'smart-twin',
      name: 'Smart Twin Bengaluru',
      tech: 'Python · Machine Learning · Full Stack · REST APIs',
      desc: 'Digital Twin platform for real-time city monitoring — traffic, air quality, and weather at urban scale.',
      highlights: [
        'Integrated 5+ live data APIs achieving sub-second dashboard refresh rates',
        'ML predictive analytics pipeline for traffic congestion & air quality forecasting',
        'Interactive geospatial dashboards with drill-down for urban planners',
        'Optimized data ingestion pipelines — measurably reduced data latency',
      ],
    },
    {
      id: 'stock',
      name: 'AI Stock Market Analytics Platform',
      tech: 'React · REST APIs · MySQL · JavaScript',
      desc: 'Full-stack AI-powered market intelligence with real-time charting, candlestick charts, sector heatmaps & trade signals.',
      highlights: [
        'RESTful API layer supporting 100+ concurrent data queries with pagination & filtering',
        'Reusable React component library — candlestick charts, heatmaps, AI trade signal indicators',
        'Optimized MySQL schema — reduced average data retrieval time under load',
        'Authentication middleware & role-based access control for multi-tier users',
      ],
    },
    {
      id: 'supermarket',
      name: 'Supermarket Application',
      tech: 'React · Supabase · MySQL · REST APIs',
      desc: 'Production-ready full-stack dual-portal platform — separate Admin and Customer workflows.',
      highlights: [
        'Admin portal: full CRUD for inventory, pricing, discounts, real-time analytics dashboard',
        'Client portal: product search, category filtering, intuitive seamless shopping UX',
        'Modular component architecture enabling independent Admin/Client portal deployment',
        'Supabase + MySQL integration with optimized concurrent query patterns',
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering — CSE (AI & ML)',
      institution: 'Don Bosco Institute of Technology',
      period: '2022 – 2026',
      score: 'CGPA: 8.02 / 10',
    },
    {
      degree: 'Pre-University Course (PUC)',
      institution: 'RNS PU College',
      period: '2020 – 2022',
      score: '85%',
    },
    {
      degree: 'SSLC — Secondary School',
      institution: 'Akshara International School',
      period: 'Completed 2020',
      score: '73%',
    },
  ],

  certifications: [
    { issuer: 'NPTEL',   name: 'The Joy of Computing using Python' },
    { issuer: 'NPTEL',   name: 'Data Analytics with Python' },
    { issuer: 'NPTEL',   name: 'Industry 4.0 & IIoT' },
    { issuer: 'Infosys', name: 'AI Foundation' },
    { issuer: 'Infosys', name: 'Introduction to AI' },
    { issuer: 'Infosys', name: 'Introduction to NLP' },
  ],
};

// ══════════════════════════════════════
//  RESPONSE ENGINE
// ══════════════════════════════════════

function match(q, terms) {
  return terms.some(t => q.includes(t));
}

function getResponse(rawQuery) {
  const q = rawQuery.toLowerCase().trim();

  if (!q) return null;

  // ── ABOUT / INTRO ──────────────────────────────
  if (match(q, ['who is', 'who are', 'about', 'introduce', 'tell me about vikas', 'overview', 'summary', 'background', 'yourself'])) {
    return {
      type: 'about',
      title: 'ABOUT VIKAS',
      lines: [
        { t: 'key',      v: 'Name    : ' + VIKAS.name },
        { t: 'key',      v: 'Role    : ' + VIKAS.role },
        { t: 'key',      v: 'Location: ' + VIKAS.location },
        { t: 'key',      v: 'Status  : ' + VIKAS.education_status },
        { t: 'empty',    v: '' },
        { t: 'response', v: VIKAS.summary },
      ],
    };
  }

  // ── PROJECTS (all) ─────────────────────────────
  if (match(q, ['all project', 'projects', 'work', 'portfolio', 'what have you built', 'what has he built', 'what did vikas build', 'show project', 'list project'])) {
    const lines = [];
    VIKAS.projects.forEach((p, i) => {
      lines.push({ t: 'key',      v: `[${String(i + 1).padStart(2, '0')}] ${p.name}` });
      lines.push({ t: 'response', v: `     ${p.tech}` });
      lines.push({ t: 'response', v: `     ${p.desc}` });
      lines.push({ t: 'empty',    v: '' });
    });
    return { type: 'projects', title: 'ALL PROJECTS', lines };
  }

  // ── SMART TWIN ────────────────────────────────
  if (match(q, ['smart twin', 'bengaluru', 'digital twin', 'city monitor', 'traffic', 'air quality', 'urban'])) {
    return buildProjectDetail(VIKAS.projects[0]);
  }

  // ── STOCK PLATFORM ────────────────────────────
  if (match(q, ['stock', 'market', 'trading', 'finance', 'candlestick', 'heatmap', 'trade signal', 'stock analytics', 'stock platform'])) {
    return buildProjectDetail(VIKAS.projects[1]);
  }

  // ── SUPERMARKET ───────────────────────────────
  if (match(q, ['supermarket', 'ecommerce', 'e-commerce', 'shopping', 'retail', 'store', 'admin portal', 'client portal'])) {
    return buildProjectDetail(VIKAS.projects[2]);
  }

  // ── SKILLS (general) ──────────────────────────
  if (match(q, ['skill', 'expertise', 'proficien', 'know', 'what can', 'technology', 'stack', 'programming', 'tools', 'tech'])) {
    return buildSkillsResponse();
  }

  // ── JAVA / SPRING ─────────────────────────────
  if (match(q, ['java', 'spring', 'spring boot', 'backend', 'server side', 'server-side'])) {
    return {
      type: 'skill-detail',
      title: 'JAVA & SPRING BOOT',
      lines: [
        { t: 'response', v: 'Vikas is proficient in Java and Spring Boot for backend development.' },
        { t: 'response', v: 'He uses Java for RESTful APIs, microservices, and production-grade server-side applications.' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Core competencies:' },
        { t: 'bullet',   v: '  > REST controllers, JPA / Hibernate, Spring Security' },
        { t: 'bullet',   v: '  > Dependency injection & inversion of control' },
        { t: 'bullet',   v: '  > Object-Oriented Programming & design patterns' },
        { t: 'bullet',   v: '  > Data Structures & Algorithms in Java' },
      ],
    };
  }

  // ── PYTHON / ML / AI ──────────────────────────
  if (match(q, ['python', 'machine learning', 'ml', 'ai', 'deep learning', 'nlp', 'artificial intelligence', 'neural', 'model', 'data science'])) {
    return {
      type: 'skill-detail',
      title: 'AI / ML EXPERTISE',
      lines: [
        { t: 'response', v: 'Vikas has hands-on experience across the full ML lifecycle:' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Languages & Libraries:' },
        { t: 'bullet',   v: '  > Python — primary AI/ML language' },
        { t: 'bullet',   v: '  > Machine Learning, Deep Learning, NLP' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Applied in:' },
        { t: 'bullet',   v: '  > Smart Twin Bengaluru — predictive analytics for traffic & air quality' },
        { t: 'bullet',   v: '  > AI Stock Platform — AI-generated trade signal indicators' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Certifications:' },
        { t: 'bullet',   v: '  > Infosys: AI Foundation, Introduction to AI, Introduction to NLP' },
        { t: 'bullet',   v: '  > NPTEL: Data Analytics with Python, The Joy of Computing' },
      ],
    };
  }

  // ── REACT / FRONTEND ──────────────────────────
  if (match(q, ['react', 'angular', 'frontend', 'front end', 'ui', 'user interface', 'web dev', 'html', 'css', 'javascript'])) {
    return {
      type: 'skill-detail',
      title: 'FRONTEND / WEB DEVELOPMENT',
      lines: [
        { t: 'key',      v: 'Frameworks:' },
        { t: 'bullet',   v: '  > React — component libraries, hooks, state management' },
        { t: 'bullet',   v: '  > Angular — SPAs, services, reactive forms' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Technologies:' },
        { t: 'bullet',   v: '  > HTML5, CSS3, JavaScript (ES6+), Tailwind CSS' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Built with React:' },
        { t: 'bullet',   v: '  > AI Stock Analytics Platform — interactive charts & heatmaps' },
        { t: 'bullet',   v: '  > Supermarket Application — dual-portal responsive UI' },
      ],
    };
  }

  // ── DATABASES ─────────────────────────────────
  if (match(q, ['database', 'mysql', 'postgresql', 'supabase', 'sql', 'db', 'data'])) {
    return {
      type: 'skill-detail',
      title: 'DATABASE EXPERTISE',
      lines: [
        { t: 'key',      v: 'Relational Databases:' },
        { t: 'bullet',   v: '  > MySQL — schema design, query optimization, indexing' },
        { t: 'bullet',   v: '  > PostgreSQL — advanced SQL, performance tuning' },
        { t: 'bullet',   v: '  > Supabase — real-time backend-as-a-service' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Core CS:' },
        { t: 'bullet',   v: '  > DBMS fundamentals, normalization, transactions' },
        { t: 'bullet',   v: '  > Optimized concurrent query patterns (Supermarket App)' },
      ],
    };
  }

  // ── DSA ───────────────────────────────────────
  if (match(q, ['dsa', 'data structure', 'algorithm', 'leetcode', 'competitive', 'problem solving'])) {
    return {
      type: 'skill-detail',
      title: 'DATA STRUCTURES & ALGORITHMS',
      lines: [
        { t: 'response', v: 'Vikas has strong foundations in DSA — a core part of his CS curriculum.' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Topics covered:' },
        { t: 'bullet',   v: '  > Arrays, Linked Lists, Trees, Graphs, Heaps' },
        { t: 'bullet',   v: '  > Sorting, Searching, Dynamic Programming, Backtracking' },
        { t: 'bullet',   v: '  > Time & Space Complexity Analysis (Big-O)' },
        { t: 'empty',    v: '' },
        { t: 'response', v: 'Languages: Java (primary), Python, C, C++' },
      ],
    };
  }

  // ── EDUCATION ─────────────────────────────────
  if (match(q, ['education', 'degree', 'college', 'university', 'study', 'cgpa', 'grade', 'school', 'qualification', 'academic', 'don bosco', 'dbsit', 'rns'])) {
    const lines = [];
    VIKAS.education.forEach(e => {
      lines.push({ t: 'key',      v: e.degree });
      lines.push({ t: 'response', v: '  ' + e.institution });
      lines.push({ t: 'response', v: '  ' + e.period + ' · ' + e.score });
      lines.push({ t: 'empty',    v: '' });
    });
    return { type: 'education', title: 'EDUCATION', lines };
  }

  // ── CERTIFICATIONS ────────────────────────────
  if (match(q, ['certif', 'certification', 'nptel', 'infosys', 'course', 'credential', 'badge'])) {
    const lines = VIKAS.certifications.map(c => ({
      t: 'bullet',
      v: `  [${c.issuer}]  ${c.name}`,
    }));
    return { type: 'certs', title: 'CERTIFICATIONS', lines };
  }

  // ── CONTACT ───────────────────────────────────
  if (match(q, ['contact', 'email', 'phone', 'number', 'reach', 'hire', 'linkedin', 'github', 'connect', 'message', 'get in touch', 'how to'])) {
    return {
      type: 'contact',
      title: 'CONTACT INFO',
      lines: [
        { t: 'key',      v: 'Phone    : ' + VIKAS.phone },
        { t: 'key',      v: 'Email    : ' + VIKAS.email },
        { t: 'key',      v: 'LinkedIn : ' + VIKAS.linkedin },
        { t: 'key',      v: 'GitHub   : ' + VIKAS.github },
        { t: 'empty',    v: '' },
        { t: 'success',  v: 'Vikas is actively seeking full-time Software Engineer roles.' },
        { t: 'success',  v: 'Open to internships and collaborative opportunities.' },
      ],
    };
  }

  // ── WHY HIRE / STRENGTHS ──────────────────────
  if (match(q, ['why hire', 'hire vikas', 'should i hire', 'strengths', 'what makes', 'value', 'good', 'best candidate', 'worth it', 'recommend'])) {
    return {
      type: 'hire',
      title: 'WHY HIRE VIKAS',
      lines: [
        { t: 'key',      v: '01 — Full-Stack Versatility' },
        { t: 'bullet',   v: '  > Java (Spring Boot) backend + React/Angular frontend' },
        { t: 'bullet',   v: '  > End-to-end ownership — from DB schema to UI component' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: '02 — AI / ML Integration' },
        { t: 'bullet',   v: '  > Bridges classical software engineering with AI pipelines' },
        { t: 'bullet',   v: '  > Applied ML in real production-grade projects' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: '03 — Clean Code & Architecture' },
        { t: 'bullet',   v: '  > Modular, maintainable codebases with clear separation of concerns' },
        { t: 'bullet',   v: '  > Optimizes for performance (sub-second APIs, query tuning)' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: '04 — Production-Grade Delivery' },
        { t: 'bullet',   v: '  > 3 complete, deployable projects independently built' },
        { t: 'bullet',   v: '  > Real-world tech stack: React, MySQL, Supabase, REST APIs' },
        { t: 'empty',    v: '' },
        { t: 'success',  v: 'Contact: ' + VIKAS.email + ' · ' + VIKAS.phone },
      ],
    };
  }

  // ── LOCATION ──────────────────────────────────
  if (match(q, ['location', 'where', 'based', 'city', 'bangalore', 'india', 'relocate', 'remote', 'on-site'])) {
    return {
      type: 'info',
      title: 'LOCATION',
      lines: [
        { t: 'key',      v: 'Based in: Bangalore, India' },
        { t: 'empty',    v: '' },
        { t: 'response', v: 'Bangalore is India\'s tech capital — home to major engineering hubs.' },
        { t: 'response', v: 'Vikas is open to: On-site roles in Bangalore, hybrid positions, and fully remote opportunities globally.' },
      ],
    };
  }

  // ── EXPERIENCE / FRESHER ─────────────────────
  if (match(q, ['experience', 'years', 'fresher', 'junior', 'senior', 'intern', 'entry level', 'how long'])) {
    return {
      type: 'info',
      title: 'EXPERIENCE LEVEL',
      lines: [
        { t: 'response', v: 'Vikas is a final-year B.E. student graduating in 2026 — an emerging engineer.' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'What he brings:' },
        { t: 'bullet',   v: '  > 3 independently built production-grade full-stack projects' },
        { t: 'bullet',   v: '  > Applied ML experience across real urban and financial domains' },
        { t: 'bullet',   v: '  > 6 professional certifications (NPTEL + Infosys)' },
        { t: 'bullet',   v: '  > CGPA 8.02/10 in CSE (AI & ML)' },
        { t: 'empty',    v: '' },
        { t: 'response', v: 'Seeking: Full-time Software Engineer or Junior Developer roles. Open to internships.' },
      ],
    };
  }

  // ── REST API / BACKEND ────────────────────────
  if (match(q, ['api', 'rest', 'restful', 'endpoint', 'backend', 'microservice', 'server'])) {
    return {
      type: 'skill-detail',
      title: 'REST API & BACKEND',
      lines: [
        { t: 'response', v: 'Vikas designs and builds RESTful APIs as a core skill.' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Technical highlights:' },
        { t: 'bullet',   v: '  > Smart Twin: integrated 5+ live data APIs, sub-second refresh' },
        { t: 'bullet',   v: '  > Stock Platform: API supporting 100+ concurrent queries' },
        { t: 'bullet',   v: '  > Supermarket: full CRUD REST layer with auth middleware' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Stack: Java (Spring Boot) · Python · REST · Git' },
      ],
    };
  }

  // ── GIT / TOOLS ───────────────────────────────
  if (match(q, ['git', 'github', 'vscode', 'vs code', 'ide', 'version control', 'tools'])) {
    return {
      type: 'skill-detail',
      title: 'DEVELOPER TOOLS',
      lines: [
        { t: 'key',      v: 'Version Control:' },
        { t: 'bullet',   v: '  > Git — branching, merging, pull requests' },
        { t: 'bullet',   v: '  > GitHub — project hosting & collaboration' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Editor / IDE:' },
        { t: 'bullet',   v: '  > VS Code — primary development environment' },
        { t: 'empty',    v: '' },
        { t: 'key',      v: 'Other:' },
        { t: 'bullet',   v: '  > REST API testing, SQL clients, Supabase dashboard' },
      ],
    };
  }

  // ── FALLBACK ──────────────────────────────────
  return {
    type: 'fallback',
    title: 'UNRECOGNIZED QUERY',
    lines: [
      { t: 'error',    v: 'PortfolioAgent: Could not match "' + rawQuery.slice(0, 60) + '"' },
      { t: 'empty',    v: '' },
      { t: 'response', v: 'Try one of the suggested function calls above, or rephrase your question.' },
      { t: 'empty',    v: '' },
      { t: 'key',      v: 'Available queries:' },
      { t: 'bullet',   v: '  > projects, skills, education, certifications' },
      { t: 'bullet',   v: '  > java, python, react, databases, dsa, api' },
      { t: 'bullet',   v: '  > contact, location, experience, why hire' },
    ],
  };
}

function buildProjectDetail(p) {
  const lines = [
    { t: 'key',      v: p.name },
    { t: 'response', v: p.tech },
    { t: 'empty',    v: '' },
    { t: 'response', v: p.desc },
    { t: 'empty',    v: '' },
    { t: 'key',      v: 'Key Highlights:' },
    ...p.highlights.map(h => ({ t: 'bullet', v: '  > ' + h })),
  ];
  return { type: 'project-detail', title: 'PROJECT DETAIL', lines };
}

function buildSkillsResponse() {
  const s = VIKAS.skills;
  return {
    type: 'skills',
    title: 'TECHNICAL SKILLS',
    lines: [
      { t: 'key',      v: 'Languages  : ' + s.languages.join(' · ') },
      { t: 'key',      v: 'Frameworks : ' + s.frameworks.join(' · ') },
      { t: 'key',      v: 'Web        : ' + s.web.join(' · ') },
      { t: 'key',      v: 'Databases  : ' + s.databases.join(' · ') },
      { t: 'key',      v: 'AI / ML    : ' + s.aiml.join(' · ') },
      { t: 'key',      v: 'Core CS    : ' + s.coreCS.join(' · ') },
      { t: 'key',      v: 'Tools      : ' + s.tools.join(' · ') },
    ],
  };
}

// ══════════════════════════════════════
//  CONSOLE RENDERER
// ══════════════════════════════════════

const consoleBody = document.getElementById('console-body');

function addLine(type, content, parent = consoleBody) {
  const row = document.createElement('div');
  row.className = 'console-line console-line--' + type;

  if (type === 'empty') {
    row.classList.add('console-line--empty');
    parent.appendChild(row);
    return row;
  }

  const prompt = document.createElement('span');
  prompt.className = 'console-prompt';
  const prompts = {
    system: '$', input: '>', debug: '⬡', step: '→', response: ' ',
    key: ' ', bullet: ' ', success: '✓', error: '✗', divider: ' ',
  };
  prompt.textContent = prompts[type] || ' ';

  const text = document.createElement('span');
  text.textContent = content;

  row.appendChild(prompt);
  row.appendChild(text);
  parent.appendChild(row);
  return { row, text };
}

function addDivider(label = '') {
  const line = '─'.repeat(label ? 2 : 40);
  const full = label ? `${line} ${label} ${line}` : line;
  addLine('divider', full);
}

function scrollToBottom() {
  consoleBody.scrollTop = consoleBody.scrollHeight;
}

function setStatus(state) {
  const dot  = document.getElementById('status-dot');
  const text = document.getElementById('status-text');
  dot.className = 'ide__status-dot';
  if (state === 'running') {
    dot.classList.add('ide__status-dot--running');
    text.textContent = 'RUNNING';
  } else if (state === 'error') {
    dot.classList.add('ide__status-dot--error');
    text.textContent = 'ERROR';
  } else {
    text.textContent = 'READY';
  }
}

function setBusy(busy) {
  const runBtn   = document.getElementById('btn-run');
  const debugBtn = document.getElementById('btn-debug');
  runBtn.disabled   = busy;
  debugBtn.disabled = busy;
}

function now() {
  return new Date().toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// ══════════════════════════════════════
//  INIT — boot messages
// ══════════════════════════════════════
function bootConsole() {
  addLine('system', 'Initializing vikas.portfolio.js...');
  setTimeout(() => {
    addLine('system', 'Knowledge base loaded: 3 projects · 7 skill categories · 6 certifications');
    setTimeout(() => {
      addLine('system', 'Portfolio AI Agent ready. Type a query or click a function chip above.');
      addLine('empty', '');
      addLine('system', 'Ctrl+Enter to RUN · F5 to DEBUG');
      scrollToBottom();
    }, 350);
  }, 200);
}

// ══════════════════════════════════════
//  RUN — instant response
// ══════════════════════════════════════
function executeQuery(query, debug = false) {
  if (!query.trim()) {
    addLine('error', 'SyntaxError: Empty string passed to ask(). Type a question first.');
    scrollToBottom();
    return;
  }

  setBusy(true);
  setStatus('running');

  const timestamp = now();

  // Echo the input
  addLine('empty', '');
  addLine('input', `ask("${query.slice(0, 80)}${query.length > 80 ? '...' : ''}") ──── ${timestamp}`);
  scrollToBottom();

  if (debug) {
    runDebug(query);
  } else {
    setTimeout(() => {
      const result = getResponse(query);
      if (!result) {
        addLine('error', 'PortfolioAgent returned null — empty query.');
        setStatus('ready');
        setBusy(false);
        scrollToBottom();
        return;
      }
      renderResult(result);
      setStatus('ready');
      setBusy(false);
      scrollToBottom();
    }, 140);
  }
}

function renderResult(result) {
  addDivider(result.title);
  result.lines.forEach(l => addLine(l.t, l.v));
  addDivider();
  addLine('success', `Done in ${(Math.random() * 8 + 2).toFixed(2)}ms`);
}

// ══════════════════════════════════════
//  DEBUG — step-by-step typewriter mode
// ══════════════════════════════════════
function runDebug(query) {
  const steps = [
    { type: 'debug', msg: '[DEBUG] Parsing AST... OK' },
    { type: 'debug', msg: '[DEBUG] Tokenizing query: ' + JSON.stringify(query.split(' ').slice(0, 4).join(' ') + '...') },
    { type: 'step',  msg: '[STEP 1] Running lexical analysis...' },
    { type: 'step',  msg: '[STEP 2] Pattern matching against knowledge base...' },
    { type: 'debug', msg: '[DEBUG] Scanning 18 intent categories...' },
    { type: 'step',  msg: '[STEP 3] Scoring confidence vectors...' },
    { type: 'debug', msg: '[DEBUG] Confidence score: ' + (Math.random() * 0.08 + 0.91).toFixed(4) },
    { type: 'step',  msg: '[STEP 4] Selecting response template...' },
    { type: 'step',  msg: '[STEP 5] Rendering output...' },
  ];

  let delay = 0;
  steps.forEach((s, i) => {
    delay += 180 + i * 40;
    setTimeout(() => {
      addLine(s.type, s.msg);
      scrollToBottom();
    }, delay);
  });

  setTimeout(() => {
    const result = getResponse(query);
    if (!result) {
      addLine('error', 'DebugSession: getResponse() returned null');
      setStatus('error');
      setBusy(false);
      scrollToBottom();
      return;
    }

    addLine('empty', '');
    const titleRow = addLine('step', '[STEP 6] Writing output to console stream...');
    scrollToBottom();

    setTimeout(() => {
      addDivider(result.title);
      typewriterRender(result.lines, () => {
        addDivider();
        addLine('success', `Debug session complete — ${steps.length + result.lines.length} steps executed`);
        setStatus('ready');
        setBusy(false);
        scrollToBottom();
      });
    }, 200);

  }, delay + 300);
}

function typewriterRender(lines, onDone) {
  let i = 0;
  function renderNext() {
    if (i >= lines.length) {
      if (onDone) onDone();
      return;
    }
    const l = lines[i++];
    if (l.t === 'empty') {
      addLine('empty', '');
      scrollToBottom();
      setTimeout(renderNext, 40);
      return;
    }

    const { row, text } = addLine(l.t, '');
    text.classList.add('tw-cursor');
    scrollToBottom();

    const full = l.v;
    let ci = 0;
    const speed = full.length > 60 ? 6 : 14;

    const ticker = setInterval(() => {
      ci += 3;
      text.textContent = full.slice(0, ci);
      scrollToBottom();
      if (ci >= full.length) {
        clearInterval(ticker);
        text.textContent = full;
        text.classList.remove('tw-cursor');
        setTimeout(renderNext, 30);
      }
    }, speed);
  }
  renderNext();
}

// ══════════════════════════════════════
//  INPUT — auto-resize textarea
// ══════════════════════════════════════
const input = document.getElementById('ide-input');

function resizeInput() {
  input.style.height = 'auto';
  input.style.height = input.scrollHeight + 'px';
  // Also resize width based on content
  const len = Math.max(input.value.length, 24);
  input.style.width = Math.min(len * 8.5 + 20, window.innerWidth * 0.55) + 'px';
}

input.addEventListener('input', resizeInput);

// Ctrl+Enter or Enter to RUN, F5 to DEBUG
input.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' && (e.ctrlKey || e.metaKey)) || e.key === 'F5') {
    e.preventDefault();
    const q = input.value.trim();
    if (q) executeQuery(q, e.key === 'F5');
  }
  // Prevent plain Enter from adding newlines
  if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    const q = input.value.trim();
    if (q) executeQuery(q, false);
  }
});

// ══════════════════════════════════════
//  CHIP CLICKS — inject query & run
// ══════════════════════════════════════
document.querySelectorAll('.ide__chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const query = chip.getAttribute('data-query');
    input.value = query;
    resizeInput();
    executeQuery(query, false);
  });
});

// ══════════════════════════════════════
//  BUTTON CLICKS
// ══════════════════════════════════════
document.getElementById('btn-run').addEventListener('click', () => {
  const q = input.value.trim();
  if (!q) {
    addLine('error', 'RuntimeError: ask() called with empty string. Type a query first.');
    scrollToBottom();
    return;
  }
  executeQuery(q, false);
});

document.getElementById('btn-debug').addEventListener('click', () => {
  const q = input.value.trim();
  if (!q) {
    addLine('error', 'DebugError: Cannot debug empty ask() call. Provide a query.');
    scrollToBottom();
    return;
  }
  executeQuery(q, true);
});

document.getElementById('btn-clear').addEventListener('click', () => {
  consoleBody.innerHTML = '';
  addLine('system', 'Console cleared. Ready for new queries.');
  setStatus('ready');
  scrollToBottom();
});

// ══════════════════════════════════════
//  BOOT
// ══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  bootConsole();
});
