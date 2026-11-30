<script lang="ts">
    import type { Component } from 'svelte';

    interface Props {
        alpha2Code: string;
        alpha3Code: string;
        isLink?: boolean;
    }

    let { alpha2Code, alpha3Code, isLink = false }: Props = $props();

    const countryImages = import.meta.glob<Component>('../assets/country-images/*.svg', {
        eager: true,
        import: 'default',
        query: '?component'
    });

    let CountrySvg = $derived(countryImages[`../assets/country-images/${alpha2Code}.svg`]);
</script>

<div class="image-wrapper">
    {#if CountrySvg}
        <a href={isLink ? `country/${alpha3Code}` : undefined}>
            <CountrySvg class="country-image" />
        </a>
    {:else}
        <a href={isLink ? `country/${alpha3Code}` : undefined} class="missing-text">
            Image missing
        </a>
    {/if}
</div>

<style>
    .image-wrapper {
        background-color: var(--wrapper-color, var(--bg-2));
        border-radius: 8px;
        height: 100%;
    }

    :global(.country-image) {
        width: 100%;
        height: auto;
        color: var(--text, currentColor);
    }

    :global(.country-image path) {
        fill: currentColor;
    }

    .missing-text {
        font-family: monospace;

        display: flex;
        justify-content: center;
        align-items: center;

        width: 100%;
        height: 100%;

        color: var(--text-muted, currentColor);
        text-decoration: none;
    }
</style>
