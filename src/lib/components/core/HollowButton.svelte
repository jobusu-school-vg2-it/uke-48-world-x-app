<script lang="ts">
    interface Props {
        onclick?: () => void;
        children: import("svelte").Snippet;
        tooltip?: string;
    }

    let { onclick, children, tooltip }: Props = $props();
</script>

<button class="hollow-button" {onclick} title={tooltip}>{@render children()}</button>

<style>
    .hollow-button {
        color: var(--text);
        background-color: var(--bg, var(--bg-1));

        font-size: var(--font-size, 0.9rem);

        border: 1px solid var(--border-1);
        border-radius: 4px;

        padding: var(--vertical-padding, 0.5rem) var(--horizontal-padding, 0.75rem);

        display: flex;
        align-items: center;
        justify-content: center;

        cursor: pointer;

        &:hover {
            background-color: var(--bg-hover, var(--bg-3));
        }
    }
</style>