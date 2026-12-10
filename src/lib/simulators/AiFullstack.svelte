<script lang="ts">
	import LabCard from '#lib/components/LabCard.svelte';
	import { AiChat, type AiMessage } from 'yaxa-svelte';

	type PipelineMode = 'rag' | 'tool_call' | 'structured';
	let mode = $state<PipelineMode>('rag');

	let messages = $state<AiMessage[]>([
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
	]);

	function handleSend(text: string) {
		const isTool = mode === 'tool_call';
		const isStruct = mode === 'structured';
		messages = [
			...messages,
			{ id: `u-${Date.now()}`, role: 'user', content: text },
			{
				id: `a-${Date.now()}`,
				role: 'assistant',
				content: isStruct
					? '```json\n{\n  "recommendation": "Cloudflare D1",\n  "reason": "Zero-socket Worker binding",\n  "confidence": 0.96\n}\n```'
					: isTool
						? 'Executed `inspect_stack_binding` and verified zero-egress R2 + D1 Worker bindings for your query.'
						: 'Retrieved 3 semantic chunks from `pgvector` and streamed the grounded comparison over HTTP/2 SSE.',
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
						'Stream SSE chunks to client'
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
						result: { ok: true, tokensStreamed: 48 }
					}
				]
			}
		];
	}
</script>

<LabCard title="AI Full-Stack Pipeline Simulator" badge="Streaming + RAG">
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

		<AiChat
			{messages}
			assistantName="Web Engine AI"
			placeholder="Ask a question to simulate {mode} streaming..."
			onsend={handleSend}
			class="h-[420px] rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
		/>
	</div>
</LabCard>
