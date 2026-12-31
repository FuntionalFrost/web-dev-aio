<script lang="ts">
	import LabCard from '#lib/components/LabCard.svelte';

	let exportKey = $state<'root' | 'subpath' | 'theme'>('root');
	let viteTool = $state<'vite-rolldown' | 'tsdown' | 'oxlint-oxfmt' | 'vitest' | 'vite-task'>(
		'vite-rolldown'
	);

	const vitePlusStack = {
		'vite-rolldown': {
			label: 'Vite 8 + Rolldown',
			command: 'vp dev / vp build',
			replaces: 'Vite 5/6 + Rollup + esbuild',
			summary: 'Unified Rust bundler and instant HMR engine for app dev and production builds.'
		},
		tsdown: {
			label: 'tsdown',
			command: 'vp pack / tsdown',
			replaces: 'tsup / unbuild',
			summary: 'Rolldown-powered zero-config TypeScript library bundler with fast .d.ts output.'
		},
		'oxlint-oxfmt': {
			label: 'Oxlint + Oxfmt',
			command: 'vp lint / vp fmt',
			replaces: 'ESLint + Prettier',
			summary: 'Oxc Rust linter and Prettier-compatible formatter under one config.'
		},
		vitest: {
			label: 'Vitest',
			command: 'vp test / vitest',
			replaces: 'Jest / Karma',
			summary: 'Vite-native unit and component test runner sharing your exact Vite config.'
		},
		'vite-task': {
			label: 'Vite Task',
			command: 'vp run <task>',
			replaces: 'Turborepo / Nx scripts',
			summary: 'Cached monorepo task runner with automatic input inference and zero boilerplate.'
		}
	};

	const exportMappings = {
		root: {
			entry: '.',
			types: './dist/index.d.ts',
			import: './dist/index.js',
			description: 'Main library bundle exporting runes components and utilities.'
		},
		subpath: {
			entry: './server',
			types: './dist/server/index.d.ts',
			import: './dist/server/index.js',
			description: 'Server-only subpath export preventing client leak.'
		},
		theme: {
			entry: './theme.css',
			import: './dist/theme.css',
			types: 'N/A (CSS)',
			description: 'Raw pre-compiled CSS styling tokens.'
		}
	};

	const viteVsBunRows = [
		{
			dimension: 'Core Role',
			vitePlus: 'Unified build toolchain (Node/Bun/Deno)',
			bun: 'All-in-one JS/TS runtime + CLI (JSC + Zig)'
		},
		{
			dimension: 'Bundling',
			vitePlus: 'Vite 8 + Rolldown + tsdown (vp pack)',
			bun: 'bun build + --compile single binaries'
		},
		{
			dimension: 'Lint & Format',
			vitePlus: 'Oxlint (vp lint) + Oxfmt (vp fmt)',
			bun: 'bun lint (1,000+ rules) + bun fmt'
		},
		{
			dimension: 'Test & Types',
			vitePlus: 'Vitest (vp test) + tsc / svelte-check',
			bun: 'bun test + native bun check'
		},
		{
			dimension: 'Best Fit',
			vitePlus: 'Framework apps (SvelteKit/Nuxt) & monorepos',
			bun: 'APIs, CLIs, single binaries & unified runtime'
		}
	];
</script>

<LabCard title="package.json Conditional Exports Resolver" badge="Subpath Exports">
	<div class="space-y-4 font-mono text-sm">
		<div class="grid grid-cols-3 gap-2">
			<button
				onclick={() => (exportKey = 'root')}
				class="rounded-xl border p-2.5 text-center text-sm font-bold transition {exportKey ===
				'root'
					? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
					: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
			>
				"." (Root)
			</button>
			<button
				onclick={() => (exportKey = 'subpath')}
				class="rounded-xl border p-2.5 text-center text-sm font-bold transition {exportKey ===
				'subpath'
					? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
					: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
			>
				"./server"
			</button>
			<button
				onclick={() => (exportKey = 'theme')}
				class="rounded-xl border p-2.5 text-center text-sm font-bold transition {exportKey ===
				'theme'
					? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
					: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
			>
				"./theme.css"
			</button>
		</div>

		<div
			class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
		>
			<div class="flex items-center justify-between">
				<span class="text-slate-500">Target Export:</span>
				<span class="text-base font-bold text-indigo-600 dark:text-indigo-400">
					{exportMappings[exportKey].entry}
				</span>
			</div>
			<div class="flex items-center justify-between">
				<span class="text-slate-500">TypeScript Types:</span>
				<span class="text-sm font-semibold text-slate-800 dark:text-slate-200">
					{exportMappings[exportKey].types}
				</span>
			</div>
			<div class="flex items-center justify-between">
				<span class="text-slate-500">ESM Bundle:</span>
				<span class="text-sm font-semibold text-slate-800 dark:text-slate-200">
					{exportMappings[exportKey].import}
				</span>
			</div>
			<p
				class="border-t border-slate-200 pt-2 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400"
			>
				{exportMappings[exportKey].description}
			</p>
		</div>

		<div
			class="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
		>
			<div class="flex flex-wrap items-center justify-between gap-2">
				<span class="text-xs font-bold tracking-wider text-slate-500 uppercase">
					Vite+ (vp) / VoidZero Unified Stack
				</span>
				<span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
					{vitePlusStack[viteTool].command}
				</span>
			</div>

			<div class="flex flex-wrap gap-1.5">
				{#each Object.entries(vitePlusStack) as [key, item] (key)}
					<button
						type="button"
						onclick={() => (viteTool = key as typeof viteTool)}
						class="rounded-lg border px-2.5 py-1.5 text-xs font-bold transition {viteTool === key
							? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
							: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
					>
						{item.label}
					</button>
				{/each}
			</div>

			<div class="space-y-1 border-t border-slate-200 pt-2.5 dark:border-slate-800">
				<div class="text-xs text-slate-500">
					Replaces: <span class="font-semibold text-slate-700 dark:text-slate-300">
						{vitePlusStack[viteTool].replaces}
					</span>
				</div>
				<p class="text-sm text-slate-700 dark:text-slate-300">
					{vitePlusStack[viteTool].summary}
				</p>
			</div>
		</div>

		<div
			class="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
		>
			<div class="flex flex-wrap items-center justify-between gap-2">
				<span class="text-xs font-bold tracking-wider text-slate-500 uppercase">
					Vite+ (vp) vs Bun 1.5+
				</span>
				<span class="text-xs text-slate-500">Build Toolchain vs All-in-One Runtime</span>
			</div>

			<div class="overflow-x-auto">
				<table class="w-full border-collapse text-left text-xs">
					<thead>
						<tr class="border-b border-slate-200 text-slate-500 dark:border-slate-800">
							<th class="py-1.5 pr-3 font-semibold">Dimension</th>
							<th class="py-1.5 pr-3 font-semibold text-indigo-600 dark:text-indigo-400">
								Vite+ (vp)
							</th>
							<th class="py-1.5 font-semibold text-amber-600 dark:text-amber-400">Bun 1.5+</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-slate-200/70 dark:divide-slate-800/70">
						{#each viteVsBunRows as row (row.dimension)}
							<tr>
								<td class="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
									{row.dimension}
								</td>
								<td class="py-2 pr-3 text-slate-600 dark:text-slate-400">{row.vitePlus}</td>
								<td class="py-2 text-slate-600 dark:text-slate-400">{row.bun}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</LabCard>
