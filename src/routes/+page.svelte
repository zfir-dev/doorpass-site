<script lang="ts">
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Features from '#lib/components/Features.svelte';
	import HowItWorks from '#lib/components/HowItWorks.svelte';
	import Screens from '#lib/components/Screens.svelte';
	import Comparison from '#lib/components/Comparison.svelte';
	import Pricing from '#lib/components/Pricing.svelte';
	import Install from '#lib/components/Install.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
</script>

<svelte:head>
	<title>DoorPass: offline-first QR check-in for Odoo Events</title>
	<meta name="description" content="DoorPass turns any phone into an Odoo Events gate scanner. HMAC-signed QR tickets, offline queue and sync, for Odoo 18.0 and 19.0. Free Lite, paid Pro." />
	<link rel="canonical" href="https://doorpass.zfir.dev/" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="DoorPass: offline-first QR check-in for Odoo Events" />
	<meta property="og:description" content="Any phone is a gate scanner. Signed QR tickets, works offline, syncs to Odoo 18.0 and 19.0." />
	<meta property="og:url" content="https://doorpass.zfir.dev/" />
	<meta property="og:image" content="https://doorpass.zfir.dev/img/og.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
	<SiteHeader />
	<main>
		<Hero />
		<Features />
		<HowItWorks />
		<Screens />
		<Comparison />
		<Pricing />
		<Install />
		<Faq />
	</main>
	<SiteFooter />
</div>
