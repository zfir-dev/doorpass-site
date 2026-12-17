<script lang="ts">
	import { Badge, Button, Card } from 'flowbite-svelte';
	import { liteUrl18, liteUrl19, plans, proCheckoutUrl, proIncludes, supportEmail } from '#lib/content.js';
</script>

<section id="pricing" class="scroll-mt-20 bg-gray-50 dark:bg-gray-800/50">
	<div class="mx-auto max-w-5xl px-4 py-16 sm:py-20">
		<h2 class="mb-3 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Pricing</h2>
		<p class="mb-10 text-center text-lg text-gray-600 dark:text-gray-400">One DoorPass Pro licence covers both the Odoo 18.0 and the Odoo 19.0 zips.</p>
		<div class="grid gap-6 md:grid-cols-3">
			<Card class="max-w-none p-6">
				<h3 class="mb-1 text-xl font-semibold text-gray-900 dark:text-white">Lite</h3>
				<p class="mb-1 text-4xl font-extrabold text-gray-900 dark:text-white">Free</p>
				<p class="mb-4 text-sm text-gray-500 dark:text-gray-400">LGPL-3, on the Odoo Apps Store</p>
				<ul class="mb-6 flex-1 space-y-2 text-gray-600 dark:text-gray-400">
					<li>1 active scanner device</li>
					<li>Signed QR tickets, offline scanner</li>
					<li>Duplicate and forged detection</li>
					<li>Check-in log</li>
				</ul>
				<div class="flex flex-col gap-2">
					<Button href={liteUrl19} color="alternative">Odoo 19.0</Button>
					<Button href={liteUrl18} color="alternative">Odoo 18.0</Button>
				</div>
			</Card>
			{#each plans as plan (plan.id)}
				<Card class="max-w-none p-6 {'highlight' in plan ? 'border-2 border-primary-600' : ''}">
					<div class="mb-1 flex items-center justify-between">
						<h3 class="text-xl font-semibold text-gray-900 dark:text-white">Pro {plan.name}</h3>
						{#if 'highlight' in plan}<Badge color="primary">Best value</Badge>{/if}
					</div>
					<p class="mb-1 text-4xl font-extrabold text-gray-900 dark:text-white">{plan.price}<span class="text-base font-normal text-gray-500 dark:text-gray-400"> {plan.period}</span></p>
					<p class="mb-4 text-sm text-gray-500 dark:text-gray-400">{plan.note}</p>
					<ul class="mb-6 flex-1 list-inside list-disc space-y-2 text-gray-600 dark:text-gray-400">
						{#each proIncludes as item (item)}<li>{item}</li>{/each}
					</ul>
					{#if proCheckoutUrl}
						<Button href={proCheckoutUrl}>Buy Pro {plan.name}</Button>
					{:else}
						<Button href="mailto:{supportEmail}?subject=DoorPass%20Pro%20launch" color="alternative">Coming soon: email me</Button>
					{/if}
				</Card>
			{/each}
		</div>
		<p class="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">Payments and licence keys are handled by Lemon Squeezy.</p>
	</div>
</section>
