export interface CurriculumModule {
	id: string;
	href: string;
	track:
		| 'Foundations & Tooling'
		| 'Runtimes & Engines'
		| 'Modern ECMAScript'
		| 'Rendering & Architecture'
		| 'APIs & Data Architecture'
		| 'Cloud, Operations & Licences'
		| 'Security, Privacy & EU Regulations';
	title: string;
	category:
		| 'HTML5 & Standards'
		| 'Tailwind CSS v4'
		| 'TypeScript 6'
		| 'Icons & Assets'
		| 'Tooling & CI/CD'
		| 'JS Runtimes'
		| 'Build & Packaging'
		| 'Server Engines'
		| 'Project Architecture'
		| 'ECMAScript'
		| 'Rendering Strategies'
		| 'Hydration & Serialisation'
		| 'Web Security & Transitions'
		| 'API Architecture & RPC'
		| 'Real-Time & Streaming'
		| 'AI Full-Stack Engineering'
		| 'Backend & Data'
		| 'Auth & Security'
		| 'Object Storage & R2'
		| 'Cloud & Deployment'
		| 'Testing & Quality'
		| 'Observability & Telemetry'
		| 'SEO & Analytics'
		| 'Monetisation & Billing'
		| 'Software Licences'
		| 'Containers & IaC'
		| 'Developer Workstations'
		| 'Defensive Web Security'
		| 'Privacy & Tracking Defense'
		| 'Oblivious Protocols & Anonymity'
		| 'Bot Governance & Anti-Scraping'
		| 'EU Compliance & Governance';
	tech: string[];
	description: string;
}

export const TRACK_ORDER: Array<CurriculumModule['track']> = [
	'Foundations & Tooling',
	'Runtimes & Engines',
	'Modern ECMAScript',
	'Rendering & Architecture',
	'APIs & Data Architecture',
	'Cloud, Operations & Licences',
	'Security, Privacy & EU Regulations'
];

