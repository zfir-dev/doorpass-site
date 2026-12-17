<script lang="ts">
	import { Badge, Card } from 'flowbite-svelte';
	import { ArrowsRepeatOutline, CameraPhotoOutline, ChartOutline, CloudArrowUpOutline, DownloadOutline, ShieldCheckOutline } from 'flowbite-svelte-icons';

	const features = [
		{ icon: ShieldCheckOutline, title: 'Signed QR tickets', text: 'Every registration gets a QR code signed with HMAC-SHA256 and a per-event secret. A forged or edited code fails on the phone, offline.', pro: false },
		{ icon: CameraPhotoOutline, title: 'Scanner in the browser', text: 'Open /doorpass/scanner on a staff phone and pair it once. Camera scanning, manual code or name search, and big green, yellow and red results.', pro: false },
		{ icon: CloudArrowUpOutline, title: 'Offline queue and sync', text: 'Tickets are cached on the phone. Scans wait in a queue and sync back to Odoo when the connection returns. The earliest scan wins.', pro: false },
		{ icon: ArrowsRepeatOutline, title: 'Check-in policies', text: 'Single entry in Lite. Pro adds re-entry, multiple entries with a limit, once per day and time windows, with per ticket type overrides.', pro: true },
		{ icon: DownloadOutline, title: 'Apple Wallet and Google Wallet', text: 'Export tickets as Apple Wallet (.pkpass) and Google Wallet passes. Site admins use their own Apple Pass Type ID certificate or Google Wallet service account, set in Odoo Settings.', pro: true },
		{ icon: ChartOutline, title: 'Gate analytics and export', text: 'Unlimited scanner devices scoped per gate, analytics by gate, device and hour, and a CSV export of the audit log.', pro: true }
	];
</script>

<section id="features" class="scroll-mt-20 bg-gray-50 dark:bg-gray-800/50">
	<div class="mx-auto max-w-6xl px-4 py-16 sm:py-20">
		<div class="mx-auto mb-12 max-w-2xl text-center">
			<h2 class="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Everything the gate needs</h2>
			<p class="text-lg text-gray-600 dark:text-gray-400">Free for one scanner, with a Pro add-on when you run several gates.</p>
		</div>
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each features as feature (feature.title)}
				<Card class="max-w-none p-6">
					<div class="mb-3 flex items-center justify-between">
						<feature.icon class="h-8 w-8 text-primary-600 dark:text-primary-400" />
						{#if feature.pro}<Badge color="primary">Pro</Badge>{/if}
					</div>
					<h3 class="mb-2 text-xl font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
					<p class="text-gray-600 dark:text-gray-400">{feature.text}</p>
				</Card>
			{/each}
		</div>
	</div>
</section>
