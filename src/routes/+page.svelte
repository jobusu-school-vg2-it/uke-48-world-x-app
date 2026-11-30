<script lang="ts">
    import CodexCountry from '#lib/components/CodexCountry.svelte';
    import type { Country } from '#lib/types.ts';

    import type { PageProps } from './$types';
    let { data }: PageProps = $props();

    let searchText = $state('');
    let searchDebounceTimer: NodeJS.Timeout;

    async function countriesSearchRequest() {
        clearTimeout(searchDebounceTimer);

        const params = new URLSearchParams({ search: searchText.trim() });
        const response = await fetch(`/api/country/search?${params}`);

        if (response.ok) {
            searchResults = (await response.json()) as Country[];
        }
    }

    function searchHandleInput() {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
            countriesSearchRequest();
        }, 150);
    }

    let searchResults = $state<Country[] | null>(null);
    let countries = $derived(searchResults ?? data.countries);
</script>

<header>
    <h2>Country Codex</h2>
</header>
<section class="codex-search">
    <input
        type="text"
        class="search-bar"
        bind:value={searchText}
        oninput={searchHandleInput}
        placeholder="Search..."
    />
</section>
<section class="codex-items">
    {#if countries.length !== 0}
        <ul class="country-list">
            {#each countries as country}
                <CodexCountry {...country} />
            {/each}
        </ul>
    {:else}
        <span>No countries found</span>
    {/if}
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
        /* grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); */
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
    }
</style>
