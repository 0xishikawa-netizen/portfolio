import { formatMonth, formatMonthInText } from '../lib/period'
import {
  CERTIFICATION_DATES,
  EXPERIENCE_YEARS,
  FACTS,
  projectMonths,
  VUE_PROJECT_MONTHS,
} from './facts'
import { TECHNOLOGIES } from './technologies'
import type { SiteContent } from './types'

const SQL_IMPROVEMENT = `Minutes → ~${FACTS.sqlAfterSeconds}`
const CAREER_START = formatMonthInText('en', FACTS.careerStart)
const AI_START_TEXT = formatMonthInText('en', FACTS.aiDrivenStart)
const RESERVATION_START = formatMonthInText('en', FACTS.reservationStart, true)
const AI_START = formatMonth('en', FACTS.aiDrivenStart)

/**
 * 英語のコンテンツ。事実は `ja.ts` と同じに保つ。
 * 編集する前に docs/CONTENT_GUIDE.md を読む。
 */
const en: SiteContent = {
  resume: {
    title: 'Résumé',
    summaryTitle: 'Summary',
    skillsTitle: 'Technologies used at work',
    careerTitle: 'Work history',
    personalTitle: 'Personal projects',
    download: 'Download résumé (PDF)',
  },
  meta: {
    title: 'Tatsuya Ishikawa | Software Engineer / Full-Stack Engineer',
    description:
      'Portfolio of Tatsuya Ishikawa, a software engineer and full-stack engineer in Fukuoka, Japan: business web applications across screens, APIs and database, SQL performance tuning, standardizing AI-assisted development, and personal projects with generative AI, RAG and MCP.',
    ogImageAlt: 'Tatsuya Ishikawa — Software Engineer / Full-Stack Engineer',
  },

  ui: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary navigation',
    breadcrumbs: 'Breadcrumb',
    switchToLanguage: '日本語',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    backToTop: 'Back to top',
    nextCaseStudy: 'Next',
    details: 'Details',
    technologies: 'Technologies',
    print: 'Print this page / save as PDF',
    repository: 'Source code (GitHub)',
    sectionLabels: {
      overview: 'Overview',
      challenge: 'Background and challenges',
      role: 'My role',
      approach: 'Approach',
      implementation: 'Implementation and decisions',
      results: 'Results',
      learnings: 'Learnings',
    },
    catHero: 'Cat. Click to ask the AI assistant',
    catFooter: 'A sleeping cat (click to wake it)',
    motionStop: 'Stop animations',
    motionPlay: 'Play animations',
  },

  nav: [
    { href: '/', label: 'Home' },
    { href: '/career', label: 'Career' },
    { href: '/achievements', label: 'Achievements' },
    { href: '/skills', label: 'Skills' },
    { href: '/projects', label: 'Projects' },
    { href: '/profile', label: 'Profile' },
    { href: '/assistant', label: 'Ask AI' },
  ],

  home: {
    name: 'Tatsuya Ishikawa',
    nameAlt: '石川 達哉',
    role: 'Software Engineer / Full-Stack Engineer',
    lead: 'Solving business problems with full-stack and AI-assisted development.',
    intro:
      'I have built business web applications across the frontend, backend and database, working from detailed design through implementation and testing. I also tune SQL performance and have worked on standardizing AI-assisted development; in personal projects I build applications with generative AI, RAG and MCP.',
    facts: [
      { label: 'Location', value: 'Fukuoka, Japan' },
      {
        label: 'Software engineer',
        value: `Since ${formatMonthInText('en', FACTS.careerStart, true)} (~${EXPERIENCE_YEARS} yrs)`,
      },
      { label: 'Domains', value: 'Insurance · Energy · Public sector' },
      {
        label: 'Scope',
        value: 'Cross-stack development (detailed design, implementation, testing)',
      },
    ],
    strengthsTitle: 'Strengths',
    strengths: [
      {
        href: '/career',
        title: 'Full-stack development (UI, API, database)',
        body: 'I take a feature through screens, web APIs, business logic, SQL and unit tests, from revising detailed design documents to implementation and testing.',
        tech: 'TypeScript / Vue.js · Java / Spring Boot · MyBatis · PostgreSQL',
      },
      {
        href: '/achievements/sql-performance',
        title: 'Technical problem solving and performance tuning',
        body: `I analyzed execution plans and cut SQL that took several minutes to about ${FACTS.sqlAfterSeconds} seconds. I also analyze root causes of defects and point out design inconsistencies.`,
        tech: 'EXPLAIN ANALYZE · SQL tuning · PL/pgSQL functions and views',
      },
      {
        href: '/achievements/ai-development-standard',
        title: 'AI-assisted development and process improvement',
        body: 'To help AI agents work reliably, I set up context, conventions and procedures in CLAUDE.md, Rules and Skills, covering scope control through diff review.',
        tech: 'Claude Code · Context design · Explicit prohibitions · Diff review',
      },
      {
        href: '/projects/portfolio',
        title: 'Generative AI application development',
        body: 'I built a RAG assistant that answers only from public information, with streaming answers, input validation, personal-data masking and usage limits.',
        tech: 'Gemini API · Embeddings · Vector search · RAG (personal project)',
      },
      {
        href: '/projects/aether',
        title: 'AI tool integration and safe data operations',
        body: 'I built a Remote MCP server that lets AI clients log meals. Dry runs, idempotency keys and two-step deletion with a confirmation ID prevent mistakes and duplicate entries.',
        tech: 'MCP · Idempotency · Dry run · Vitest (personal project)',
      },
    ],
    catHint: 'Click the cat to ask the AI',
    cards: [
      {
        href: '/achievements',
        title: 'Achievements',
        body: 'Performance work, defect fixing and team development rules.',
      },
      {
        href: '/career',
        title: 'Career',
        body: 'Projects, what I was responsible for and phases.',
      },
      {
        href: '/skills',
        title: 'Skills',
        body: 'Professional and personal stack, and what I study.',
      },
      { href: '/projects', title: 'Projects', body: 'Aether, this site and a reservation system.' },
      {
        href: '/profile',
        title: 'Profile',
        body: 'What I value in development, and what is next.',
      },
      { href: '/assistant', title: 'Ask AI', body: 'Ask about my career and work.' },
    ],
  },

  profile: {
    title: 'Profile',
    lead: 'What I value in development, and where I want to go next.',
    principlesTitle: 'How I work',
    principles: [
      {
        title: 'Check the spec before building',
        body: 'Compare designs, specs and existing code, map the impact of anything unclear and confirm it.',
      },
      {
        title: 'Isolate the cause',
        body: 'Trace UI, API and SQL in turn to find where behavior departs from expectations.',
      },
      {
        title: 'Measure, then improve',
        body: 'Use execution plans and timings, and confirm that the results returned stay the same.',
      },
      {
        title: 'Share with the team',
        body: 'Turn what I learn into shared code, guides and development rules.',
      },
    ],
    backgroundTitle: 'Before engineering',
    background: `I worked as an acupuncturist in treatment practice, and became a software engineer in ${CAREER_START}.`,
    nextTitle: 'Where I am heading',
    next: 'Building on experience from frontend to database, I want to take a deeper part in designing and developing web applications, and to work on cloud-based development and products that incorporate generative AI.',
  },

  achievements: {
    title: 'Achievements',
    lead: 'To respect confidentiality, client names, system names and business code are omitted. Challenges, approaches and outcomes are described in general terms.',
    metricsTitle: 'Key numbers',
    metrics: [
      {
        value: `${FACTS.screens}`,
        unit: 'screens',
        label: 'New screens built',
        detail: 'UI, web API and SQL through unit tests',
      },
      {
        value: SQL_IMPROVEMENT,
        unit: 's',
        label: 'SQL processing time',
        detail: 'Improved list and aggregation queries',
      },
      {
        value: `${FACTS.dbFunctions}`,
        label: 'PL/pgSQL functions',
        detail: 'Implemented from design documents',
      },
      { value: `${FACTS.dbViews}`, label: 'Views', detail: 'Used by aggregation screens and more' },
    ],
    footnote:
      '* The exact pre-optimization runtime was not recorded, so it is described as "several minutes". No improvement ratio is claimed for that one.',
  },

  projects: {
    title: 'Projects',
    lead: 'Things I design and build outside work. None of them is a commercial service.',
  },

  assistant: {
    title: 'Ask AI',
    lead: 'A personal-project demo that answers questions about my career and work from the public information on this site only.',
  },

  caseStudies: [
    {
      slug: 'business-web-app',
      kind: 'work',
      category: 'Business web application',
      title: 'Building a large-scale business web application',
      summary: `On a new public-sector business web application, I built ${FACTS.screens} new screens (UI, API, SQL and unit tests), implemented access control and locking, and raised inconsistencies in the design.`,
      highlights: [
        { value: `${FACTS.screens}`, unit: 'screens', label: 'Built new' },
        { value: `~${FACTS.apisPerScreen}`, unit: 'APIs', label: 'Per screen' },
        { value: `${FACTS.sharedFunctions}+`, label: 'Shared functions and routines (approx.)' },
      ],
      overview:
        'I am a developer on a large-scale, newly built business web application in the public sector. Working from detailed design documents, I own screens, web APIs, business logic, SQL and unit tests end to end.',
      challenge: [
        'A large number of screens and business rules had to be implemented with consistent quality.',
        'Requirements such as access control and concurrency control had to behave consistently across screens.',
        'Design documents, specifications and existing code could drift apart, so inconsistencies needed to be caught before implementation.',
      ],
      role: [
        'Developer responsible for design-document fixes, implementation and unit testing',
        `Delivered ${FACTS.screens} new screens (UI, web APIs, SQL and tests)`,
        'Improved shared components; investigated and fixed project-wide shared-feature bugs',
        'Proposed improvements to designers and aligned on specs',
      ],
      approach: [
        'Cross-checked design documents, specs and existing code before implementing; scoped the impact of inconsistencies and proposed fixes to the designers.',
        'Clarified ambiguous specs with stakeholders up front to avoid rework.',
        'Extracted logic that recurred across screens into shared utilities, balancing quality and speed.',
      ],
      implementation: [
        'Built list, search, create/edit, modal, hierarchical view, file upload and validation screens with Thymeleaf, Alpine.js and Tabulator.js',
        'Implemented web APIs, DTOs and business logic in a Controller / Service / Mapper structure, with SQL in MyBatis',
        'Implemented optimistic-locking concurrency control and role/department-based access control',
        'Wrote shared Java / JavaScript utilities used across the team',
        'Unit tests and test data, defect investigation and fixes',
      ],
      results: [
        `Owned ${FACTS.screens} new screens from UI, API and SQL implementation through unit testing`,
        'Caught design gaps and spec inconsistencies during implementation and turned them into fix proposals',
        'Was individually entrusted with investigating and fixing project-wide shared-feature issues',
        'Wrote and walked new team members through an implementation guide to support onboarding',
      ],
      learnings: [
        'Understanding every layer is what makes fast root-cause isolation possible.',
        'The earlier a design inconsistency is raised, the cheaper it is to fix.',
        'Shared code only empowers a team when it ships with documentation people actually use.',
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'MyBatis',
        'JavaScript',
        'Thymeleaf',
        'Alpine.js',
        'Tabulator.js',
        'PostgreSQL',
      ],
      notes: [
        'Client names, system names, actual screens and source code are omitted for confidentiality.',
        'This describes my scope as a developer — not system-wide architecture or project leadership.',
      ],
      visual: 'web-app',
    },
    {
      slug: 'sql-performance',
      kind: 'work',
      category: 'SQL performance',
      title: 'SQL performance tuning and database objects',
      summary: `I analyzed the execution plans of list and aggregation queries that took several minutes and brought them down to about ${FACTS.sqlAfterSeconds} seconds. I also implemented ${FACTS.dbFunctions} functions and ${FACTS.dbViews} views.`,
      highlights: [
        { value: SQL_IMPROVEMENT, unit: 's', label: 'List & aggregation' },
        { value: `${FACTS.dbFunctions}`, label: 'Functions' },
        { value: `${FACTS.dbViews}`, label: 'Views' },
      ],
      overview:
        'I improved SQL behind list and aggregation features of a business web application that took several minutes to respond. I also implemented PostgreSQL functions (PL/pgSQL) and views from design specifications for aggregation screens and more.',
      challenge: [
        'With large data volumes, list and aggregation features involving joins took several minutes to respond.',
        'The queries were complex enough that the bottleneck could not be found by intuition alone.',
        'Performance had to improve without changing the results returned.',
      ],
      role: [
        'SQL implementation and performance tuning for my features',
        `Implemented ${FACTS.dbFunctions} PL/pgSQL functions and ${FACTS.dbViews} views`,
        'Reworked processing where performance problems appeared',
      ],
      approach: [
        'Captured execution plans with EXPLAIN ANALYZE to identify the nodes with the highest cost and time.',
        'Validated each change in a hypothesis → change → re-check-the-plan loop.',
        'Compared results before and after to confirm both speed and correctness.',
      ],
      implementation: [
        'Consolidated filter conditions to narrow the target data early',
        'Used temporary tables to avoid recomputing intermediate results',
        'In other tuning work: revisited filtering and duplicate fetches, and used CTE MATERIALIZED hints',
        'Implemented aggregation functions and views from specs, reworking the approach during implementation where performance issues appeared',
      ],
      results: [
        `Cut list and aggregation processing from several minutes to about ${FACTS.sqlAfterSeconds} seconds`,
        `Implemented ${FACTS.dbFunctions} PL/pgSQL functions and ${FACTS.dbViews} views`,
      ],
      learnings: [
        'Performance work should be driven by execution plans and measurements, not guesses.',
        'Verifying that results are unchanged matters as much as speed.',
        'Place logic deliberately between the database and the application.',
      ],
      technologies: ['PostgreSQL', 'SQL', 'PL/pgSQL', 'EXPLAIN ANALYZE'],
      notes: [
        'Real SQL, table definitions, business data and internal architecture are not disclosed.',
        'The exact pre-optimization runtime was not recorded, so it is described as "several minutes". No improvement ratio is claimed for that one.',
        'The SQL shown is a standalone sample written to explain the idea — not business code.',
      ],
      visual: 'performance',
    },
    {
      slug: 'ai-development-standard',
      kind: 'work',
      category: 'AI-assisted development',
      title: 'Standardizing AI-assisted development with Claude Code',
      summary:
        'As the team moved to AI-assisted development, I was responsible for creating CLAUDE.md, project-specific Rules and workflow Skills — turning context for the AI and quality control of generated code into a shared team process.',
      highlights: [
        { value: 'CLAUDE.md', label: 'Rules / Skills authored' },
        { value: `Since ${AI_START}`, label: 'Claude Code at work' },
      ],
      overview: `When the team moved to AI-assisted development with Claude Code in ${AI_START_TEXT}, I was responsible for the context and rules given to the AI and shared them as a team process.`,
      challenge: [
        "The AI didn't know the project's conventions, design documents or existing patterns, so it could produce code inconsistent with the codebase.",
        'Depending on how requests were phrased, changes risked spreading beyond the intended scope.',
        'How members used and verified the AI risked varying from person to person.',
      ],
      role: [
        'Authored project-specific rules and documented coding conventions',
        'Organized prohibited practices and database-related rules',
        'Improved how context is provided to the AI',
        'Quality control of generated code and knowledge sharing with the team',
      ],
      approach: [
        'Structured what the AI receives into three layers: always-on premises (CLAUDE.md), area-specific conventions (Rules) and task procedures (Skills).',
        'Documented what not to do as clearly as what to do.',
        'Built the process on the premise that every generated change is reviewed by a human and verified through diffs and tests.',
      ],
      implementation: [
        'CLAUDE.md: defined how to consult design documents, DB design documents and existing source code',
        'Rules: documented coding conventions, existing implementation patterns, shared-component usage, DB rules and prohibited practices',
        'Skills: defined the procedure investigate → assess impact → implement → test → review diff',
        'Controlled implementation scope and reviewed diffs to prevent unintended changes',
        'Shared the rules and usage with the team and refined them in practice',
        'Worked on an environment where AI agents can operate reliably (context design, scope control, explicit prohibitions, diff review), an approach in the spirit of harness engineering',
      ],
      results: [
        'Rolled out CLAUDE.md, Rules and Skills as a shared team development process',
        'Standardized how references are consulted, how scope is controlled and how diffs are reviewed',
      ],
      learnings: [
        'Pointing the AI to specific design documents and conventions makes its output fit the existing code better.',
        'Code written by AI still has to be checked by a person through diffs and tests.',
        'Rules are not finished once written; we fix them as we use them.',
      ],
      technologies: ['Claude Code', 'AWS Bedrock', 'CLAUDE.md', 'Rules', 'Skills'],
      notes: [
        'Actual project files and internal rules are not disclosed. The diagram is a generalized concept.',
        'AWS Bedrock is used as the platform for running Claude Code; it does not represent AWS infrastructure design or build experience.',
        'I do not practice the whole of harness engineering (evaluation infrastructure, automated repair, isolated execution environments and so on). What is described here is limited to the work above.',
      ],
      visual: 'ai-workflow',
    },
    {
      slug: 'aether',
      kind: 'personal',
      category: 'Personal project',
      status: 'In daily use, still improving',
      title: 'Aether (personal dashboard)',
      summary:
        'A web app of my own for meal and weight records and study notes, which I use day to day and keep improving. I also built a Remote MCP server so that AI clients can record meals.',
      highlights: [
        { value: 'MCP', label: 'Works with AI clients' },
        { value: 'Apr 2026 —', label: 'In development since' },
      ],
      overview:
        'A personal dashboard built with Next.js and Supabase. Besides the browser UI, an AI client can work with meal records over MCP. The source code is private.',
      challenge: [
        'Letting an AI write data invites duplicate entries and unintended deletions.',
        'Actions by a person and by an AI must update the same data consistently.',
      ],
      role: ['Designed and built solo (using AI assistance)'],
      approach: [
        'Allow a dry run to check an entry before writing it.',
        'Make deletion a two-step operation with an expiring confirmation ID.',
        'Prevent duplicates with idempotency keys and register entries in one transaction through a database function.',
        'Sign the confirmation ID, bind it to the authenticated user and the target meal, and expire it after 10 minutes.',
        'Replaying the same key returns a "replayed" result without adding rows; reusing a key with different content is rejected with 409.',
        'Database access happens only on the server; neither the browser nor AI clients reach the database directly.',
      ],
      implementation: [
        'Meal and weight records with reports, quizzes, flashcards, study notes, workout log, Web Push notifications',
        'Remote MCP server with nine tools to preview, register, read, update and delete meals',
        'Only authenticated users can use it; each MCP request verifies the token and the per-user, per-client permissions',
        'Error handling: missing permission and an invalid confirmation ID return distinct errors so the AI client can decide what to do next',
        'Tests with Vitest',
      ],
      results: [
        'I keep developing it, feeding back what I notice in daily use. It is not a service for the public.',
      ],
      learnings: [
        'For features that let an AI write data, a dry run before writing and a two-step flow for hard-to-undo actions limit the damage of mistakes.',
        'Duplicate prevention should be guaranteed by server-side idempotency, not by the client being careful.',
      ],
      visual: 'aether',
      technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'MCP', 'Vitest'],
      notes: ['The production URL, source code and screens with real data are not published.'],
    },
    {
      slug: 'portfolio',
      kind: 'personal',
      category: 'Personal project',
      title: 'This portfolio site and Ask AI',
      summary:
        'This bilingual site and its built-in AI assistant. It combines RAG over public content only with streamed Gemini API answers, in a low-cost setup that makes use of free tiers.',
      highlights: [
        { value: 'RAG', label: 'Embedding × vector search' },
        { value: 'Streaming', label: 'Answers appear as they are written' },
      ],
      overview:
        'A Japanese and English site built with Next.js. Pages are statically generated, and career charts are assembled from shared data. The built-in assistant answers questions about career, skills and work using only the public information on the site.',
      challenge: [
        'Retrieve only the information relevant to each question instead of pasting the whole profile into the prompt.',
        'Keep professional experience, personal projects and learning separate, and never invent experience.',
        'Stay within free tiers, enforcing usage limits even in a serverless environment.',
        'Make sure unpublished information (the original CV, work details, personal data) never reaches an external API.',
      ],
      role: [
        'Design, implementation, testing and documentation, solo (using AI, with design decisions and reviews made myself)',
      ],
      approach: [
        'Generate the knowledge base from the same content data that renders the site, so published content and search index stay in sync.',
        'Pre-generate vectors and keep them as JSON, with no vector database.',
        'Persist rate limits in Upstash Redis (free plan) with per-IP and site-wide caps.',
        'Stream answers as NDJSON and show sources as links to the case studies.',
      ],
      implementation: [
        'Next.js App Router Route Handler (POST /api/ask) and a React chat UI',
        'gemini-embedding-001 (768 dimensions) for chunks and questions; top 5 by cosine similarity',
        'Gemini (free tier) via the Google Gen AI SDK, streamed with generateContentStream',
        'Zod validation, Origin check, masking of personal data, prompt-injection mitigation',
        'Per-IP and global usage caps, automatic stop on 429, caching of first questions',
        'A check script that detects stale embeddings after content changes',
      ],
      results: [
        'The cat (white in the light theme, black in the dark theme) is built with a state machine and SVG, and respects the stop button and the reduced-motion setting.',
        'Implemented in the development environment. Verification results are on the technical page.',
      ],
      learnings: [
        'RAG quality depends more on chunking and metadata (professional / personal / learning) than on the model.',
        'Publishing on free tiers is mostly about designing how the feature stops: caps, shutdown and clear messages.',
      ],
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Route Handlers',
        'Gemini API',
        'Google Gen AI SDK',
        'Embedding',
        'RAG',
        'Zod',
        'Upstash Redis',
        'Vercel',
      ],
      notes: [
        'A personal project. It does not represent commercial RAG experience.',
        'You can try it on the "Ask AI" page.',
      ],
      visual: 'rag',
    },
    {
      slug: 'reservation',
      kind: 'personal',
      category: 'Personal project',
      title: 'Reservation & customer management system (personal project)',
      status: 'In development',
      summary:
        'A reservation and customer management web app I am building on my own. The booking board, customer management and reports are implemented in the development environment, with safeguards against double booking and automated tests.',
      highlights: [
        { value: 'Laravel × Vue 3', label: 'Connected via Inertia.js' },
        { value: 'Integrity', label: 'Designed to block double booking' },
        { value: 'In development', label: `Since ${RESERVATION_START}` },
      ],
      overview: `Separately from my professional work, I am building a reservation and customer management web application (since ${formatMonthInText('en', FACTS.reservationStart)}, in development). I use AI as a tool while owning technology choices, database design, UI design, implementation and testing myself.`,
      challenge: [
        'Design, build and test alone on a stack different from my day job (PHP / Laravel).',
        'Handle consistency-sensitive operations safely, such as concurrent bookings for the same slot.',
        'Handle processing that easily drifts out of sync with an external service, such as payments.',
      ],
      role: [
        'Sole developer: technology selection, database design, UI design, implementation and testing',
      ],
      approach: [
        'Connected Laravel and Vue.js 3 with Inertia.js as a modular monolith, without a separate API layer.',
        'Prevent double booking with a unique constraint, row locks and optimistic locking, each with its own role.',
        'Keep design documents and tests; I use AI, and make the design decisions and reviews myself.',
      ],
      implementation: [
        'Implemented (development): creating, changing, extending and cancelling bookings, the booking board, customer management and statistics',
        'Implemented (development): staff, shifts and menus; ticket packs and memberships; checkout entry; reports',
        'Implemented (development): double-booking prevention with a unique slot constraint, row locks and version-based optimistic locking',
        'Implemented (development): access control with four roles, and two-factor authentication for staff roles',
        'Implemented (development): real-time notice of new online bookings (Laravel Reverb, with polling as a fallback)',
        'In development: card payments. Authorize-then-capture, webhook signature checks and deduplication and idempotency keys are written and tested against a fake gateway; integration with Stripe itself is not yet verified',
        'Design stage: integration with external booking services (groundwork and mocks only)',
        'Tests: automated tests with PHPUnit and Vitest; GitHub Actions runs the PHP tests and the build',
      ],
      results: [
        'Core booking processing is implemented in development, with tests that assume concurrent bookings',
      ],
      learnings: [
        'Working with a framework outside my day job is broadening my range of design approaches.',
        'For consistency-critical logic, pinning the spec down with tests first makes change safe.',
      ],
      technologies: [
        'PHP',
        'Laravel',
        'Vue.js 3',
        'TypeScript',
        'Inertia.js',
        'Vuetify',
        'MySQL',
        'Laravel Reverb',
        'PHPUnit',
        'Vitest',
        'Docker',
        'GitHub Actions',
      ],
      notes: [
        'This project is in development. It is not publicly released or used commercially.',
        'The diagram is a generalized architecture illustration, not an actual screen.',
      ],
      visual: 'concept',
    },
  ],

  visuals: {
    webApp: {
      title: 'Scope of ownership',
      caption: 'Generalized diagram — not the actual system architecture.',
      layers: [
        {
          name: 'Frontend',
          items: ['Thymeleaf', 'Alpine.js', 'Tabulator.js', 'List · Search · Forms · Modals'],
        },
        { name: 'Web API', items: ['Controller', 'Service', 'DTO', 'Business logic'] },
        { name: 'Data', items: ['MyBatis Mapper', 'SQL', 'Functions / Views', 'PostgreSQL'] },
      ],
      crossCuttingLabel: 'Cross-cutting concerns',
      crossCutting: [
        'Access control',
        'Optimistic locking',
        'Validation',
        'Shared utilities',
        'Unit tests',
      ],
    },
    aether: {
      title: 'Aether: access paths and write safeguards',
      caption: 'A summary of the features described here. No real screens or data.',
      routes: [
        { from: 'Person (browser)', via: 'Dashboard screens' },
        { from: 'AI client', via: 'Remote MCP (authenticated, 9 tools)' },
      ],
      store: 'The same meal records (Supabase)',
      flows: [
        {
          title: 'When an AI adds a record',
          steps: [
            'The result can be previewed first (dry run)',
            'Block duplicates with an idempotency key',
            'Write it in a single transaction through a database function',
          ],
        },
        {
          isOrdered: true,
          title: 'When an AI deletes a record',
          steps: ['Receive a confirmation ID that expires', 'Delete by passing that ID'],
        },
      ],
    },
    performance: {
      title: 'SQL processing time before and after tuning (list and aggregation)',
      beforeLabel: 'Before',
      beforeValue: 'Several minutes',
      beforeNote: 'Exact value not recorded',
      afterLabel: 'After',
      afterValue: `~${FACTS.sqlAfterSeconds} s`,
      afterNote: 'After plan-driven tuning',
      axisNote:
        'The earlier time was not recorded, so the two values are shown side by side rather than as bars.',
      levers: [
        { title: 'Plan analysis', body: 'Find bottlenecks with EXPLAIN ANALYZE' },
        { title: 'Consolidated filters', body: 'Narrow target rows early' },
        { title: 'Temporary tables', body: 'Avoid recomputing intermediates' },
        { title: 'Other tuning', body: 'Elsewhere: duplicate fetches, CTE hints' },
      ],
      sampleTitle: 'Illustrative sample',
      sampleDisclaimer:
        'A standalone sample written for explanation. Not business code or real table definitions.',
    },
    aiWorkflow: {
      title: 'AI-assisted development workflow',
      caption: 'Generalized concept — not actual configuration files or internal rules.',
      steps: [
        {
          key: 'instruct',
          title: 'Instruction',
          body: 'Request with a clear goal, scope and definition of done',
        },
        { key: 'context', title: 'Context', body: 'Share premises via CLAUDE.md, Rules, Skills' },
        { key: 'generate', title: 'Generation', body: 'Claude Code investigates and implements' },
        { key: 'review', title: 'Human Review', body: 'Review the diff against the spec' },
        { key: 'test', title: 'Test', body: 'Confirm behavior with tests' },
        { key: 'improve', title: 'Improve', body: 'Feed learnings back into rules' },
      ],
      contextLayers: [
        { name: 'CLAUDE.md', body: 'Project premises and reference procedures' },
        { name: 'Rules', body: 'Conventions, patterns and prohibitions' },
        { name: 'Skills', body: 'Step-by-step procedures through diff review' },
      ],
      loopLabel: 'Feedback loop: what we learn goes into the rules and back to shared context',
      platformNote: 'Claude Code (used via AWS Bedrock)',
    },
    rag: {
      title: 'Ask AI RAG pipeline',
      caption:
        'The implemented flow. Vectors are generated ahead of time; only the question is embedded at request time.',
      buildLabel: 'Ahead of time (npm run ask:embed)',
      runtimeLabel: 'Per question (POST /api/ask)',
      build: [
        { title: 'Content', body: 'Public site content (ja / en)' },
        { title: 'Chunk', body: 'Profile, results, case studies, skills, career' },
        { title: 'Embed', body: 'gemini-embedding-001, 768 dimensions' },
        { title: 'JSON', body: 'Stored in the repo with content hashes' },
      ],
      runtime: [
        { title: 'Guard', body: 'Validation, masking, rate limits' },
        { title: 'Embed query', body: 'Question → vector' },
        { title: 'Search', body: 'Top 5 by cosine similarity' },
        { title: 'Generate', body: 'Gemini answers with numbered sources' },
        { title: 'Stream', body: 'NDJSON, progressive view, source links' },
      ],
    },
    concept: {
      title: 'Architecture and status of features',
      caption:
        'A generalized diagram, not an actual screen. Anything not implemented in the development environment is dashed.',
      badge: 'In development',
      modules: [
        {
          name: 'Booking board',
          body: 'Create, change, cancel (implemented)',
          state: 'implemented',
        },
        {
          name: 'Customers',
          body: 'Profiles, history, statistics (implemented)',
          state: 'implemented',
        },
        {
          name: 'Master data & shifts',
          body: 'Staff, shifts, menus (implemented)',
          state: 'implemented',
        },
        { name: 'Tickets & plans', body: 'Purchase and use (implemented)', state: 'implemented' },
        { name: 'Auth & access', body: 'Roles and two-factor (implemented)', state: 'implemented' },
        {
          name: 'Reports & notices',
          body: 'Summaries, real-time notices (implemented)',
          state: 'implemented',
        },
        { name: 'Payments', body: 'Implementation and tests under way', state: 'in-progress' },
        {
          name: 'External booking services',
          body: 'Groundwork and mocks only (design)',
          state: 'planned',
        },
      ],
      layers: [
        { name: 'Frontend', items: ['Vue.js 3', 'TypeScript', 'Vuetify'] },
        { name: 'Bridge', items: ['Inertia.js'] },
        { name: 'Backend', items: ['PHP', 'Laravel'] },
        { name: 'Data', items: ['MySQL'] },
      ],
    },
  },

  skills: {
    title: 'Skills',
    lead: 'Professional work, personal projects and study are listed separately.',
    moreLabel: 'Also',
    participation: {
      title: 'Time on projects using Vue.js and TypeScript',
      body: `${VUE_PROJECT_MONTHS} months in total: life insurance maintenance (Vue.js 2, ${projectMonths('life')} months) and energy industry development (Vue.js 3, ${projectMonths('energy')} months).`,
      note: 'This is time spent on the projects, not continuous use of each technology.',
    },
    matrix: {
      title: 'Technical environment of each project',
      caption:
        '● or a version means the project’s listed environment includes it. — means it is not listed, which does not mean I did not use it. Months are time on the project.',
      header: 'Technology',
      open: 'Show the table by project',
      yesLabel: 'Listed',
      noLabel: 'Not listed',
    },
    tiers: [
      {
        id: 'professional',
        title: 'Professional experience',
        description: 'Technologies used at work',
        groups: [
          {
            title: 'Frontend',
            items: TECHNOLOGIES.frontend.main,
            more: TECHNOLOGIES.frontend.more,
          },
          { title: 'Backend', items: TECHNOLOGIES.backend.main, more: TECHNOLOGIES.backend.more },
          {
            title: 'Database',
            items: TECHNOLOGIES.database.main,
            more: TECHNOLOGIES.database.more,
          },
          {
            title: 'Testing & tools',
            items: TECHNOLOGIES.tools.main,
            more: TECHNOLOGIES.tools.more,
          },
          {
            title: 'AI-assisted development',
            items: [
              'Claude Code',
              'CLAUDE.md, Rules and Skills',
              'Diff review and quality control',
            ],
          },
          {
            title: 'Platforms',
            items: TECHNOLOGIES.platform.main,
            more: [...TECHNOLOGIES.platform.more, 'Migration documents'],
          },
        ],
      },
      {
        id: 'personal',
        title: 'Personal projects',
        description: 'Technologies used in personal projects',
        groups: [
          {
            title: 'AI application development',
            items: ['Gemini API', 'RAG (embedding & vector search)', 'MCP server'],
          },
          {
            title: 'AI-assisted development',
            items: ['Claude Code', 'Codex (review and delegation)'],
          },
          {
            title: 'Aether',
            items: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Vitest'],
          },
          {
            title: 'This site',
            items: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Upstash Redis'],
          },
          {
            title: 'Reservation system',
            items: ['PHP', 'Laravel', 'Vue.js', 'TypeScript', 'Inertia.js', 'MySQL', 'Docker'],
          },
          { title: 'Shared', items: ['GitHub', 'Vercel'] },
        ],
      },
      {
        id: 'learning',
        title: 'Studying and interested in',
        description: 'Being studied or of interest next (not professional experience).',
        groups: [
          {
            title: 'Areas',
            items: [
              'Node.js',
              'Python',
              'Go',
              'AWS',
              'Google Cloud',
              'Kubernetes',
              'Terraform',
              'AI Agent',
            ],
          },
        ],
      },
    ],
  },

  career: {
    title: 'Career',
    lead: 'Described by industry and area of responsibility; employer and client names are omitted.',
    charts: {
      periodTitle: 'Time on projects',
      gapNote:
        'Bar length is months on the project. I changed employers in December 2024 and joined the energy project in January 2025.',
      trainingLabel: 'Training',
      ratioTitle: 'Frontend and backend split',
      ratioCaption: 'Approximate share of my frontend and backend work on each project.',
      ratioApprox: ' (approx.)',
      frontendLabel: 'Frontend',
      backendLabel: 'Backend',
      phaseTitle: 'Development phases',
      phaseCaption: '— marks a phase for which no work is recorded in my résumé.',
      phaseHeader: 'Phase',
      phases: {
        survey: 'Analysis',
        design: 'Design',
        implementation: 'Build',
        test: 'Testing',
        migration: 'Migration',
      },
      yesLabel: 'Covered',
      noLabel: 'Not recorded',
      detailsTitle: 'Project details',
      overviewLabel: 'The project',
      roleLabel: 'What I did',
      environmentLabel: 'Project-wide environment',
      asOfLabel: 'As of',
    },
    entries: [
      {
        id: 'public',
        short: 'Public',
        caseStudySlugs: ['business-web-app', 'sql-performance', 'ai-development-standard'],
        title: 'Large-scale business system, public sector',
        domain: 'Public Sector',
        overview: `New development of a large business web system, which moved to agile, AI-assisted development in ${AI_START_TEXT}.`,
        phases: {
          survey: 'Defects',
          design: 'Spec fixes',
          implementation: 'New build',
          test: 'Unit',
        },
        points: [
          `Built ${FACTS.screens} new screens (UI, web APIs, SQL, unit tests and detailed design fixes)`,
          'SQL performance tuning; database functions and views',
          'Shared components, defect investigation and fixes',
          `Set up the team rules for using Claude Code from ${AI_START_TEXT}`,
        ],
      },
      {
        id: 'energy',
        short: 'Energy',
        title: 'System development, energy industry',
        domain: 'Energy',
        overview: 'A project moving a mainframe-based system to servers.',
        phases: {
          survey: 'Defects',
          design: 'Fix design',
          implementation: 'Fixes',
          test: 'Testing',
          migration: 'Test support, prep',
        },
        points: [
          'Joined from the system testing phase',
          'Defect investigation, fix design and implementation in Vue.js 3 / TypeScript and Spring Boot',
          'Design and source updates for spec changes',
          'Operational testing support and migration preparation',
        ],
      },
      {
        id: 'life',
        short: 'Life',
        title: 'Maintenance and OS migration, life insurance',
        domain: 'Insurance',
        overview: 'Maintenance and enhancement of an agency system, and its OS migration.',
        phases: {
          survey: 'Reqs, defects',
          design: 'Detailed',
          implementation: 'Changes',
          test: 'Unit, integ.',
          migration: 'OS migration',
        },
        points: [
          'Requirement checks, defect cause and impact analysis, detailed design',
          'Screen changes mainly in Vue.js 2 / TypeScript, plus Java changes',
          'Unit and integration test planning and execution; shell script changes for the migration',
        ],
      },
      {
        id: 'nonLife',
        short: 'Non-life',
        title: 'System maintenance, non-life insurance',
        domain: 'Insurance',
        overview: 'Maintenance development of an auto insurance claims system.',
        phases: {
          survey: 'Impact',
          design: 'Detailed',
          implementation: 'Maintain',
          test: 'Unit, integ.',
        },
        points: [
          'Defect impact analysis, detailed design and Java implementation',
          'Unit and integration testing, improvement proposals and recurrence prevention',
        ],
      },
    ],
    certificationsTitle: 'Certifications',
    certifications: [
      {
        name: 'Python 3 Engineer Certification Basic Exam',
        issuer: 'Python Engineer Training Promotion Association (Japan)',
        date: formatMonth('en', CERTIFICATION_DATES.python),
      },
      {
        name: 'JDLA Deep Learning for GENERAL (G Certificate)',
        issuer: 'Japan Deep Learning Association',
        date: formatMonth('en', CERTIFICATION_DATES.gKentei),
      },
    ],
  },

  footer: {
    note: 'Work details are generalized to respect confidentiality.',
  },
}

export default en
