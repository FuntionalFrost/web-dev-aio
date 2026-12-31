<script lang="ts">
	import LabCard from '#lib/components/LabCard.svelte';

	type PlatformKey = 'cloudflare' | 'vercel' | 'netlify' | 'vps' | 'binary';
	let selectedPlatform = $state<PlatformKey>('cloudflare');

	const platforms: Record<
		PlatformKey,
		{
			name: string;
			shortName: string;
			runtime: string;
			coldStart: string;
			egressCost: string;
			deploySvelteKit: string;
			deployNuxt: string;
			configFile: string;
			configSnippet: string;
			pros: string[];
		}
	> = {
		cloudflare: {
			name: 'Cloudflare Workers / Pages',
			shortName: 'Cloudflare',
			runtime: 'V8 Edge Isolates (workerd)',
			coldStart: '0 - 5ms (Instant)',
			egressCost: 'Free ($0 / GB worldwide)',
			deploySvelteKit: '@sveltejs/adapter-cloudflare',
			deployNuxt: 'nitro.config.ts preset: "cloudflare-pages"',
			configFile: 'wrangler.jsonc',
			configSnippet: `{
  "name": "web-app",
  "main": ".svelte-kit/cloudflare/_worker.js",
  "compatibility_date": "2026-12-01",
  "compatibility_flags": ["nodejs_compat"],
  "d1_databases": [{ "binding": "DB", "database_name": "app-db" }],
  "r2_buckets": [{ "binding": "MEDIA", "bucket_name": "app-media" }]
}`,
			pros: [
				'Zero cold starts across 300+ global edge locations',
				'Included KV, D1 (SQLite), and R2 (S3-compatible storage)',
				'Extremely cost-effective for high-traffic APIs'
			]
		},
		vercel: {
			name: 'Vercel Serverless & Edge',
			shortName: 'Vercel',
			runtime: 'AWS Lambda Node.js containers + Edge Functions',
			coldStart: '120 - 450ms (Serverless)',
			egressCost: 'Tiered bandwidth pricing',
			deploySvelteKit: '@sveltejs/adapter-vercel',
			deployNuxt: 'nitro.config.ts preset: "vercel"',
			configFile: 'vercel.json',
			configSnippet: `{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["iad1", "fra1"],
  "headers": [
    {
      "source": "/_app/immutable/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}`,
			pros: [
				'Seamless git integration with automatic preview branches',
				'First-class Incremental Static Regeneration (ISR)',
				'Integrated telemetry, speed insights, and analytics'
			]
		},
		netlify: {
			name: 'Netlify Edge & Core',
			shortName: 'Netlify',
			runtime: 'Deno Edge + Node Serverless',
			coldStart: '20 - 100ms',
			egressCost: 'Standard CDN bandwidth tiers',
			deploySvelteKit: '@sveltejs/adapter-netlify',
			deployNuxt: 'nitro.config.ts preset: "netlify"',
			configFile: 'netlify.toml',
			configSnippet: `[build]
  command = "pnpm build"
  publish = "build"

[[headers]]
  for = "/_app/immutable/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"`,
			pros: [
				'Powerful edge middleware and dynamic rewrites',
				'Branch deploys and split testing out of the box',
				'Form capture and identity services'
			]
		},
		vps: {
			name: 'Dedicated VPS (Caddy + systemd)',
			shortName: 'VPS',
			runtime: 'Long-lived Node 26 / Bun + Reverse Proxy',
			coldStart: '0ms (Always Warm)',
			egressCost: 'Flat TB/month included ($5–$12/mo)',
			deploySvelteKit: '@sveltejs/adapter-node',
			deployNuxt: 'nitro.config.ts preset: "node-server"',
			configFile: 'Caddyfile + systemd',
			configSnippet: `# /etc/caddy/Caddyfile (Auto HTTPS + HTTP/3)
app.example.com {
  encode zstd gzip
  reverse_proxy 127.0.0.1:3000
}

# /etc/systemd/system/web-app.service
[Service]
ExecStart=/usr/bin/node /srv/app/build/index.js
Restart=always
Environment=PORT=3000 ORIGIN=https://app.example.com`,
			pros: [
				'Predictable flat-rate billing with zero serverless timeout or cold starts',
				'Ideal for stateful WebSockets, long-running jobs, and local SQLite + Litestream',
				'Full control over OS, firewall, and reverse proxy (Caddy/Nginx)'
			]
		},
		binary: {
			name: 'Single-File / Binary Executable',
			shortName: 'Single Binary',
			runtime: 'Self-contained ELF / PE / Mach-O executable',
			coldStart: '< 10ms (Zero node_modules)',
			egressCost: 'Host-dependent (VPS, Bare Metal, IoT)',
			deploySvelteKit: 'adapter-node + Bun/Deno/SEA bundle',
			deployNuxt: 'nitro build + compiled entrypoint',
			configFile: 'Compile Commands',
			configSnippet: `# 1. Bun Single-File Executable
bun build --compile --minify ./build/index.js --outfile web-app

# 2. Deno Standalone Binary
deno compile --allow-net --allow-env --output web-app ./build/index.js

# 3. Node.js 26 SEA (Single Executable Application)
node --experimental-sea-config sea-config.json`,
			pros: [
				'Ships entire runtime + app + assets in one portable executable',
				'Zero runtime dependencies (no Node/pnpm install on target server)',
				'Ideal for air-gapped environments, CLI appliances, and minimal scratch containers'
			]
		}
	};