export const curriculum: CurriculumModule[] = [
	// ==========================================
	// Track 1: Foundations, Tooling & Workspaces
	// ==========================================
	{
		id: 'foundation-html',
		href: '/foundations/html5',
		track: 'Foundations & Tooling',
		title: '01. Modern HTML5, Semantics & Web APIs',
		category: 'HTML5 & Standards',
		tech: [
			'<dialog>',
			'<details name="...">',
			'Web Standards',
			'Streams API',
			'Web Crypto',
			'URLPattern'
		],
		description:
			'Master native accessible modals, exclusive accordions, clientless form validation, and core browser Web Standard APIs including Streams and Web Crypto.'
	},
	{
		id: 'foundation-styling-assets',
		href: '/foundations/styling-assets',
		track: 'Foundations & Tooling',
		title: '02. Tailwind CSS v4, Styling & Asset Architecture',
		category: 'Tailwind CSS v4',
		tech: [
			'@theme Tokens',
			'@container Queries',
			'Asset Pipeline',
			'AVIF / WebP',
			'Immutable Cache'
		],
		description:
			'Explore Tailwind CSS v4 CSS-first token configuration, container queries, modern layout systems, responsive image formats, and immutable asset delivery.'
	},
	{
		id: 'foundation-ts',
		href: '/foundations/typescript',
		track: 'Foundations & Tooling',
		title: '03. TypeScript 6 & Strict Engineering',
		category: 'TypeScript 6',
		tech: [
			'satisfies operator',
			'Const Type Parameters',
			'Discriminated Unions',
			'Exhaustiveness',
			'JSDoc (checkJs)',
			'Erasable Types',
			'Strict Modules'
		],
		description:
			'Enforce sound type boundaries, literal preservation with satisfies, const type parameters, discriminated unions, zero-build JSDoc-typed JS (// @ts-check), and Node.js 26 native erasable types.'
	},
	{
		id: 'foundation-icons-favicons',
		href: '/foundations/icons-favicons',
		track: 'Foundations & Tooling',
		title: '04. Modern Icons & Responsive Favicon Systems',
		category: 'Icons & Assets',
		tech: [
			'SVG Favicons',
			'Dark/Light Media',
			'Web App Manifest',
			'CSS Mask Icons',
			'DOM Optimisation'
		],
		description:
			'Design theme-reactive SVG favicons, Apple touch icons, PWA manifest configurations, and high-performance single-node CSS mask icon systems.'
	},
	{
		id: 'foundation-pnpm-ci',
		href: '/foundations/pnpm-ci',
		track: 'Foundations & Tooling',
		title: '05. PNPM Workspaces, Monorepos & CI/CD Pipelines',
		category: 'Tooling & CI/CD',
		tech: [
			'pnpm-workspace',
			'catalog: Protocol',
			'Biome',
			'Vite+ (Oxlint / Oxfmt)',
			'Vite Task',
			'ci.yml Matrix',
			'GitHub Actions',
			'Strict Lockfiles'
		],
		description:
			'Configure high-speed PNPM workspaces using the catalog protocol, immutable lockfile validation, unified Vite+ (vp check, Vite Task) / Biome / ESLint+Prettier quality gates, and multi-OS GitHub Actions CI matrix pipelines.'
	},

	// ==========================================
	// Track 2: Runtimes, Servers & Build Engines
	// ==========================================
	{
		id: 'runtime-engines',
		href: '/runtimes/engines',
		track: 'Runtimes & Engines',
		title: '06. Modern JS Runtimes: Node.js 26, Bun & Deno 2',
		category: 'JS Runtimes',
		tech: [
			'Node.js 26 LTS',
			'node --test / --watch / --check',
			'Bun 1.5+',
			'bun check / lint / fmt',
			'bun build / compile',
			'Deno 2.2',
			'Granular Permissions',
			'Cold Starts',
			'Web APIs Parity'
		],
		description:
			'Benchmark execution speed, cold-start latency, package management performance, security sandbox permissions, and Web API parity across top runtimes.'
	},
	{
		id: 'runtime-vite-packaging',
		href: '/runtimes/vite-packaging',
		track: 'Runtimes & Engines',
		title: '07. Vite 8 Architecture & Library Packaging',
		category: 'Build & Packaging',
		tech: [
			'Vite 8 / Rolldown',
			'Vite+',
			'tsdown',
			'Oxlint & Oxfmt',
			'Vite Task',
			'HMR Pipelines',
			'TypeScript d.ts',
			'unbuild',
			'package.json exports'
		],
		description:
			'Understand Vite 8 and Vite+ (vp) next-gen bundling with Rolldown, tsdown library packaging, Oxlint/Oxfmt, Vite Task monorepo caching, lightning-fast HMR, and package.json exports.'
	},
	{
		id: 'runtime-nitro-hono',
		href: '/runtimes/nitro-hono',
		track: 'Runtimes & Engines',
		title: '08. Universal Server Engines: Nitro & Hono',
		category: 'Server Engines',
		tech: ['UnJS Nitro', 'Hono Framework', 'Universal Presets', 'Typed Middleware', 'Hono RPC'],
		description:
			'Build portable server backends with UnJS Nitro (universal presets & auto-imports) and deploy ultra-lightweight, zero-overhead edge APIs with Hono.'
	},
	{
		id: 'runtime-project-structures',
		href: '/runtimes/project-structures',
		track: 'Runtimes & Engines',
		title: '09. Modern Project Types & Directory Structures',
		category: 'Project Architecture',
		tech: [
			'Full-Stack App Hierarchy',
			'Library Architecture',
			'Monorepos',
			'SSG vs Full-Stack',
			'Server Isolation'
		],
		description:
			'Architect production-grade codebases across full-stack applications, static sites, component libraries, and enterprise monorepo workspace hierarchies.'
	},

	// ==========================================
	// Track 3: Modern ECMAScript & Browser Primitives
	// ==========================================
	{
		id: 'ecma-math-maps',
		href: '/ecmascript/math-and-maps',
		track: 'Modern ECMAScript',
		title: '10. Precision Math, Maps & Modern Iterators',
		category: 'ECMAScript',
		tech: ['Math.sumPrecise', 'Map.getOrInsert', 'Iterator Helpers', 'TS6 Strict Modules'],
		description:
			'Eliminate floating-point accumulation bugs with Math.sumPrecise, leverage Map key memoization, and compose lazy data pipelines with Iterator helpers.'
	},
	{
		id: 'ecma-binary-streams',
		href: '/ecmascript/binary-streams',
		track: 'Modern ECMAScript',
		title: '11. Binary Streams, Buffers & Container Layouts',
		category: 'ECMAScript',
		tech: ['Uint8Array.prototype.toBase64', 'toHex', 'Array.fromAsync', 'Tailwind v4 @container'],
		description:
			'Execute native browser-level Base64 and Hex conversions, stream async iterables, and construct modular container-responsive interfaces.'
	},
	{
		id: 'ecma-discrete-transitions',
		href: '/ecmascript/discrete-transitions',
		track: 'Modern ECMAScript',
		title: '12. Discrete Transitions & DOM Interactivity',
		category: 'HTML5 & Standards',
		tech: ['HTML5 inert', 'CSS @starting-style', 'allow-discrete', 'View Transitions API'],
		description:
			'Orchestrate smooth zero-JavaScript entrance animations from display: none, isolate background accessibility trees, and apply modern popovers.'
	},
	{
		id: 'ecma-resource-scopes',
		href: '/ecmascript/resource-scopes',
		track: 'Modern ECMAScript',
		title: '13. Resource Scopes & Explicit Management',
		category: 'TypeScript 6',
		tech: ['using keyword', 'Symbol.dispose', 'Promise.withResolvers()', 'Deterministic Teardown'],
		description:
			'Enforce automatic resource cleanup on block-scope exit with explicit resource management and decouple asynchronous lifecycle resolvers.'
	},
	{
		id: 'ecmascript-metaprogramming',
		href: '/ecmascript/metaprogramming',
		track: 'Modern ECMAScript',
		title: '14. Metaprogramming: Proxy Traps & Type Transforms',
		category: 'ECMAScript',
		tech: ['Proxy', 'Reflect', 'Mapped Types', 'Conditional Types', 'infer'],
		description:
			'Intercept runtime object operations with JavaScript Proxy and Reflect traps, and synthesize compile-time APIs with TypeScript mapped and conditional types.'
	},

	// ==========================================
	// Track 4: Rendering, Serialisation & Security
	// ==========================================
	{
		id: 'rendering-strategies',
		href: '/rendering/strategies',
		track: 'Rendering & Architecture',
		title: '15. Rendering Strategies: SSG, SSR, Hybrid & CSR',
		category: 'Rendering Strategies',
		tech: [
			'Prerendering (SSG)',
			'Server-Side Rendering (SSR)',
			'Hybrid / ISR',
			'Client-Side Rendering (CSR)',
			'TTFB vs FCP'
		],
		description:
			'Compare static generation, dynamic server rendering, hybrid incremental regeneration, and client-side single page app models for speed and cost.'
	},
	{
		id: 'rendering-hydration-serialization',
		href: '/rendering/hydration-serialization',
		track: 'Rendering & Architecture',
		title: '16. Hydration Engines & Data Serialisation',
		category: 'Hydration & Serialisation',
		tech: [
			'Hydration Pipeline',
			'Island Hydration',
			'Streaming SSR',
			'devalue',
			'SuperJSON',
			'Data Boundaries'
		],
		description:
			'Examine the client hydration lifecycle, partial/island hydration models, streaming SSR, and safe complex data serialisation with devalue.'
	},
	{
		id: 'rendering-csp-transitions',
		href: '/rendering/csp-transitions',
		track: 'Rendering & Architecture',
		title: '17. Security: Strict CSP, Nonces & View Transitions',
		category: 'Web Security & Transitions',
		tech: [
			'Strict CSP',
			'Nonce-based Security',
			'Frame Sandboxing',
			'View Transitions API',
			'Morph Transitions'
		],
		description:
			'Harden web applications against XSS with cryptographic CSP nonces, strict headers, and coordinate fluid page animations with View Transitions.'
	},

	// ==========================================
	// Track 5: APIs, Real-Time & Backend Data
	// ==========================================
	{
		id: 'api-schema-rpc',
		href: '/apis/schema-rpc',
		track: 'APIs & Data Architecture',
		title: '18. Schema Validation & Type-Safe RPC',
		category: 'API Architecture & RPC',
		tech: [
			'@standard-schema/spec',
			'Zod / Valibot',
			'Hono RPC',
			'OpenAPI OAS 3.1',
			'Remote Server Functions'
		],
		description:
			'Enforce runtime boundaries with Standard Schema, auto-generate OpenAPI documentation, and implement end-to-end type-safe RPC contracts.'
	},
	{
		id: 'api-realtime-webhooks',
		href: '/apis/realtime-webhooks',
		track: 'APIs & Data Architecture',
		title: '19. Real-Time Streaming & Webhook Signatures',
		category: 'Real-Time & Streaming',
		tech: [
			'Server-Sent Events (SSE)',
			'WebSockets',
			'HTTP/2 & HTTP/3',
			'gRPC / WebRTC',
			'HMAC-SHA256',
			'Idempotency Keys'
		],
		description:
			'Stream real-time telemetry over SSE and WebSockets, compare HTTP/2, HTTP/3, gRPC, and WebRTC transports, and verify webhook signatures with timing-safe HMAC.'
	},
	{
		id: 'infra-databases-orm',
		href: '/infra/databases-orm',
		track: 'APIs & Data Architecture',
		title: '20. Database Engines: Neon, Turso, libSQL, D1, SQLite & PostgreSQL',
		category: 'Backend & Data',
		tech: [
			'Neon Serverless',
			'Turso & libSQL',
			'Cloudflare D1',
			'postgres.js',
			'SQLite & better-sqlite3',
			'PostgreSQL (pg)',
			'Drizzle ORM'
		],
		description:
			'Architect high-performance data layers across Neon Serverless Postgres, Turso edge libSQL, Cloudflare D1, postgres.js, embedded SQLite, and PostgreSQL with Drizzle ORM.'
	},
	{
		id: 'infra-redis-ratelimit',
		href: '/infra/redis-ratelimit',
		track: 'APIs & Data Architecture',
		title: '21. Edge Caching & Sliding Window Rate Limiting',
		category: 'Backend & Data',
		tech: [
			'@upstash/redis',
			'@upstash/ratelimit',
			'Sliding Window Algorithm',
			'Distributed Locks',
			'Edge Tokens'
		],
		description:
			'Deploy stateless HTTP Redis caching, defend APIs against brute force attacks with sliding window algorithms, and manage distributed edge state.'
	},
	{
		id: 'infra-better-auth',
		href: '/infra/better-auth',
		track: 'APIs & Data Architecture',
		title: '22. Modern Authentication, Passkeys & Better Auth',
		category: 'Auth & Security',
		tech: [
			'Better Auth',
			'WebAuthn Passkeys',
			'HttpOnly Cookies',
			'Session Rotation',
			'JWT (jose)',
			'PKCE OAuth'
		],
		description:
			'Implement passwordless biometric passkeys, secure HttpOnly cookie session rotation, stateless EdDSA JWT verification, and modular auth plugins with Better Auth.'
	},
	{
		id: 'infra-storage-s3-r2',
		href: '/infra/storage-s3-r2',
		track: 'APIs & Data Architecture',
		title: '23. Object Storage: S3 Client, Cloudflare R2 & Presigned Uploads',
		category: 'Object Storage & R2',
		tech: [
			'@aws-sdk/client-s3',
			'Cloudflare R2',
			'Presigned URLs',
			'Zero Egress',
			'Multipart Uploads',
			'Bucket Policies'
		],
		description:
			'Architect scalable media and file storage with AWS SDK v3, presigned client upload tokens, and zero-egress Cloudflare R2 buckets.'
	},
	{
		id: 'apis-ai-fullstack',
		href: '/apis/ai-fullstack',
		track: 'APIs & Data Architecture',
		title: '24. AI Full-Stack Engineering: Streaming LLMs, Tool Calling & Vector RAG',
		category: 'AI Full-Stack Engineering',
		tech: [
			'SSE Token Streams',
			'Tool Calling',
			'Structured Outputs',
			'pgvector RAG',
			'Interrupt & Checkpoints'
		],
		description:
			'Stream LLM responses over HTTP/2 SSE with AbortSignal interrupts, undo/checkpoints, Standard Schema structured outputs, typed tool calls, and pgvector RAG.'
	},

	// ==========================================
	// Track 6: Cloud, Operations, Monetisation & Licences
	// ==========================================
	{
		id: 'cloud-platforms-deploy',
		href: '/cloud/platforms-deployment',
		track: 'Cloud, Operations & Licences',
		title: '25. Cloud, VPS & Binary Deployments: Workers, Vercel, Netlify & Single-File',
		category: 'Cloud & Deployment',
		tech: [
			'Cloudflare Workers / Pages',
			'Vercel Serverless & Edge',
			'Netlify Edge',
			'VPS (Caddy + systemd)',
			'Single-File Binaries'
		],
		description:
			'Evaluate Serverless & Edge platforms (Cloudflare, Vercel, Netlify) against dedicated VPS setups and single-file compiled binaries (Bun, Deno, Node SEA).'
	},
	{
		id: 'operations-testing',
		href: '/operations/testing',
		track: 'Cloud, Operations & Licences',
		title: '26. Modern Testing Architecture: Vitest & Playwright',
		category: 'Testing & Quality',
		tech: [
			'Vitest',
			'node --test / --check',
			'DOM Testing Library',
			'Playwright E2E',
			'Biome CI',
			'Mock Service Worker (MSW)',
			'Coverage Reports'
		],
		description:
			'Build a rock-solid test suite: ultra-fast unit testing with Vitest, accessible component testing, and resilient browser-driven end-to-end testing with Playwright.'
	},
	{
		id: 'operations-seo-analytics',
		href: '/operations/seo-analytics',
		track: 'Cloud, Operations & Licences',
		title: '27. SEO, Metadata & Privacy-First Web Analytics',
		category: 'SEO & Analytics',
		tech: [
			'HTML5 <head> Meta',
			'Open Graph & Twitter Cards',
			'JSON-LD Schema',
			'Plausible / PostHog',
			'Core Web Vitals'
		],
		description:
			'Maximise search engine visibility with standard semantic metadata, Open Graph cards, and JSON-LD structured data while tracking cookieless analytics.'
	},
	{
		id: 'business-monetization',
		href: '/business/monetization',
		track: 'Cloud, Operations & Licences',
		title: '28. Site & Project Monetisation Models',
		category: 'Monetisation & Billing',
		tech: [
			'Polar.sh MoR',
			'Stripe Billing & Webhooks',
			'LemonSqueezy',
			'Tiered Pro Access',
			'Usage Metering'
		],
		description:
			'Monetise developer tools and SaaS platforms with Merchant of Record tax handling, subscription checkouts, paywalled feature gates, and usage metering.'
	},
	{
		id: 'business-software-licenses',
		href: '/business/software-licenses',
		track: 'Cloud, Operations & Licences',
		title: '29. Software Licence Types & Open Source Matrix',
		category: 'Software Licences',
		tech: [
			'MIT / Apache 2.0 / BSD',
			'GPLv3 / AGPLv3',
			'MPL-2.0',
			'BSL / FSL Source-Available',
			'Licence Matrix Selector'
		],
		description:
			'Navigate permissive, copyleft, and source-available software licences with a comprehensive decision matrix and interactive legal compatibility advisor.'
	},
	{
		id: 'cloud-containers-iac',
		href: '/cloud/containers-iac',
		track: 'Cloud, Operations & Licences',
		title: '30. Containers, Orchestration & IaC: Podman, Docker, OCI, ECS & Terraform',
		category: 'Containers & IaC',
		tech: [
			'Podman Rootless',
			'Docker & OCI',
			'AWS ECS / Fargate',
			'Render PaaS',
			'Terraform / OpenTofu',
			'Wrangler IaC'
		],
		description:
			'Compare rootless daemonless Podman with Docker, evaluate Container as a Service (ECS/Render) vs FaaS, and declare infrastructure with Terraform.'
	},
	{
		id: 'operations-dev-environments',
		href: '/operations/dev-environments',
		track: 'Cloud, Operations & Licences',
		title:
			'31. Developer Workstations: Windows 11 WSL2 vs Fedora 44, VS Code vs VSCodium & Node 26',
		category: 'Developer Workstations',
		tech: [
			'Windows 11 WSL2',
			'Fedora 44 Linux',
			'VS Code Remote',
			'VSCodium (Open VSX)',
			'Node.js 26 LTS',
			'pnpm v12 Catalogs',
			'OpenRemote'
		],
		description:
			'Benchmark development workstation environments across Windows 11 WSL2 and native Fedora 44 Linux, comparing VS Code, VSCodium, Node 26, and OpenRemote.'
	},
	{
		id: 'operations-observability',
		href: '/operations/observability',
		track: 'Cloud, Operations & Licences',
		title: '32. Observability: OpenTelemetry Tracing, Logs & Core Web Vitals',
		category: 'Observability & Telemetry',
		tech: [
			'OpenTelemetry (OTel)',
			'Distributed Traces',
			'System / User / Session Logs',
			'PII Redaction',
			'Core Web Vitals (INP/LCP)'
		],
		description:
			'Instrument end-to-end OpenTelemetry traces across edge workers and databases, emit PII-redacted system/site/user/session logs, and monitor Core Web Vitals.'
	},

	// ==========================================
	// Track 7: Security, Privacy, Anonymity & EU Regulations
	// ==========================================
	{
		id: 'security-defensive-headers',
		href: '/security/defensive-headers',
		track: 'Security, Privacy & EU Regulations',
		title: '33. Modern Web Security: Strict CSP Level 3, Nonces & Isolation',
		category: 'Defensive Web Security',
		tech: [
			'Strict CSP Level 3',
			'COOP / COEP / CORP',
			'Subresource Integrity (SRI)',
			'Trusted Types API',
			'Sanitizer API',
			'Permissions-Policy'
		],
		description:
			'Harden full-stack web applications with strict cryptographic CSP Level 3 nonces, Cross-Origin Opener/Embedder Isolation, Trusted Types, and fine-grained Permissions Policy.'
	},
	{
		id: 'security-privacy-fingerprinting',
		href: '/security/privacy-fingerprinting',
		track: 'Security, Privacy & EU Regulations',
		title: '34. Web Privacy Engineering, Tracking Defenses & Anti-Fingerprinting',
		category: 'Privacy & Tracking Defense',
		tech: [
			'Global Privacy Control (GPC)',
			'Anti-Fingerprinting Jitter',
			'CHIPS Partitioned Cookies',
			'CNAME Cloaking Defense',
			'Link Decoration Stripping',
			'Ephemeral Storage'
		],
		description:
			'Protect user privacy against canvas/audio/font entropy fingerprinting, bounce tracking, CNAME cloaking, and implement Sec-GPC compliance with partitioned cookies.'
	},
	{
		id: 'security-anonymity-oblivious',
		href: '/security/anonymity-oblivious',
		track: 'Security, Privacy & EU Regulations',
		title: '35. Web Anonymity: Oblivious HTTP (OHTTP) & Private State Tokens',
		category: 'Oblivious Protocols & Anonymity',
		tech: [
			'Oblivious HTTP (RFC 9458)',
			'Private State Tokens (RFC 9578)',
			'Onion-Location Header',
			'Blind Signatures',
			'Zero-Knowledge Verifiers',
			'Differential Privacy'
		],
		description:
			'Decouple client network identities from application payloads with Oblivious HTTP (OHTTP), issue fraud-preventing Private State Tokens, and integrate onion routing.'
	},
	{
		id: 'security-bots-crawlers-scraping',
		href: '/security/bots-crawlers-scraping',
		track: 'Security, Privacy & EU Regulations',
		title: '36. Robots, AI Web Scrapers & Bot Mitigation Architecture',
		category: 'Bot Governance & Anti-Scraping',
		tech: [
			'RFC 9309 Robots Protocol',
			'llms.txt Discovery',
			'X-Robots-Tag: noai',
			'EU Article 4 TDM',
			'JA4 TLS Fingerprinting',
			'Proof-of-Work (Altcha / Turnstile)'
		],
		description:
			'Govern AI/LLM crawlers with RFC 9309 and llms.txt, enforce machine-readable EU TDM reservations, analyze JA4 TLS fingerprints, and deploy zero-tracking Proof-of-Work bot defenses.'
	},
	{
		id: 'compliance-eu-regulations',
		href: '/compliance/eu-regulations',
		track: 'Security, Privacy & EU Regulations',
		title: '37. EU Data Regulations: GDPR, ePrivacy, DMA/DSA & EU AI Act',
		category: 'EU Compliance & Governance',
		tech: [
			'GDPR DSAR Automation',
			'ePrivacy Cookieless Model',
			'DMA / DSA Portability',
			'EU AI Act Disclosures',
			'EU Sovereign Data Residency',
			'Audit Trails'
		],
		description:
			'Implement robust compliance architectures for GDPR erasure/export webhooks, ePrivacy consent state machines, EU AI Act content transparency, and EU data sovereignty routing.'
	}
];

export function getCurriculumByTrack(moduleList: CurriculumModule[] = curriculum) {
	return TRACK_ORDER.map((track) => ({
		track,
		modules: moduleList.filter((m) => m.track === track)
	})).filter((group) => group.modules.length > 0);
}
