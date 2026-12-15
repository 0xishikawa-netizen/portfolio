import type { AskContent } from './types'

const en: AskContent = {
  widget: {
    name: 'Ask AI',
    close: 'Close Ask AI',
    title: 'Ask AI',
    subtitle: "Ask about Tatsuya's career, skills and work",
    intro:
      'Answers are based only on the public information on this site. If something is not covered, the assistant will say so.',
    suggestionsTitle: 'Try asking',
    suggestions: [
      'What development experience does he have?',
      'What are his main skills and strengths?',
      'What does he build in personal projects?',
      'How does he approach AI-assisted development?',
      'What does he value in development?',
    ],
    placeholder: 'Ask a question (Enter to send, Shift+Enter for a new line)',
    send: 'Send',
    stop: 'Stop',
    reset: 'Reset conversation',
    you: 'You',
    assistant: 'Ask AI',
    thinking: 'Searching related information…',
    privacy:
      'Your question and recent conversation are sent to the Google Gemini API (free tier) to generate answers, and may be used by the provider to improve its services, including review by people. Please do not enter personal or confidential information. For users aged 18 or over. Answers may contain mistakes.',
    sourcesTitle: 'Sources',
    cachedNote: 'Reused answer for the same question',
    keywordNote: 'Retrieved with keyword search',
    howItWorks: 'How it works',
    stopped: 'Answer stopped.',
    errors: {
      invalid: 'Please check your question (up to 500 characters).',
      'too-large': 'The conversation is too long. Please reset it.',
      forbidden: 'Available only from this site.',
      'not-configured':
        'Ask AI is being prepared. Please explore the case studies and sections in the meantime.',
      disabled: 'Ask AI is temporarily paused.',
      region: 'Under the terms of the free API it uses, Ask AI is not available in your region.',
      'rate-limited': 'Too many questions in a short time. Please try again in a moment.',
      quota:
        "Today's free-tier limit has been reached, so answers are paused. Please try again tomorrow.",
      'provider-error': 'The AI service could not be reached. Please try again later.',
      network: 'The request failed. Please check your connection and try again.',
    },
  },
  detail: {
    title: 'A RAG assistant that answers only from public information',
    lead: 'Design and implementation of the Ask AI assistant on this site. A personal project, designed, built and verified by myself.',
    tryIt: 'Try Ask AI',
    sections: [
      {
        id: 'architecture',
        title: 'Architecture and data flow',
        lead: 'Pages are statically generated; the only runtime code is a single Route Handler.',
        pairs: [
          {
            term: 'Chat UI',
            detail:
              'React client component: chat on the Ask AI page and a panel opened from the cat',
          },
          {
            term: 'Route Handler',
            detail: 'POST /api/ask (Next.js App Router, Node.js runtime, Vercel Functions)',
          },
          {
            term: 'Guard',
            detail: 'Origin check, size limit, Zod validation, masking of personal data',
          },
          {
            term: 'Rate limit',
            detail: 'Per-IP and global limits persisted in Upstash Redis (free plan)',
          },
          {
            term: 'Retriever',
            detail: 'Embeds the question and finds the top 5 chunks by cosine similarity',
          },
          { term: 'LLM', detail: 'Gemini via the Google Gen AI SDK, streamed back to the browser' },
        ],
        steps: [
          'The browser POSTs the recent conversation and the question (up to 7 messages); the conversation is kept only in the tab’s sessionStorage',
          'Origin, size and schema are validated; email- or phone-like strings are masked',
          'For a first question, the Redis cache is checked and returned without an API call on a hit',
          'Per-IP (salted hash) and site-wide daily/monthly quotas are reserved',
          'The question is embedded and compared with the public-content vectors by cosine similarity',
          'The top 5 chunks are passed as numbered sources and Gemini generates the answer',
          'Sources → answer deltas → done are streamed as NDJSON and rendered progressively',
        ],
      },
      {
        id: 'rag',
        title: 'Retrieval over public content (RAG)',
        lead: 'Instead of pasting the whole profile into the prompt, only the parts relevant to each question are retrieved.',
        items: [
          'Search data is generated from the same public content as the site, with a check that detects stale data',
          'Profile, career goals, key numbers, case studies (split into overview, challenge, implementation and results), skills (professional, personal, learning), career history and certifications are chunked',
          'Each chunk carries its experience level (professional / personal / learning) and a link (e.g. the case study page)',
          'Content hashes are stored with the vectors; npm run ask:check fails if text changed without regenerating embeddings',
          'Answers cite sources as [1], shown in the UI as links to the referenced pages',
          'Model: gemini-embedding-001 (free tier), output reduced to 768 dimensions to keep the JSON small',
          'Chunks use the RETRIEVAL_DOCUMENT task type; questions use RETRIEVAL_QUERY',
          'Vectors are pre-generated with npm run ask:embed and committed as JSON. No vector database',
          'Search computes cosine similarity against every chunk and keeps the top 5 — fast enough for a few dozen chunks',
          'When vectors are missing or stale, or the embedding API is unavailable, retrieval falls back to BM25 over words and Japanese character bigrams',
        ],
        code: 'cos(q, d) = (q · d) / (‖q‖ ‖d‖)',
      },
      {
        id: 'streaming',
        title: 'Generation and streaming',
        items: [
          'Calls generateContentStream through the official Google Gen AI SDK (@google/genai)',
          'Uses a free-tier Gemini Flash-Lite model, configurable by environment variable',
          'The system prompt holds rules only; sources are sent with the latest question inside <sources> tags',
          'Rules state: never invent experience, distinguish professional / personal / learning, decline unrelated questions',
          'temperature 0.2, max 700 output tokens',
          'The Route Handler returns a ReadableStream of NDJSON events (sources / delta / done / error)',
          'The client reads the response with getReader(), parses one JSON object per line and updates the view',
          'The stop button aborts the request with AbortController; the server stops generation via request.signal',
          'aria-busy is set while generating so screen readers announce the finished answer',
        ],
      },
      {
        id: 'security',
        title: 'Input protection and usage limits',
        items: [
          'API keys live only in server-side environment variables without NEXT_PUBLIC_; verified absent from client bundles',
          'RAG covers only content already published on this site — never the original CV or work information',
          'Cross-site calls are rejected by an Origin check; requests are limited to 16 KB',
          'Zod validates message shape, count (7) and length (500 characters)',
          'Email addresses, phone numbers and key-like strings are masked before sending',
          'The prompt treats input as data and forbids revealing the system prompt or environment variables (prompt-injection mitigation)',
          'IP addresses are never stored; only a salted SHA-256 hash is used for rate limiting',
          'Markdown is rendered by a minimal custom renderer that never injects HTML (XSS-safe)',
          'Uses a free-tier Gemini API key; answering stops when the limit is reached',
          'No fallback to any paid or third-party API',
          'Per IP: 4/min and 15/day. Site-wide: 200/day and 3,000/month (persisted in Upstash Redis, shared across serverless instances)',
          'When Gemini returns a quota error (429), answering stops automatically for the rest of the day',
          'Answers to first questions are cached for 24 hours, so suggested questions do not call the API again',
          'Limits: 500 input characters, 7 messages of history, 700 output tokens',
          'Runs within Vercel Hobby (free) and the Upstash Redis free plan',
        ],
      },
      {
        id: 'limitations',
        title: 'Verification and current limits',
        items: [
          'Checked type checking, lint, production build, API input validation (400 for invalid conversations, 403 for other origins, 503 when unconfigured) and the chat’s opening, keyboard use and errors',
          'Scripts evaluate retrieval (hit@1/3/5 and MRR over 18 questions) and answer quality (9 questions)',
          'It can only answer from what is published on this site, not the detailed background discussed in interviews',
          'Free-tier limits mean answers stop for the day under heavy traffic',
          'Not available from the EEA, UK or Switzerland under the free API terms',
          'As with any LLM, answers may occasionally be wrong',
        ],
      },
    ],
  },
}

export default en
