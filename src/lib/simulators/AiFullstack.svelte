<script lang="ts">
	import LabCard from '#lib/components/LabCard.svelte';
	import { AiChat, type AiMessage } from 'yaxa-svelte';

	type PipelineMode = 'rag' | 'tool_call' | 'structured';
	interface Checkpoint {
		id: string;
		label: string;
		messages: AiMessage[];
	}

	let mode = $state<PipelineMode>('rag');
	let isStreaming = $state(false);
	let streamTimer: ReturnType<typeof setInterval> | null = null;

	const initialMessages: AiMessage[] = [
		{
			id: 'ai-1',
			role: 'user',
			content: 'Compare Cloudflare D1 and Turso libSQL for globally distributed SvelteKit apps.'
		},
		{
			id: 'ai-2',
			role: 'assistant',
			content:
				'Both run SQLite at the edge, but optimize different topologies:\n\n- **Cloudflare D1**: Native `env.DB` Worker binding with zero connection strings and read replication.\n- **Turso / libSQL**: Supports embedded local file replicas (`syncUrl`) inside Node/Bun/Container servers.',
			thought: {
				duration: 0.7,
				text: 'Embedding query with text-embedding-3-small, querying pgvector cosine similarity (k=3), and synthesizing grounded response...',
				steps: [
					'Embed query into 1536-dim vector',
					'pgvector cosine search: labs/databases-orm (0.94)',
					'Stream SSE tokens validated against schema'
				]
			},
			tools: [
				{
					name: 'vector_search_labs',
					status: 'success',
					args: { query: 'D1 vs Turso libSQL', topK: 3, minScore: 0.8 },
					result: { matchedIds: ['infra-databases-orm', 'cloud-platforms-deploy'], latencyMs: 14 }
				}
			]
		}
	];

	let messages = $state<AiMessage[]>(initialMessages);
	let history = $state<AiMessage[][]>([]);
	let checkpoints = $state<Checkpoint[]>([
		{ id: 'cp-0', label: 'Initial Baseline', messages: structuredClone(initialMessages) }
	]);

	function stopStreaming(interrupted = false) {
		if (streamTimer) {
			clearInterval(streamTimer);
			streamTimer = null;
		}
		if (isStreaming) {
			isStreaming = false;
			messages = messages.map((m, idx) =>
				idx === messages.length - 1 && m.role === 'assistant'
					? {
							...m,
							isStreaming: false,
							content: interrupted
								? `${m.content}\n\n*[Stream interrupted via AbortSignal]*`
								: m.content
						}
					: m
			);
		}
	}

	function handleSend(text: string) {
		stopStreaming(false);
		history = [...history, structuredClone(messages)];

		const isTool = mode === 'tool_call';
		const isStruct = mode === 'structured';
		const fullResponse = isStruct
			? '```json\n{\n  "recommendation": "Cloudflare D1",\n  "reason": "Zero-socket Worker binding",\n  "confidence": 0.96\n}\n```'
			: isTool
				? 'Executed `inspect_stack_binding` and verified zero-egress R2 + D1 Worker bindings for your query.'
				: 'Retrieved 3 semantic chunks from `pgvector` and streamed the grounded comparison over HTTP/2 SSE.';

		const assistantId = `a-${Date.now()}`;
		messages = [
			...messages,
			{ id: `u-${Date.now()}`, role: 'user', content: text },
			{
				id: assistantId,
				role: 'assistant',
				content: '',
				isStreaming: true,
				thought: {
					duration: 0.5,
					text: `Running ${mode} pipeline for prompt...`,
					steps: [
						'Validate input & apply rate limit',
						isStruct
							? 'Enforce Standard Schema JSON output'
							: isTool
								? 'Dispatch typed tool call with Zod args'
								: 'Retrieve top-K pgvector chunks',
						'Stream SSE chunks with AbortSignal'
					]
				},
				tools: [
					{
						name: isStruct
							? 'validate_structured_json'
							: isTool
								? 'inspect_stack_binding'
								: 'pgvector_similarity_search',
						status: 'success',
						args: { mode, promptLength: text.length },
						result: { ok: true, tokensStreamed: fullResponse.split(' ').length }
					}
				]
			}
		];

		const words = fullResponse.split(' ');
		let idx = 0;
		isStreaming = true;

		streamTimer = setInterval(() => {
			if (idx >= words.length) {
				stopStreaming(false);
				return;
			}
			const chunk = (idx === 0 ? '' : ' ') + words[idx];
			idx++;
			messages = messages.map((m) =>
				m.id === assistantId ? { ...m, content: m.content + chunk } : m
			);
		}, 60);
	}

	function handleUndo() {
		stopStreaming(false);
		if (history.length === 0) return;
		messages = history[history.length - 1];
		history = history.slice(0, -1);
	}

	function saveCheckpoint() {
		stopStreaming(false);
		checkpoints = [
			...checkpoints,
			{
				id: `cp-${Date.now()}`,
				label: `Checkpoint #${checkpoints.length} (${messages.length} msgs)`,
				messages: structuredClone(messages)
			}
		];
	}

	function restoreCheckpoint(cp: Checkpoint) {
		stopStreaming(false);
		history = [...history, structuredClone(messages)];
		messages = structuredClone(cp.messages);
	}
</script>

<LabCard title="AI Full-Stack Pipeline Simulator" badge="Streaming + Checkpoints">
	<div class="space-y-4 font-mono text-sm">
		<div class="grid grid-cols-3 gap-2">
			{#each [{ id: 'rag', label: 'Vector RAG' }, { id: 'tool_call', label: 'Tool Calling' }, { id: 'structured', label: 'Structured JSON' }] as const as item (item.id)}
				<button
					type="button"
					onclick={() => (mode = item.id)}
					class="rounded-xl border p-2.5 text-center text-xs font-bold transition {mode === item.id
						? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
						: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
				>
					{item.label}
				</button>
			{/each}
		</div>

		<!-- Interrupt, Undo & Checkpoint Controls -->
		<div
			class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950"
		>
			<div class="flex flex-wrap items-center gap-2">
				<button
					type="button"
					onclick={handleUndo}
					disabled={history.length === 0}
					class="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-bold text-slate-700 transition hover:border-primary-500 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
				>
					↶ Undo ({history.length})
				</button>
				<button
					type="button"
					onclick={saveCheckpoint}
					class="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-bold text-indigo-600 transition hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400"
				>
					+ Checkpoint
				</button>
				{#if isStreaming}
					<button
						type="button"
						onclick={() => stopStreaming(true)}
						class="rounded-lg bg-rose-600 px-2.5 py-1 font-bold text-white transition hover:bg-rose-500"
					>
						■ Interrupt
					</button>
				{/if}
			</div>

			<div class="flex flex-wrap items-center gap-1.5">
				{#each checkpoints as cp (cp.id)}
					<button
						type="button"
						onclick={() => restoreCheckpoint(cp)}
						class="rounded-md bg-slate-200/80 px-2 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:bg-indigo-100 hover:text-indigo-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950 dark:hover:text-indigo-300"
						title="Restore {cp.label}"
					>
						{cp.label}
					</button>
				{/each}
			</div>
		</div>

		<AiChat
			{messages}
			loading={isStreaming}
			assistantName="Web Engine AI"
			placeholder="Ask a question to simulate {mode} streaming..."
			onsend={handleSend}
			onstop={() => stopStreaming(true)}
			class="h-[420px] rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
		/>
	</div>
</LabCard>
