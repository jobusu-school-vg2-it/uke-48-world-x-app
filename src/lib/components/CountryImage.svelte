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

{#if CountrySvg}
    <div class="image-wrapper">
        <a href={isLink ? `country/${alpha3Code}` : undefined}>
            <CountrySvg class="country-image" />
        </a>
    </div>
{/if}

<style>
    .image-wrapper {
        background-color: var(--wrapper-color, var(--bg-2));
        border-radius: 8px;
    }

    :global(.country-image) {
        width: 100%;
        height: auto;
        color: var(--text, currentColor);
    }

    :global(.country-image path) {
        fill: currentColor;
    }
</style>
