<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { Badge } from 'yaxa-svelte';
	import LabPagination from '#lib/components/LabPagination.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import { curriculum } from '#lib/data/curriculum.js';
	import { cleanPath } from '#lib/utils/url.js';
	import { SITE } from '#lib/config/site.js';

	let {
		moduleId,
		title: propTitle,
		description: propDescription,
		rawCode,
		code,
		language,
		filename,
		guideHtml,
		guide,
		children,
		lab,
		sandbox
	}: {
		moduleId?: string;
		title?: string;
		description?: string;
		rawCode?: string;
		code?: string;
		language?: string;
		filename?: string;
		guideHtml?: string;
		guide?: Snippet;
		children?: Snippet;
		lab?: Snippet;
		sandbox?: Snippet;
	} = $props();

	// Resolve active curriculum module by moduleId or current route path
	let mod = $derived(
		curriculum.find(
			(m) => (moduleId && m.id === moduleId) || cleanPath(m.href) === cleanPath(page.url.pathname)
		)
	);

	let title = $derived(propTitle ?? mod?.title ?? 'Engineering Lab');
	let description = $derived(propDescription ?? mod?.description ?? SITE.description);
	let interactiveSnippet = $derived(children ?? lab ?? sandbox);
</script>

<div class="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-2">
	<!-- Left Column: Header & CodeBlock -->
	<div class="prose flex max-w-none min-w-0 flex-col justify-start prose-slate dark:prose-invert">
		<div class="not-prose mb-3 flex flex-wrap items-center gap-2.5">
			<span
				class="inline-block rounded-lg bg-primary-50 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-primary-600 uppercase transition-colors dark:bg-primary-950/60 dark:text-primary-400"
			>
				{mod?.track ?? 'Engineering Track'}
			</span>
			<Badge variant="soft" color="primary" size="sm">
				{mod?.category ?? 'Architecture Guide'}
			</Badge>
		</div>

		<h1 class="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
			{title}
		</h1>
		<p class="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
			{description}
		</p>

		{#if rawCode || code}
			<div class="not-prose my-2">
				<CodeBlock {rawCode} {code} {language} {filename} />
			</div>
		{/if}
	</div>

	<!-- Right Column: Interactive Simulators -->
	<div class="flex min-w-0 flex-col gap-6">
		{#if interactiveSnippet}
			{@render interactiveSnippet()}
		{/if}
	</div>

	<!-- Full-Width Architectural Guide (prevents wide tables from squeezing) -->
	{#if guideHtml || guide}
		<div
			class="col-span-full prose max-w-none space-y-4 rounded-2xl border border-slate-200/80 bg-white/60 p-6 text-base leading-relaxed prose-slate sm:p-8 sm:text-lg dark:border-slate-800/80 dark:bg-slate-900/30 dark:prose-invert [&_h3]:mt-0 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:dark:text-white [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
		>
			{#if guideHtml}
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html guideHtml}
			{:else if guide}
				{@render guide()}
			{/if}
		</div>
	{/if}

	<LabPagination />
</div>
