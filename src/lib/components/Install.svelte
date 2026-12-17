<script lang="ts">
	import { liteUrl18, liteUrl19, repoUrl, proRepoUrl } from '#lib/content.js';
</script>

<section id="install" class="scroll-mt-20 bg-white dark:bg-gray-900">
	<div class="mx-auto max-w-4xl px-4 py-16 sm:py-20">
		<h2 class="mb-10 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Install and docs</h2>
		<div class="grid gap-8 md:grid-cols-2">
			<div>
				<h3 class="mb-3 text-xl font-semibold text-gray-900 dark:text-white">1. DoorPass Lite</h3>
				<ol class="list-decimal space-y-2 ps-5 text-gray-600 dark:text-gray-400">
					<li>Get it from the Odoo Apps Store (<a class="text-primary-700 underline dark:text-primary-400" href={liteUrl19}>19.0</a> or <a class="text-primary-700 underline dark:text-primary-400" href={liteUrl18}>18.0</a>), or clone the matching branch from <a class="text-primary-700 underline dark:text-primary-400" href={repoUrl}>GitHub</a>, and put the <code>doorpass/</code> folder in your addons path.</li>
					<li>Update the apps list and install <strong>DoorPass Event Check-in</strong> (it depends on Events).</li>
					<li>Go to Events → DoorPass → Paired Devices, create a device and generate a pairing code.</li>
					<li>Open <code>/doorpass/scanner</code> on a phone, scan the code and start checking people in.</li>
				</ol>
			</div>
			<div>
				<h3 class="mb-3 text-xl font-semibold text-gray-900 dark:text-white">2. DoorPass Pro (optional)</h3>
				<ol class="list-decimal space-y-2 ps-5 text-gray-600 dark:text-gray-400">
					<li>Download the zip for your Odoo version after purchase, and add <code>doorpass_pro/</code> next to <code>doorpass/</code> in your addons path.</li>
					<li>Install <strong>DoorPass Pro</strong>. It depends on DoorPass Lite.</li>
					<li>In Settings → Events → DoorPass Pro, paste your licence key and activate it.</li>
					<li>For wallet passes, add your own Apple Pass Type ID certificate or Google Wallet service account in the same Settings area.</li>
				</ol>
				<p class="mt-3 text-sm text-gray-500 dark:text-gray-400">Pro module source and notes: <a class="underline" href={proRepoUrl}>doorpass-pro</a>.</p>
			</div>
		</div>
		<div class="mt-10 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">
			<p class="font-semibold">Where it runs</p>
			<p>Self-hosted Odoo 18.0 or 19.0 and Odoo.sh. <strong>Odoo Online (SaaS) does not allow custom Python modules</strong>, so DoorPass cannot be installed there. Serve Odoo over HTTPS so phone browsers allow camera scanning.</p>
		</div>
	</div>
</section>
