<script lang="ts">
    interface Props {
        name: string;
        district: string;
        population: string;
    }

    let { name, district, population }: Props = $props();
</script>

<tr class="row">
    <td class="cell">{name}</td>
    <td class="cell">{district}</td>
    <td class="cell">{population}</td>
</tr>

<style>
    .row {
        &:hover {
            background-color: var(--bg-3);
        }
    }

    .cell {
        padding: 0.5rem 0.75rem;
    }
</style>
