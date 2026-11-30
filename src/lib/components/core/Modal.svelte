<script lang="ts">
    interface Props {
        showModal: boolean;
        children: import('svelte').Snippet;
        modalClass: string;
    }

    let { showModal = $bindable(false), children, modalClass }: Props = $props();
    let dialog: HTMLDialogElement | undefined = $state();

    $effect(() => {
        if (!dialog) return;

        if (showModal && !dialog.open) dialog.showModal();
        else if (!showModal && dialog.open) dialog.close();
    });

    function onclose() {
        showModal = false;
    }

    function onclick(event: MouseEvent) {
        if (dialog && event.target === dialog) {
            dialog.close();
        }
    }
</script>

<dialog bind:this={dialog} {onclose} {onclick} class={modalClass}>
    {@render children?.()}
</dialog>

