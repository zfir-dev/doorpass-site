<script lang="ts">
	import { comparison } from '#lib/content.js';
</script>

<section id="compare" class="scroll-mt-20 bg-white dark:bg-gray-900">
	<div class="mx-auto max-w-4xl px-4 py-16 sm:py-20">
		<h2 class="mb-3 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">DoorPass Lite vs Pro</h2>
		<p class="mb-10 text-center text-lg text-gray-600 dark:text-gray-400">Pro is an add-on module. Without an active licence it behaves like Lite.</p>
		<div class="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
			<table class="w-full text-left text-sm text-gray-700 sm:text-base dark:text-gray-300">
				<caption class="sr-only">Feature comparison between DoorPass Lite and DoorPass Pro</caption>
				<thead class="bg-gray-50 text-gray-900 dark:bg-gray-800 dark:text-white">
					<tr>
						<th scope="col" class="px-4 py-3">Feature</th>
						<th scope="col" class="px-4 py-3 text-center">Lite</th>
						<th scope="col" class="px-4 py-3 text-center">Pro</th>
					</tr>
				</thead>
				<tbody>
					{#each comparison as row (row.feature)}
						<tr class="border-t border-gray-200 dark:border-gray-700">
							<th scope="row" class="px-4 py-3 font-normal">{row.feature}</th>
							{#each [row.lite, row.pro] as cell, i (i)}
								<td class="px-4 py-3 text-center">
									{#if cell === true}
										<span class="font-bold text-green-600 dark:text-green-400" aria-hidden="true">✓</span><span class="sr-only">Included</span>
									{:else if cell === false}
										<span class="text-gray-400" aria-hidden="true">–</span><span class="sr-only">Not included</span>
									{:else}
										{cell}
									{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="mt-4 text-sm text-gray-500 dark:text-gray-400">Wallet passes: site admins configure their own Apple Pass Type ID certificate or Google Wallet service account in Odoo Settings. DoorPass does not ship or share any signing credentials.</p>
	</div>
</section>
