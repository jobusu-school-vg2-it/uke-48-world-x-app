import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { fetchCountry, fetchCountryInfo } from '#lib/server/country.service.ts';
import { fetchAllCitiesInCountry } from '#lib/server/city.service.ts';

export const load: PageServerLoad = async ({ params }) => {
    try {
        const [country, countryInfo, cities] = await Promise.all([
            fetchCountry(params.slug),
            fetchCountryInfo(params.slug),
            fetchAllCitiesInCountry(params.slug)
        ]);

        return { country, countryInfo, cities };
    } catch (cause) {
        console.error('Failed to fetch country from the database', cause);
        error(500, 'Could not fetch country. Please try again later.');
    }
};
