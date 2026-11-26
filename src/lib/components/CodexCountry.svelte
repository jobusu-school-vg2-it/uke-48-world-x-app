<script lang="ts">
    import CountryImage from './CountryImage.svelte';

    interface Props {
        name: string;
        alpha2Code: string;
        alpha3Code: string;
    }

    let { name, alpha2Code, alpha3Code }: Props = $props();
</script>

<li class="card">
    <CountryImage {alpha2Code} {alpha3Code} isLink={ true }/>
    <p class="code">{alpha2Code}</p>
    <p class="name">{name}</p>
</li>

<style>
    .card {
        display: flex;
        flex-direction: column;
    }

    .code {
        color: var(--text-muted);
        font-size: 0.8rem;
        margin-top: 2px;
    }

    .name {
        font-weight: 600;
        font-size: 1.25rem;
    }
</style>
