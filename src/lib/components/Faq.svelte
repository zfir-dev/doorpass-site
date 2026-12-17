<script lang="ts">
	import { Accordion, AccordionItem } from 'flowbite-svelte';
	import { supportEmail } from '#lib/content.js';

	const faqs = [
		{ q: 'Do my staff need to install an app?', a: 'No. The scanner is a web app (PWA) that runs in the phone browser. They can add it to the home screen if they like.' },
		{ q: 'What happens when the venue has no internet?', a: 'Tickets are downloaded to the phone and checked there, so scanning keeps working. Scans wait in a queue and sync to Odoo when the connection is back. If two phones scan the same ticket offline, the earliest scan wins.' },
		{ q: 'Can someone fake a ticket?', a: 'QR codes are signed with HMAC-SHA256 using a per-event secret. A made-up or edited code fails the check on the phone. Regenerating the secret invalidates every code already sent.' },
		{ q: 'Which Odoo versions are supported?', a: 'Odoo 18.0 and 19.0, Community and Enterprise, self-hosted or Odoo.sh. Odoo Online does not allow custom modules.' },
		{ q: 'How do Apple Wallet and Google Wallet passes work?', a: 'They are a Pro feature. You use your own Apple Pass Type ID certificate or your own Google Wallet service account, configured in Odoo Settings, so passes are issued under your name.' },
		{ q: 'What happens if my Pro licence expires?', a: 'Pro keeps working for a grace period after expiry, then falls back to Lite behaviour (single entry, one device). Your data stays in Odoo. If the licence server cannot be reached, Pro keeps working.' },
		{ q: 'Does one Pro licence cover both Odoo versions?', a: 'Yes. You get the 18.0 and the 19.0 zip with the same licence.' },
		{ q: 'Where do I get help?', a: 'Email {supportEmail}. Please include your Odoo version and what you saw.' }
	];
</script>

<section id="faq" class="scroll-mt-20 bg-gray-50 dark:bg-gray-800/50">
	<div class="mx-auto max-w-3xl px-4 py-16 sm:py-20">
		<h2 class="mb-10 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Questions</h2>
		<Accordion>
			{#each faqs as item (item.q)}
				<AccordionItem>
					{#snippet header()}{item.q}{/snippet}
					<p class="text-gray-600 dark:text-gray-400">{item.a}</p>
				</AccordionItem>
			{/each}
		</Accordion>
		<p class="mt-8 text-center text-gray-600 dark:text-gray-400">Support: <a class="font-medium text-primary-700 underline dark:text-primary-400" href="mailto:{supportEmail}">{supportEmail}</a></p>
	</div>
</section>
