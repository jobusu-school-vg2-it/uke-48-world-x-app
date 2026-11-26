<script lang="ts">
    import favicon from '#lib/assets/favicon.svg';
    import type { LayoutProps } from './$types';

	import '#lib/global.css';

	import Fa from 'svelte-fa';
	import { faListUl } from '@fortawesome/free-solid-svg-icons';

    let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    <title>WorldX - Country Codex</title>
</svelte:head>

<nav>
    <div class="inner-nav">
		<a href="/"><Fa icon={faListUl} color=var(--text) title="Codex"/></a>
    </div>
</nav>
<main>
    {@render children()}
</main>

<style>
    nav {
        width: 100dvw;
        background-color: var(--bg-2);

        .inner-nav {
            width: 900px;

			padding: 1rem 0;
            margin: auto;
        }
    }

    main {
        margin: auto;
        margin-top: 1rem;
        width: 900px;

        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
</style>