</script>

<LabCard title="Cloud, VPS & Binary Deployment Matrix" badge="Deploy Topologies">
	<div class="space-y-4 font-mono text-sm">
		<div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
			{#each ['cloudflare', 'vercel', 'netlify', 'vps', 'binary'] as const as pk (pk)}
				<button
					onclick={() => (selectedPlatform = pk)}
					class="min-w-0 truncate rounded-xl border p-2.5 text-center text-sm font-bold transition {selectedPlatform ===
					pk
						? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
						: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
				>
					{platforms[pk].shortName}
				</button>
			{/each}
		</div>

		<div
			class="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950"
		>
			<div>
				<h4 class="text-base font-bold text-slate-900 dark:text-white">
					{platforms[selectedPlatform].name}
				</h4>
				<p class="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
					Runtime: {platforms[selectedPlatform].runtime}
				</p>
			</div>

			<div class="grid grid-cols-2 gap-3 pt-1">
				<div
					class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-900 dark:bg-indigo-950/40"
				>
					<span class="text-sm font-bold text-indigo-600 uppercase dark:text-indigo-400">
						Cold Start Latency:
					</span>
					<p class="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
						{platforms[selectedPlatform].coldStart}
					</p>
				</div>
				<div
					class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900 dark:bg-emerald-950/40"
				>
					<span class="text-sm font-bold text-emerald-600 uppercase dark:text-emerald-400">
						Bandwidth / Egress:
					</span>
					<p class="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
						{platforms[selectedPlatform].egressCost}
					</p>
				</div>
			</div>

			<div class="space-y-1.5 text-sm">
				<div class="flex items-center justify-between gap-2">
					<span class="shrink-0 font-bold text-slate-500">SvelteKit Config:</span>
					<span class="truncate font-bold text-indigo-600 dark:text-indigo-400">
						{platforms[selectedPlatform].deploySvelteKit}
					</span>
				</div>
				<div class="flex items-center justify-between gap-2">
					<span class="shrink-0 font-bold text-slate-500">Nuxt Nitro Preset:</span>
					<span class="truncate font-bold text-emerald-600 dark:text-emerald-400">
						{platforms[selectedPlatform].deployNuxt}
					</span>
				</div>
			</div>

			<div class="border-t border-slate-200 pt-2 dark:border-slate-800">
				<span class="text-sm font-bold text-slate-500 uppercase">Key Strengths:</span>
				<ul class="mt-1 space-y-1 text-sm text-slate-700 dark:text-slate-300">
					{#each platforms[selectedPlatform].pros as pro (pro)}
						<li>• {pro}</li>
					{/each}
				</ul>
			</div>

			<div class="space-y-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
				<span class="text-sm font-bold text-slate-500 uppercase">
					Recommended Config ({platforms[selectedPlatform].configFile}):
				</span>
				<pre
					class="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-300">{platforms[
						selectedPlatform
					].configSnippet}</pre>
			</div>
		</div>
	</div>
</LabCard>
