import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { fetchAllCountries } from '#lib/server/country.service.ts';

export const load: PageServerLoad = async () => {
    try {
        const countries = await fetchAllCountries();
        return { countries };
    } catch (cause) {
        console.error('Failed to load countries from the database', cause);
        error(500, 'Could not load countries. Please try again later.');
    }
};
