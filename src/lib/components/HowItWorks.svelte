<script lang="ts">
	import f1 from '#lib/assets/flow-1-enable-register.webp';
	import f2 from '#lib/assets/flow-2-signed-eticket.webp';
	import f3 from '#lib/assets/flow-3-offline-scan.webp';
	import f4 from '#lib/assets/flow-4-duplicate-invalid.webp';
	import f5 from '#lib/assets/flow-5-audit-attendance.webp';

	// Real captures from Odoo 19.0 with made-up demo data.
	const steps = [
		{ src: f1, title: 'Turn it on and register attendees', text: 'Tick DoorPass Check-In on an event, pick the policy and register people. Each registration gets its own token.' },
		{ src: f2, title: 'Send a signed e-ticket', text: 'Attendees get a pass page with a scannable QR code, signed so it cannot be forged.' },
		{ src: f3, title: 'Pair phones and scan, even offline', text: 'Pair a device once. Every scan is verified on the phone with no internet and synced in the background.' },
		{ src: f4, title: 'Duplicates and fakes are caught', text: 'A second scan of the same ticket shows yellow, a forged or unknown code shows red.' },
		{ src: f5, title: 'Audit log and attendance', text: 'Every scan lands in the Check-In Log, with live counters on the event.' }
	];
</script>

<section id="how-it-works" class="scroll-mt-20 bg-white dark:bg-gray-900">
	<div class="mx-auto max-w-5xl px-4 py-16 sm:py-20">
		<h2 class="mb-12 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">How it works</h2>
		<ol class="space-y-14">
			{#each steps as step, i (step.title)}
				<li>
					<div class="mb-4 flex items-start gap-3">
						<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600 font-semibold text-white">{i + 1}</span>
						<div>
							<h3 class="text-xl font-semibold text-gray-900 dark:text-white">{step.title}</h3>
							<p class="text-gray-600 dark:text-gray-400">{step.text}</p>
						</div>
					</div>
					<a href={step.src} class="block overflow-hidden rounded-lg border border-gray-200 shadow-sm dark:border-gray-700">
						<img src={step.src} alt={step.title} width="1600" height="960" loading="lazy" class="h-auto w-full bg-slate-50" />
					</a>
				</li>
			{/each}
		</ol>
	</div>
</section>
