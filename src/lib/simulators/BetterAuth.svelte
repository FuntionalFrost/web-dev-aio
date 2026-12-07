<script lang="ts">
	import LabCard from '#lib/components/LabCard.svelte';
	import { Stepper, Alert, type StepItem } from 'yaxa-svelte';

	// 1. Better Auth Session State
	type UserSession = {
		userId: string;
		email: string;
		role: 'owner' | 'admin' | 'member';
		activeOrg: string;
		authMethod: 'passkey' | 'oauth_github' | 'magic_link';
		expiresAt: string;
	};

	let currentSession = $state<UserSession | null>(null);
	let isAuthenticating = $state(false);

	function loginWith(method: UserSession['authMethod']) {
		isAuthenticating = true;
		setTimeout(() => {
			isAuthenticating = false;
			currentSession = {
				userId: 'usr_' + Math.random().toString(36).substring(2, 8),
				email: 'engineer@modern-web.org',
				role: method === 'passkey' ? 'owner' : 'member',
				activeOrg: 'Venture Architecture Labs',
				authMethod: method,
				expiresAt: new Date(Date.now() + 7 * 86400000).toLocaleDateString()
			};
		}, 400);
	}

	function logout() {
		currentSession = null;
	}

	// 2. WebAuthn Hardware Handshake State
	let passkeyStep = $state<'idle' | 'challenge' | 'credential' | 'verified'>('idle');
	let simulatedCredential = $state<{ id: string; rawId: string; type: string } | null>(null);

	function startPasskeyFlow() {
		passkeyStep = 'challenge';
		setTimeout(() => {
			passkeyStep = 'credential';
			simulatedCredential = {
				id: 'pk_credential_' + Math.random().toString(36).substring(2, 10),
				rawId: 'kP8v...w9Qx',
				type: 'public-key'
			};
			setTimeout(() => {
				passkeyStep = 'verified';
			}, 600);
		}, 500);
	}

	function resetPasskey() {
		passkeyStep = 'idle';
		simulatedCredential = null;
	}

	let currentStepIndex = $derived(
		passkeyStep === 'challenge'
			? 0
			: passkeyStep === 'credential'
				? 1
				: passkeyStep === 'verified'
					? 3
					: -1
	);

	const passkeySteps: StepItem[] = [
		{ id: 'challenge', title: 'Challenge', description: 'Server Nonce' },
		{ id: 'credential', title: 'Biometric Sign', description: 'Enclave' },
		{ id: 'verified', title: 'Verified', description: 'Attested' }
	];

	// 3. GitHub Apps vs OAuth vs Passkey vs JWT Strategy Matrix
	type AuthModelKey = 'github_app' | 'github_oauth' | 'passkey' | 'jwt' | 'password';
	let selectedAuthModel = $state<AuthModelKey>('github_app');

	const authModelSpecs: Record<
		AuthModelKey,
		{
			name: string;
			shortName: string;
			type: string;
			securityScore: string;
			liability: string;
			bestFor: string;
			pros: string[];
		}
	> = {
		github_app: {
			name: 'GitHub App (Modern Standard)',
			shortName: 'GitHub App',
			type: 'Fine-Grained Installation Token (JWT)',
			securityScore: '99% (Strict Least Privilege)',
			liability: 'Zero password storage; per-repository access tokens',
			bestFor: 'CI/CD bots, developer tooling, multi-tenant SaaS integrations',
			pros: [
				'Fine-grained repository permissions (e.g. read PRs only on org/repo)',
				'Short-lived 1-hour installation tokens minted via private RSA key',
				'Higher API rate limits (up to 15,000 req/hr)'
			]
		},
		github_oauth: {
			name: 'GitHub OAuth App (Legacy)',
			shortName: 'OAuth App',
			type: 'OAuth 2.0 PKCE User Token',
			securityScore: '85% (Coarse Scopes)',
			liability: 'Zero password storage; token persists until revoked',
			bestFor: 'Simple 1-click developer social login',
			pros: [
				'Instant user onboarding with GitHub avatar, username, and email',
				'Delegates 2FA and brute-force defence to GitHub',
				'Frictionless for developer audiences'
			]
		},
		passkey: {
			name: 'WebAuthn Hardware Passkeys',
			shortName: 'Passkeys',
			type: 'Asymmetric Public-Key Cryptography',
			securityScore: '100% (Phishing Immune)',
			liability: 'Zero secret liability (only public key stored in DB)',
			bestFor: 'Zero-friction biometric consumer and enterprise authentication',
			pros: [
				'Immune to phishing and credential stuffing attacks',
				'Biometric verification (TouchID, FaceID, Windows Hello)',
				'Native Web Standards browser API'
			]
		},
		jwt: {
			name: 'Stateless JWT (EdDSA / jose)',
			shortName: 'JWT (jose)',
			type: 'Signed JSON Web Token (Bearer / Header)',
			securityScore: '92% (Short-Lived + Asymmetric)',
			liability: 'Cannot be revoked before exp without a Redis denylist',
			bestFor: 'Microservice-to-microservice auth, short-lived API access tokens (5–15m)',
			pros: [
				'Zero database lookup required to verify signature & claims (sub, iss, exp)',
				'EdDSA / RS256 public-key verification across decoupled edge services',
				'Pair with stateful HttpOnly refresh cookies for browser sessions'
			]
		},
		password: {
			name: 'Email + Password (Argon2id)',
			shortName: 'Password',
			type: 'Cryptographic Salted Hash',
			securityScore: '60% (Vulnerable to Phishing/Reuse)',
			liability: 'High liability; database stores sensitive password hashes',
			bestFor: 'Universal legacy compatibility across all audiences',
			pros: [
				'Works for users without third-party accounts or biometrics',
				'Requires strict rate limiting and mandatory 2FA/TOTP',
				'Requires password reset and email verification workflows'
			]
		}
	};
