import { curriculum } from '#lib/data/curriculum.js';

export interface RoadmapResource {
	title: string;
	url: string;
}

export interface TreeNode {
	id: string;
	title: string;
	description: string;
	duration: string;
	row: number;
	col: number;
	prerequisites: string[];
	labHref?: string;
	labTitle?: string;
	resources: RoadmapResource[];
}

const rawTreeData: Omit<TreeNode, 'labTitle'>[] = [
	{
		id: 'html-semantics',
		title: 'HTML & Semantics',
		description:
			'Master document structure, landmark elements, forms, dialogs, and accessible markup foundations.',
		duration: '4 hours',
		row: 0,
		col: 1,
		prerequisites: [],
		labHref: '/foundations/html5',
		resources: [
			{
				title: 'MDN: HTML Elements Reference',
				url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element'
			},
			{ title: 'web.dev: Learn HTML', url: 'https://web.dev/learn/html' }
		]
	},
	{
		id: 'css-layouts',
		title: 'CSS & Modern Layouts',
		description:
			'Build resilient responsive interfaces with Flexbox, CSS Grid, custom properties, and container queries.',
		duration: '6 hours',
		row: 1,
		col: 0,
		prerequisites: ['html-semantics'],
		labHref: '/foundations/styling-assets',
		resources: [
			{
				title: 'MDN: CSS Grid Layout',
				url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout'
			},
			{ title: 'web.dev: Learn CSS', url: 'https://web.dev/learn/css' }
		]
	},
	{
		id: 'javascript-core',
		title: 'JavaScript & Metaprogramming',
		description:
			'Understand closures, async/await, ES modules, Proxy/Reflect traps, and modern DOM APIs.',
		duration: '10 hours',
		row: 1,
		col: 2,
		prerequisites: ['html-semantics'],
		labHref: '/ecmascript/metaprogramming',
		resources: [
			{
				title: 'MDN: JavaScript Guide',
				url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide'
			},
			{ title: 'javascript.info', url: 'https://javascript.info/' }
		]
	},
	{
		id: 'tailwind-design',
		title: 'Tailwind & Design Systems',
		description:
			'Compose utility-first interfaces, @theme design tokens, dark mode theming, and fluid typography.',
		duration: '5 hours',
		row: 2,
		col: 0,
		prerequisites: ['css-layouts'],
		labHref: '/foundations/styling-assets',
		resources: [{ title: 'Tailwind CSS Documentation', url: 'https://tailwindcss.com/docs' }]
	},
	{
		id: 'typescript',
		title: 'TypeScript 6',
		description:
			'Add static type safety with generics, discriminated unions, satisfies, mapped types, and strict compiler checks.',
		duration: '8 hours',
		row: 2,
		col: 2,
		prerequisites: ['javascript-core'],
		labHref: '/foundations/typescript',
		resources: [
			{
				title: 'TypeScript Handbook',
				url: 'https://www.typescriptlang.org/docs/handbook/intro.html'
			}
		]
	},
	{
		id: 'svelte-runes',
		title: 'Svelte 5 & Hydration',
		description:
			'Build fine-grained reactive UIs using $state, $derived, snippets, streaming SSR, and hydration boundaries.',
		duration: '8 hours',
		row: 3,
		col: 1,
		prerequisites: ['tailwind-design', 'typescript'],
		labHref: '/rendering/hydration-serialization',
		resources: [{ title: 'Svelte 5 Docs', url: 'https://svelte.dev/docs/svelte/overview' }]
	},
	{
		id: 'sveltekit-fullstack',
		title: 'Full-Stack Architecture',
		description:
			'Ship full-stack applications with SSG/SSR strategies, project hierarchies, edge APIs, and static/serverless adapters.',
		duration: '10 hours',
		row: 4,
		col: 1,
		prerequisites: ['svelte-runes'],
		labHref: '/runtimes/project-structures',
		resources: [{ title: 'SvelteKit Docs', url: 'https://svelte.dev/docs/kit/introduction' }]
	},
	{
		id: 'apis-data-ai',
		title: 'APIs, Databases & AI',
		description:
			'Design type-safe RPC contracts, real-time SSE/WebSocket streams, Drizzle ORM databases, and streaming AI agents with RAG.',
		duration: '12 hours',
		row: 5,
		col: 0,
		prerequisites: ['sveltekit-fullstack'],
		labHref: '/apis/ai-fullstack',
		resources: [
			{
				title: 'MDN: Server-Sent Events (SSE)',
				url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events'
			},
			{ title: 'Drizzle ORM Docs', url: 'https://orm.drizzle.team/docs/overview' }
		]
	},
	{
		id: 'auth-storage',
		title: 'Auth, Passkeys & Storage',
		description:
			'Implement WebAuthn passkeys, HttpOnly sessions, stateless EdDSA JWTs, and presigned S3/Cloudflare R2 object uploads.',
		duration: '8 hours',
		row: 5,
		col: 2,
		prerequisites: ['sveltekit-fullstack'],
		labHref: '/infra/better-auth',
		resources: [
			{ title: 'Better Auth Docs', url: 'https://www.better-auth.com/docs' },
			{
				title: 'MDN: Web Authentication API',
				url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API'
			}
		]
	},
	{
		id: 'cloud-observability',
		title: 'Cloud, Containers & OTel',
		description:
			'Deploy to Edge Workers, Docker/Podman, or single-file binaries with OpenTelemetry tracing, Core Web Vitals, and PII-safe logs.',
		duration: '10 hours',
		row: 6,
		col: 0,
		prerequisites: ['apis-data-ai'],
		labHref: '/operations/observability',
		resources: [
			{ title: 'OpenTelemetry JS Docs', url: 'https://opentelemetry.io/docs/languages/js/' },
			{
				title: 'Cloudflare Workers Docs',
				url: 'https://developers.cloudflare.com/workers/'
			}
		]
	},
	{
		id: 'security-compliance',
		title: 'Security, Privacy & EU Law',
		description:
			'Harden apps with Strict CSP nonces, COOP/COEP isolation, OHTTP anonymity, AI bot governance, and GDPR/EU AI Act compliance.',
		duration: '8 hours',
		row: 6,
		col: 2,
		prerequisites: ['auth-storage'],
		labHref: '/security/defensive-headers',
		resources: [
			{
				title: 'MDN: Content Security Policy (CSP)',
				url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP'
			},
			{ title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' }
		]
	},
	{
		id: 'production-mastery',
		title: 'Testing, CI & Production',
		description:
			'Lock in production quality with Vitest, Playwright E2E, Node.js native CLI (--test/--check/--watch), and Biome/ESLint CI gates.',
		duration: '6 hours',
		row: 7,
		col: 1,
		prerequisites: ['cloud-observability', 'security-compliance'],
		labHref: '/operations/testing',
		resources: [
			{ title: 'Vitest Docs', url: 'https://vitest.dev/guide/' },
			{ title: 'Biome Docs', url: 'https://biomejs.dev/guides/getting-started/' }
		]
	}
];

// Derive lab titles from the curriculum so numbering never drifts out of sync.
export const treeData: TreeNode[] = rawTreeData.map((node) => ({
	...node,
	labTitle: curriculum.find((m) => m.href === node.labHref)?.title
}));
