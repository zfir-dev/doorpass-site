<script lang="ts">
	import { Footer, FooterLink, FooterLinkGroup } from 'flowbite-svelte';
	import { liteUrl18, liteUrl19, proRepoUrl, repoUrl, supportEmail } from '#lib/content.js';
	import logo from '#lib/assets/favicon.svg';
</script>

<Footer class="rounded-none border-t border-gray-200 bg-white shadow-none dark:border-gray-800 dark:bg-gray-900">
	<div class="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 lg:flex-row">
		<div class="flex items-center gap-2">
			<img src={logo} alt="" class="h-6 w-6" width="24" height="24" />
			<span class="text-sm text-gray-500 dark:text-gray-400">© 2026 Zafir Sk Heerah · DoorPass Lite is LGPL-3, DoorPass Pro is OPL-1</span>
		</div>
		<FooterLinkGroup class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
			<FooterLink href={liteUrl19}>Apps Store 19.0</FooterLink>
			<FooterLink href={liteUrl18}>Apps Store 18.0</FooterLink>
			<FooterLink href={repoUrl}>GitHub</FooterLink>
			<FooterLink href={proRepoUrl}>Pro on GitHub</FooterLink>
			<FooterLink href="mailto:{supportEmail}">{supportEmail}</FooterLink>
		</FooterLinkGroup>
	</div>
</Footer>
