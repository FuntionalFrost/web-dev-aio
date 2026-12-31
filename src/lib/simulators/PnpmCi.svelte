<script lang="ts">
	import LabCard from '#lib/components/LabCard.svelte';

	let simulatedCiStatus = $state<'idle' | 'running' | 'success'>('idle');
	let completedSteps = $state<string[]>([]);
	let lintEngine = $state<'eslint-prettier' | 'biome' | 'vite-plus'>('biome');

	async function triggerCiPipeline() {
		simulatedCiStatus = 'running';
		completedSteps = [];

		const lintStep =
			lintEngine === 'vite-plus'
				? '✓ Lint & Format: vp check (Oxlint + Oxfmt + Vite Task cache hit in 0.14s)'
				: lintEngine === 'biome'
					? '✓ Lint & Format: biome ci . (0.18s — format, lint, organizeImports)'
					: '✓ Lint & Format: prettier & eslint (passed)';

		const steps = [
			'✓ Checkout Repository (actions/checkout@v7)',
			'✓ Setup PNPM with cache (pnpm/setup@v3)',
			'✓ Setup Node.js 26 LTS (actions/setup-node@v4)',
			'✓ Install Dependencies: pnpm install --frozen-lockfile (1.2s)',
			'✓ Type Check: pnpm check (0 errors)',
			lintStep,
			'✓ Build & Static Prerender: pnpm build (100% pre-compressed static assets)'
		];

		for (const step of steps) {
			await new Promise((r) => setTimeout(r, 250));
			completedSteps = [...completedSteps, step];
		}
		simulatedCiStatus = 'success';
	}
</script>

<LabCard title="Automated GitHub Actions CI Matrix Simulator" badge="ci.yml Runner">
	<div class="space-y-4">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<div class="space-y-1.5">
				<p class="text-base text-slate-600 dark:text-slate-300">
					Simulate a commit trigger on main branch:
				</p>
				<div class="flex flex-wrap items-center gap-1.5">
					<span class="text-xs font-semibold text-slate-500 uppercase">Quality Gate:</span>
					<button
						type="button"
						onclick={() => (lintEngine = 'vite-plus')}
						class="rounded-lg border px-2.5 py-1 text-xs font-bold transition {lintEngine ===
						'vite-plus'
							? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
							: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
					>
						Vite+ (Oxlint + Oxfmt)
					</button>
					<button
						type="button"
						onclick={() => (lintEngine = 'biome')}
						class="rounded-lg border px-2.5 py-1 text-xs font-bold transition {lintEngine ===
						'biome'
							? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
							: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
					>
						Biome (Rust)
					</button>
					<button
						type="button"
						onclick={() => (lintEngine = 'eslint-prettier')}
						class="rounded-lg border px-2.5 py-1 text-xs font-bold transition {lintEngine ===
						'eslint-prettier'
							? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
							: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
					>
						ESLint + Prettier
					</button>
				</div>
			</div>
			<button
				onclick={triggerCiPipeline}
				disabled={simulatedCiStatus === 'running'}
				class="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-500 disabled:opacity-50"
			>
				{simulatedCiStatus === 'running' ? 'Executing CI Steps...' : 'Dispatch CI Workflow'}
			</button>
		</div>

		<div
			class="space-y-2 rounded-2xl border border-slate-200 bg-slate-950 p-5 font-mono text-sm text-slate-100 dark:border-slate-800"
		>
			<div
				class="flex items-center justify-between border-b border-slate-800 pb-2 text-sm text-slate-500 uppercase dark:text-slate-400"
			>
				<span>Workflow: CI & Quality Gate Matrix (Node 24, 26)</span>
				<span
					class={simulatedCiStatus === 'success'
						? 'font-bold text-emerald-400'
						: simulatedCiStatus === 'running'
							? 'animate-pulse text-amber-400'
							: 'text-slate-500'}
				>
					{simulatedCiStatus.toUpperCase()}
				</span>
			</div>

			<div class="mt-3 space-y-1.5">
				{#each completedSteps as step (step)}
					<div class="text-emerald-400">{step}</div>
				{:else}
					<div class="text-slate-500">Ready to dispatch. Press button above to run pipeline.</div>
				{/each}
			</div>
		</div>
	</div>
</LabCard>
