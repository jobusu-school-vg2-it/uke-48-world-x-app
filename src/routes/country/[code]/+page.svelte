<script lang="ts">
    import type { PageProps } from './$types';
    let { data }: PageProps = $props();

    import Fa from 'svelte-fa';
    import { faPlus } from '@fortawesome/free-solid-svg-icons';

    import HollowButton from '#lib/components/core/HollowButton.svelte';
    import CountryDetail from '#lib/components/CountryDetail.svelte';
    import CountryImage from '#lib/components/CountryImage.svelte';
    import CountryCity from '#lib/components/CountryCity.svelte';
    import AddCityModal from '#lib/components/AddCityModal.svelte';

    import { formatNumber } from '#lib/formatter.ts';

    let showAddCityModal = $state(false);
</script>

<section class="country">
    <div class="left">
        <div class="header">
            <p class="country-code">{data.country.alpha2Code}</p>
            <h2 class="country-name">{data.country.name}</h2>
        </div>

        <div class="details">
            {#if data.countryInfo.continent}
                <CountryDetail label="Continent" value={data.countryInfo.continent} />
            {/if}

            {#if data.countryInfo.region}
                <CountryDetail label="Region" value={data.countryInfo.region} />
            {/if}

            {#if data.countryInfo.surfaceAreaInSquareKM}
                <CountryDetail
                    label="Surface area"
                    value={formatNumber(data.countryInfo.surfaceAreaInSquareKM)}
                    suffix="km²"
                />
            {/if}

            {#if data.countryInfo.population}
                <CountryDetail
                    label="Population"
                    value={formatNumber(data.countryInfo.population)}
                />
            {/if}

            {#if data.countryInfo.lifeExpectancy}
                <CountryDetail
                    label="Life expectancy"
                    value={data.countryInfo.lifeExpectancy.toFixed(0)}
                />
            {/if}
        </div>
    </div>
    <div class="right">
        <CountryImage
            alpha2Code={data.country.alpha2Code}
            alpha3Code={data.country.alpha3Code}
            --wrapper-color="var(--bg-1)"
        />
    </div>
</section>
<section class="cities">
    <div class="header">
        <h2>Cities in {data.country.name}</h2>
        <HollowButton
            onclick={() => (showAddCityModal = true)}
            tooltip="Add city to list"
            --size="1.75rem"
        >
            <Fa icon={faPlus} />
        </HollowButton>
    </div>
    <table class="cities-table">
        <thead>
            <tr>
                <th>Name</th>
                <th>District</th>
                <th>Population</th>
            </tr>
        </thead>
        <tbody>
            {#each data.cities as city}
                <CountryCity {...city} population={formatNumber(city.population)} />
            {/each}
        </tbody>
    </table>
</section>
<AddCityModal
    countryName={data.country.name}
    countryAlpha3Code={data.country.alpha3Code}
    bind:showModal={showAddCityModal}
/>

<style>
    .country {
        display: grid;
        grid-template-columns: 4fr 3fr;
        gap: 0.5rem;
    }

    .country .left {
        flex: 1;

        .header {
            padding-bottom: 0.75rem;
            margin-bottom: 0.75rem;
            border-bottom: 1px solid var(--border-1);
        }

        .details {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
    }

    .cities {
        .header {
            margin-bottom: 0.75rem;

            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .cities-table {
            width: 100%;
            margin-bottom: 3rem;

            border-collapse: separate;
            border-spacing: 0;
            border: 1px solid var(--border-1);
            border-radius: 4px;

            thead tr {
                background-color: var(--bg-2);
            }

            th {
                padding: 0.5rem 0.75rem;
                text-align: left;
            }
        }
    }
</style>