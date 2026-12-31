<script lang="ts">
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { Badge, Button, EmptyState, Icon } from 'yaxa-svelte';
	import { curriculum, TRACK_ORDER } from '#lib/data/curriculum.js';

	// Initialize from URL params on the client; fall back to safe defaults during prerender.
	let activeTrack = $state<string>(browser ? (page.url.searchParams.get('track') ?? 'All') : 'All');

	// Call this from user-interaction handlers only — never from a reactive $effect.
	function updateUrl() {
		if (!browser) return;
		const url = new URL(page.url.href);
		if (activeTrack !== 'All') {
			url.searchParams.set('track', activeTrack);
		} else {
			url.searchParams.delete('track');
		}
		if (url.search !== page.url.search) {
			goto(url, { shallow: true, replace: true });
		}
	}

	let filteredModules = $derived(
		curriculum.filter((mod) => activeTrack === 'All' || mod.track === activeTrack)
	);
</script>

<div class="mx-auto max-w-7xl space-y-8 p-6 sm:p-10">
	<!-- Hero Section -->
	<div class="space-y-3">
		<span
			class="inline-block rounded-lg bg-primary-50 px-3 py-1 font-mono text-sm font-bold tracking-wider text-primary-600 uppercase transition-colors dark:bg-primary-950/60 dark:text-primary-400"
		>
			Engineering Labs & Architecture 2026
		</span>

		<h1 class="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
			Full-Stack Architecture Labs
		</h1>

		<p class="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
			{curriculum.length} production-grade engineering modules covering Svelte 5 Universal Runes & Async
			streaming, SvelteKit 3 routing & adapters, Nuxt 4, Nitro & Hono engines, Node 26 / Bun / Deno runtimes,
			SSG/SSR rendering strategies, strict CSP security, and software licence architectures.
		</p>
	</div>

	<!-- Unified Filter Toolbar (Track Pills) -->
	<div
		class="flex flex-wrap items-center gap-2 border-y border-slate-200/80 py-5 dark:border-slate-800/80"
	>
		<Button
			variant={activeTrack === 'All' ? 'solid' : 'subtle'}
			color={activeTrack === 'All' ? 'primary' : 'neutral'}
			size="sm"
			class="rounded-xl font-mono text-sm"
			onclick={() => {
				activeTrack = 'All';
				updateUrl();
			}}
		>
			All ({curriculum.length})
		</Button>

		{#each TRACK_ORDER as track (track)}
			{const count = $derived(curriculum.filter((m) => m.track === track).length)}
			<Button
				variant={activeTrack === track ? 'solid' : 'subtle'}
				color={activeTrack === track ? 'primary' : 'neutral'}
				size="sm"
				class="rounded-xl font-mono text-sm"
				onclick={() => {
					activeTrack = track;
					updateUrl();
				}}
			>
				{track} ({count})
			</Button>
		{/each}
	</div>

	<!-- Cards Grid -->
	{#if filteredModules.length > 0}
		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each filteredModules as mod (mod.id)}
				<a
					href={mod.href}
					class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm yaxa-surface-elevated transition-all hover:-translate-y-1 hover:border-primary-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-primary-500/50"
				>
					<div class="space-y-3.5">
						<div class="flex items-center justify-between">
							<Badge variant="soft" color="primary" size="sm">
								{mod.category}
							</Badge>
							<span class="font-mono text-sm text-slate-400">
								{mod.tech[0]}
							</span>
						</div>

						<div>
							<h3
								class="text-xl font-bold tracking-tight text-slate-900 transition group-hover:text-primary-600 dark:text-white dark:group-hover:text-primary-400"
							>
								{mod.title}
							</h3>
							<p
								class="mt-2 line-clamp-2 text-base leading-relaxed text-slate-600 dark:text-slate-300"
							>
								{mod.description}
							</p>
						</div>
					</div>

					<div class="mt-6 flex flex-wrap items-center gap-1.5 pt-4">
						{#each mod.tech as t (t)}
							<Badge variant="subtle" color="neutral" size="xs">
								{t}
							</Badge>
						{/each}
					</div>
				</a>
			{/each}
		</div>
	{:else}
		<EmptyState
			title="No architectural modules found"
			description="No engineering modules found in this category."
			icon="folder"
			size="md"
			class="border-dashed"
		>
			{#snippet actions()}
				<Button
					variant="soft"
					color="primary"
					size="sm"
					class="font-mono text-sm"
					onclick={() => {
						activeTrack = 'All';
						updateUrl();
					}}
				>
					Reset track filter
				</Button>
			{/snippet}
		</EmptyState>
	{/if}

	<footer
		class="mt-16 flex flex-col items-center justify-center gap-2 border-t border-slate-200/80 pt-8 text-center font-mono text-sm text-slate-500 sm:flex-row sm:gap-4 dark:border-slate-800/80 dark:text-slate-400"
	>
		<div>
			Made possible with <a
				href="https://yaxa.vercel.app"
				target="_blank"
				rel="noreferrer"
				class="font-bold text-primary-600 hover:underline dark:text-primary-400"
			>
				yaxa-svelte
			</a>
			&
			<a
				href="https://svelte.dev"
				target="_blank"
				rel="noreferrer"
				class="font-bold text-primary-600 hover:underline dark:text-primary-400"
			>
				Svelte 5
			</a>
		</div>
		<span class="hidden text-slate-300 sm:inline dark:text-slate-700">•</span>
		<a
			href="https://github.com/FuntionalFrost/web-dev-aio"
			target="_blank"
			rel="noreferrer"
			class="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-primary-600 hover:underline dark:text-slate-300 dark:hover:text-primary-400"
		>
			<Icon name="github" size="xs" />
			<span>GitHub</span>
		</a>
	</footer>
</div>
