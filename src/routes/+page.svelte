<script lang="ts">
    import CodexCountry from '#lib/components/CodexCountry.svelte';

    import type { PageProps } from './$types';
    let { data }: PageProps = $props();

    let searchText = $state('');
</script>

<header>
    <h2>Country Codex</h2>
</header>
<section class="codex-search">
    <input type="text" class="search-bar" bind:value={searchText} placeholder="Search..." />
</section>
<section class="codex-items">
    <ul class="country-list">
        {#each data.countries as country}
            <CodexCountry {...country} />
        {/each}
    </ul>
</section>

<style>
    header {
        padding-bottom: 0.75rem;
        border-bottom: 1px solid var(--border-1);
    }

    .search-bar {
        background-color: var(--bg-2);
        color: var(--text);

        border: 1px solid var(--border-1);
        border-radius: 4px;

        width: 50%;
        padding: 0.25rem 0.5rem;
        font-size: 1rem;

        &:focus {
            outline: none;
            border-color: var(--accent);
        }
    }

    .country-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 12px;
    }
</style>