</script>

<!-- Simulator 1: Better Auth Session Visualiser -->
<LabCard
	title="Better Auth Session Visualiser"
	badge={currentSession ? 'Authenticated' : 'Unauthenticated'}
>
	{#if !currentSession}
		<div class="space-y-4 font-mono text-sm">
			<span class="block text-sm font-bold text-slate-700 dark:text-slate-300">
				Select Authentication Strategy:
			</span>
			<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
				<button
					onclick={() => loginWith('passkey')}
					disabled={isAuthenticating}
					class="rounded-2xl border border-indigo-500/40 bg-indigo-50/50 p-4 text-left font-bold text-indigo-900 transition hover:bg-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-200 dark:hover:bg-indigo-900/40"
				>
					<span class="text-base">🔑 Passkey</span>
					<span class="mt-1 block text-sm font-normal text-slate-500">TouchID / Biometrics</span>
				</button>
				<button
					onclick={() => loginWith('oauth_github')}
					disabled={isAuthenticating}
					class="rounded-2xl border border-slate-300 bg-slate-50 p-4 text-left font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
				>
					<span class="text-base">🐙 OAuth 2.0</span>
					<span class="mt-1 block text-sm font-normal text-slate-500">PKCE Exchange</span>
				</button>
				<button
					onclick={() => loginWith('magic_link')}
					disabled={isAuthenticating}
					class="rounded-2xl border border-slate-300 bg-slate-50 p-4 text-left font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
				>
					<span class="text-base">✉️ Magic Link</span>
					<span class="mt-1 block text-sm font-normal text-slate-500">Single-Use Token</span>
				</button>
			</div>
		</div>
	{:else}
		<div class="space-y-4 font-mono text-sm">
			<div class="flex items-center justify-between">
				<span class="text-sm font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
					Decoded HttpOnly Session:
				</span>
				<button
					onclick={logout}
					class="rounded-xl bg-rose-600 px-4 py-1.5 text-sm font-bold text-white transition hover:bg-rose-500"
				>
					Sign Out
				</button>
			</div>

			<div class="grid grid-cols-2 gap-3">
				<div
					class="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
				>
					<span class="text-sm font-bold text-slate-400 uppercase">Identity</span>
					<p class="mt-1 text-base font-bold text-slate-900 dark:text-white">
						{currentSession.email}
					</p>
					<span class="text-sm text-slate-500">ID: {currentSession.userId}</span>
				</div>
				<div
					class="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
				>
					<span class="text-sm font-bold text-slate-400 uppercase">Organisation</span>
					<p class="mt-1 text-base font-bold text-indigo-600 dark:text-indigo-400">
						{currentSession.activeOrg}
					</p>
					<span class="text-sm font-bold text-emerald-600 uppercase"
						>Role: {currentSession.role}</span
					>
				</div>
			</div>
		</div>
	{/if}
</LabCard>

<!-- Simulator 2: Hardware WebAuthn Step Handshake -->
<LabCard title="WebAuthn Hardware Handshake" badge="Public-Key Cryptography">
	<div class="space-y-4 font-mono text-sm">
		<div class="flex items-center justify-between">
			<button
				onclick={startPasskeyFlow}
				disabled={passkeyStep !== 'idle'}
				class="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-bold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-500 disabled:opacity-40"
			>
				{passkeyStep === 'idle' ? 'Run Hardware Handshake' : 'Authenticating Secure Enclave...'}
			</button>
			{#if passkeyStep !== 'idle'}
				<button
					onclick={resetPasskey}
					class="text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
				>
					Reset
				</button>
			{/if}
		</div>

		<div
			class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/40"
		>
			<Stepper
				steps={passkeySteps}
				currentStep={currentStepIndex}
				orientation="vertical"
				clickable={false}
			/>
		</div>

		{#if passkeyStep === 'verified' && simulatedCredential}
			<Alert color="success" title="Credential Enrolled in Hardware Enclave">
				<div class="mt-1 space-y-1 font-mono text-sm">
					<div>
						ID: <span class="font-bold text-slate-900 dark:text-white"
							>{simulatedCredential.id}</span
						>
					</div>
					<div>
						Attestation: <span class="font-bold text-slate-900 dark:text-white"
							>Public Key Stored in Database</span
						>
					</div>
				</div>
			</Alert>
		{/if}
	</div>
</LabCard>

<!-- Simulator 3: GitHub Apps vs OAuth Apps vs Auth Models -->
<LabCard title="Authentication Architecture & GitHub Integration" badge="Identity Strategy">
	<div class="space-y-4 font-mono text-sm">
		<div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
			{#each ['github_app', 'github_oauth', 'passkey', 'jwt', 'password'] as const as ak (ak)}
				<button
					onclick={() => (selectedAuthModel = ak)}
					class="min-w-0 truncate rounded-xl border px-3 py-2.5 text-center text-sm font-bold transition {selectedAuthModel ===
					ak
						? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
						: 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'}"
				>
					{authModelSpecs[ak].shortName}
				</button>
			{/each}
		</div>

		<div
			class="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
		>
			<div class="flex items-center justify-between">
				<div>
					<h4 class="text-base font-bold text-slate-900 dark:text-white">
						{authModelSpecs[selectedAuthModel].name}
					</h4>
					<span class="text-sm text-indigo-600 dark:text-indigo-400">
						{authModelSpecs[selectedAuthModel].type}
					</span>
				</div>
				<div class="text-right">
					<span class="text-sm font-bold text-emerald-600 dark:text-emerald-400">
						{authModelSpecs[selectedAuthModel].securityScore}
					</span>
				</div>
			</div>

			<div class="space-y-1.5 border-t border-slate-200 pt-2 text-sm dark:border-slate-800">
				<div>
					<span class="font-bold text-slate-500">Credential Liability:</span>
					<p class="text-slate-800 dark:text-slate-200">
						{authModelSpecs[selectedAuthModel].liability}
					</p>
				</div>
				<div>
					<span class="font-bold text-slate-500">Best For:</span>
					<p class="text-slate-800 dark:text-slate-200">
						{authModelSpecs[selectedAuthModel].bestFor}
					</p>
				</div>
				<div>
					<span class="font-bold text-slate-500">Key Properties:</span>
					<ul class="mt-1 space-y-1 text-slate-700 dark:text-slate-300">
						{#each authModelSpecs[selectedAuthModel].pros as pro (pro)}
							<li>• {pro}</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</div>
</LabCard>
