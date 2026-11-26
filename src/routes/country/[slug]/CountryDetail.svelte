<script lang="ts">
    interface Props {
        label: string | number;
        value: string | number;
        suffix?: string;
    }

    let { label, value, suffix }: Props = $props();
</script>

<li class="wrapper">
    <p class="label">{label}</p>
    <div class="value-wrapper">
        <p class="value">{value}</p>
        {#if suffix}
            <p class="suffix">{suffix}</p>
        {/if}
    </div>
</li>

<style>
    .wrapper {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .label {
        color: var(--text-muted);
        font-size: 0.9rem;
        font-weight: 500;
    }

    .value-wrapper {
        display: flex;
        align-items: baseline;
        gap: 0.25rem;
    }

    .value {
        font-size: 1.25rem;
    }
</style>
