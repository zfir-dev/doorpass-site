<script lang="ts">
	import devices from '#lib/assets/screenshot-devices.webp';
	import policies from '#lib/assets/screenshot-pro-policies.webp';
	import license from '#lib/assets/screenshot-pro-license.webp';

	const shots = [
		{ src: devices, w: 1200, h: 800, title: 'Paired devices', text: 'Create a device, generate a pairing code, open the scanner on a phone.' },
		{ src: policies, w: 1200, h: 800, title: 'Pro check-in policies', text: 'Re-entry, multiple entries, once per day and time windows, per ticket type.' },
		{ src: license, w: 1200, h: 800, title: 'Pro licence', text: 'Activate your Lemon Squeezy licence key in Odoo Settings.' }
	];
</script>

<section id="screenshots" class="scroll-mt-20 bg-gray-50 dark:bg-gray-800/50">
	<div class="mx-auto max-w-6xl px-4 py-16 sm:py-20">
		<h2 class="mb-10 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Inside Odoo</h2>
		<div class="grid gap-8 md:grid-cols-3">
			{#each shots as shot (shot.title)}
				<figure class="flex min-w-0 flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
					<a href={shot.src} class="block overflow-hidden border-b border-gray-200 dark:border-gray-700" aria-label="Open full screenshot: {shot.title}">
						<img src={shot.src} alt="DoorPass in Odoo: {shot.title}" width={shot.w} height={shot.h} loading="lazy" class="h-auto w-full" />
					</a>
					<figcaption class="p-5">
						<h3 class="mb-1 font-semibold text-gray-900 dark:text-white">{shot.title}</h3>
						<p class="text-gray-600 dark:text-gray-400">{shot.text}</p>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>
