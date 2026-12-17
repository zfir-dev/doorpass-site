<script lang="ts">
	import { Badge, Button } from 'flowbite-svelte';
	import { ArrowRightOutline } from 'flowbite-svelte-icons';
	import { liteUrl18, liteUrl19, proHref } from '#lib/content.js';
	import scanner from '#lib/assets/screenshot-scanner.webp';
</script>

<section class="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white">
	<div class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:py-20 lg:grid-cols-2">
		<div>
			<Badge large color="green" class="mb-6">Odoo 18.0 &amp; 19.0 · Events</Badge>
			<h1 class="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">Offline-first QR check-in for Odoo Events.</h1>
			<p class="mb-6 text-lg text-slate-300">
				Any phone becomes a gate scanner, in the browser, with no app-store install. Tickets are HMAC-signed and checked on the phone, so the gate keeps working when the Wi-Fi doesn't. Scans queue up and sync back to Odoo on their own.
			</p>
			<ul class="mb-8 grid gap-2 text-slate-200 sm:grid-cols-2">
				<li class="flex gap-2"><span class="text-green-400" aria-hidden="true">✓</span>Works on any phone browser</li>
				<li class="flex gap-2"><span class="text-green-400" aria-hidden="true">✓</span>HMAC-signed, forgery-proof QR tickets</li>
				<li class="flex gap-2"><span class="text-green-400" aria-hidden="true">✓</span>Offline queue and automatic sync</li>
				<li class="flex gap-2"><span class="text-green-400" aria-hidden="true">✓</span>Pro: Apple Wallet &amp; Google Wallet passes</li>
			</ul>
			<div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
				<Button href={liteUrl19} size="lg" color="green">Get DoorPass Lite for Odoo 19.0</Button>
				<Button href={liteUrl18} size="lg" color="green" outline class="border-green-400 text-green-300 hover:text-white">Odoo 18.0</Button>
			</div>
			<p class="mt-3 text-sm text-slate-400">Free on the Odoo Apps Store.</p>
			<div class="mt-6">
				<Button href={proHref} size="lg">Get DoorPass Pro<ArrowRightOutline class="ms-2 h-5 w-5" /></Button>
			</div>
		</div>
		<div class="flex justify-center">
			<img src={scanner} alt="The DoorPass scanner in a phone browser showing a green VALID result for an attendee" width="560" height="1214" class="max-h-[34rem] w-auto rounded-3xl border-4 border-slate-700 shadow-2xl" fetchpriority="high" />
		</div>
	</div>
</section>
