<script lang="ts">
	import LabCard from '#lib/components/LabCard.svelte';
	import { MetricCard, LineChart, type ChartDataPoint, type LineSeries } from 'yaxa-svelte';

	type ScenarioKey = 'healthy' | 'db_spike' | 'cold_start';
	type LogScope = 'system' | 'site' | 'user' | 'session';

	let scenario = $state<ScenarioKey>('healthy');
	let logScope = $state<LogScope>('system');

	const scenarios: Record<
		ScenarioKey,
		{
			label: string;
			lcp: string;
			inp: string;
			p95: string;
			errorRate: string;
			sparkLcp: number[];
			sparkInp: number[];
			chartData: ChartDataPoint[];
			logsByScope: Record<LogScope, string>;
		}
	> = {
		healthy: {
			label: 'Healthy Edge',
			lcp: '0.8s',
			inp: '24ms',
			p95: '42ms',
			errorRate: '0.02%',
			sparkLcp: [1.1, 0.95, 0.9, 0.8],
			sparkInp: [32, 28, 26, 24],
			chartData: [
				{ label: '00m', p50: 18, p95: 40 },
				{ label: '15m', p50: 19, p95: 42 },
				{ label: '30m', p50: 17, p95: 39 },
				{ label: '45m', p50: 18, p95: 42 }
			],
			logsByScope: {
				system:
					'{"scope":"system","level":"info","trace_id":"4bf92f3577b34da6","span":"http.get /api/labs","duration_ms":18.4,"status":200}',
				site: '{"scope":"site","site_id":"web-engine26","colo":"FRA","cache":"HIT","ttfb_ms":11.2,"status":200}',
				user: '{"scope":"user","user_hash":"sha256:9f2a...11c","action":"lab.bookmark","email":"[REDACTED]","status":200}',
				session:
					'{"scope":"session","session_id":"sess_84d1a","auth_method":"passkey","rotations":1,"ttl_sec":604800}'
			}
		},
		db_spike: {
			label: 'Query Bottleneck',
			lcp: '2.9s',
			inp: '110ms',
			p95: '680ms',
			errorRate: '1.4%',
			sparkLcp: [1.0, 1.8, 2.4, 2.9],
			sparkInp: [30, 58, 92, 110],
			chartData: [
				{ label: '00m', p50: 22, p95: 48 },
				{ label: '15m', p50: 85, p95: 320 },
				{ label: '30m', p50: 190, p95: 680 },
				{ label: '45m', p50: 165, p95: 610 }
			],
			logsByScope: {
				system:
					'{"scope":"system","level":"warn","trace_id":"9a81e22c10f941b2","span":"db.query.select_users","duration_ms":642.1,"missing_index":true}',
				site: '{"scope":"site","site_id":"web-engine26","colo":"IAD","cache":"BYPASS","p95_alert":true,"status":200}',
				user: '{"scope":"user","user_hash":"sha256:3c11...88a","action":"export.csv","throttled":false,"duration_ms":642}',
				session:
					'{"scope":"session","session_id":"sess_29e0b","concurrent_queries":4,"timeout_risk":"elevated"}'
			}
		},
		cold_start: {
			label: 'Lambda Cold Start',
			lcp: '1.9s',
			inp: '48ms',
			p95: '410ms',
			errorRate: '0.15%',
			sparkLcp: [2.4, 2.1, 1.8, 1.9],
			sparkInp: [62, 54, 46, 48],
			chartData: [
				{ label: '00m', p50: 35, p95: 410 },
				{ label: '15m', p50: 28, p95: 190 },
				{ label: '30m', p50: 24, p95: 340 },
				{ label: '45m', p50: 22, p95: 120 }
			],
			logsByScope: {
				system:
					'{"scope":"system","level":"info","trace_id":"7c11d49a80e24fa1","span":"runtime.init","cold_start_ms":382,"region":"fra1"}',
				site: '{"scope":"site","site_id":"web-engine26","region":"fra1","instance":"cold","status":200}',
				user: '{"scope":"user","user_hash":"sha256:71b4...20e","action":"auth.callback","ip":"[REDACTED]","latency_ms":410}',
				session:
					'{"scope":"session","session_id":"sess_01c9f","cookie_cache":"MISS","db_rehydrate_ms":145}'
			}
		}
	};

	const chartSeries: LineSeries[] = [
		{ key: 'p50', label: 'p50 (ms)', color: '#10b981', curve: 'smooth' },
		{ key: 'p95', label: 'p95 (ms)', color: '#6366f1', curve: 'smooth', area: true }
	];
</script>

<LabCard title="OpenTelemetry & Core Web Vitals Monitor" badge="OTel + Logging">
	<div class="space-y-4 font-mono text-sm">
		<div class="grid grid-cols-3 gap-2">
			{#each ['healthy', 'db_spike', 'cold_start'] as const as sk (sk)}
				<button
					type="button"
					onclick={() => (scenario = sk)}
					class="rounded-xl border p-2.5 text-center text-xs font-bold transition {scenario === sk
						? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
						: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
				>
					{scenarios[sk].label}
				</button>
			{/each}
		</div>

		<div class="grid grid-cols-2 gap-3">
			<MetricCard
				title="LCP"
				value={scenarios[scenario].lcp}
				sparkline={scenarios[scenario].sparkLcp}
				sparklineColor={scenario === 'healthy' ? 'success' : 'warning'}
				variant="outline"
				class="border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
			/>
			<MetricCard
				title="INP"
				value={scenarios[scenario].inp}
				sparkline={scenarios[scenario].sparkInp}
				sparklineColor={scenario === 'healthy' ? 'primary' : 'error'}
				variant="outline"
				class="border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
			/>
		</div>

		<div
			class="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
		>
			<div
				class="mb-2 flex items-center justify-between text-xs font-bold text-slate-500 uppercase"
			>
				<span>Latency Distribution (p50 vs p95)</span>
				<span>Errors: {scenarios[scenario].errorRate}</span>
			</div>
			<LineChart data={scenarios[scenario].chartData} series={chartSeries} height={170} />
		</div>

		<div class="space-y-2">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<span class="text-xs font-bold text-slate-500 uppercase">
					Structured Log Scope (PII Redacted):
				</span>
				<div class="flex gap-1">
					{#each ['system', 'site', 'user', 'session'] as const as sc (sc)}
						<button
							type="button"
							onclick={() => (logScope = sc)}
							class="rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase transition {logScope ===
							sc
								? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
								: 'border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
						>
							{sc}
						</button>
					{/each}
				</div>
			</div>
			<pre
				class="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-emerald-400">{scenarios[
					scenario
				].logsByScope[logScope]}</pre>
		</div>
	</div>
</LabCard>
