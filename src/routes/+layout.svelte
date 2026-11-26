<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>WorldX - Country Codex</title>
</svelte:head>

<main>
	{@render children()}
</main>

<style>
    main {
		margin: auto;
        margin-top: 1rem;
		width: 900px;

        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

</style>
