<script lang="ts">
    import { refreshAll } from '$app/navigation';
    import HollowButton from './core/HollowButton.svelte';
    import Modal from './core/Modal.svelte';

    import { formatNumber, parseFormattedNumber } from '#lib/formatter.ts';
    import type { City } from '#lib/types.ts';

    interface Props {
        countryName: string;
        countryAlpha3Code: string;
        showModal: boolean;
    }

    let { countryName, countryAlpha3Code, showModal = $bindable(false) }: Props = $props();

    let nameInput = $state('');
    let districtInput = $state('');
    let populationInput = $state('');

    function onPopulationInput() {
        populationInput = formatNumber(parseFormattedNumber(populationInput));
    }

    let status = $state('idle');

    function parseAndValidateInputs(): City | false {
        const name = nameInput.trim();
        if (name === '') return false;

        const district = districtInput.trim();
        if (district === '') return false;

        const population = parseFormattedNumber(populationInput);
        if (population <= 0) return false;

        const city: City = {
            id: 0,
            name,
            alpha3Code: countryAlpha3Code,
            district,
            population
        };

        return city;
    }

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        status = 'submitting';

        const cityPayload = parseAndValidateInputs();

        if (cityPayload === false) {
            status = 'error';
            return;
        }

        try {
            const response = await fetch('/api/city', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cityPayload)
            });

            if (!response.ok) {
                status = 'error';
                return;
            }
        } catch (cause) {
            console.error('Failed to add city', cause);
            status = 'error';
            return;
        }

        status = 'success';
        showModal = false;
        await refreshAll();
    }
</script>

<Modal bind:showModal modalClass="modal-wrapper">
    <h3>Add city</h3>

    <form class="form" onsubmit={handleSubmit}>
        <div class="input-wrapper">
            <p class="label">Name*</p>
            <input bind:value={nameInput} type="text" class="text-input" name="Name" required />
        </div>
        <div class="input-wrapper">
            <p class="label">District*</p>
            <input
                bind:value={districtInput}
                type="text"
                class="text-input"
                name="District"
                required
            />
        </div>
        <div class="input-wrapper">
            <p class="label">Population*</p>
            <input
                bind:value={populationInput}
                oninput={onPopulationInput}
                type="text"
                class="text-input"
                name="Population"
                required
            />
        </div>
        {#if status === 'error'}
            <p class="error-text" role="alert">Could not add city. Check the fields and try again.</p>
        {/if}
        <HollowButton>{status === 'submitting' ? 'Submitting...' : 'Submit'}</HollowButton>
    </form>
</Modal>

<style>
    :global(.modal-wrapper[open]) {
        display: flex;
    }

    :global(.modal-wrapper) {
        background-color: var(--bg-2);

        border: 1px solid var(--border-1);
        border-radius: 8px;

        flex-direction: column;
        gap: 1.5rem;

        padding: 1.25rem 1.5rem;
        margin: auto;

        h3 {
            color: var(--text);
        }

        .form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .input-wrapper {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;

            .label {
                color: var(--text-muted);
                font-size: 0.9rem;
                font-weight: 500;
            }

            .text-input {
                background-color: var(--bg-2);
                color: var(--text);

                border: 1px solid var(--border-1);
                border-radius: 4px;

                padding: 0.25rem 0.5rem;
                font-size: 1rem;

                &:focus {
                    outline: none;
                    border-color: var(--accent);
                }
            }
        }

        .error-text {
            color: var(--danger);
        }
    }

    :global(.modal-wrapper)::backdrop {
        background: var(--modal-backdrop);
    }
</style>
