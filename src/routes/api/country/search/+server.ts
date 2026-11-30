import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { fetchCountriesFromSearch } from '#lib/server/country.service.ts';

export const GET: RequestHandler = async ({ url }) => {
    try {
        const search = url.searchParams.get('search') ?? '';
        const countries = await fetchCountriesFromSearch(search);
        return Response.json(countries);
    } catch (cause) {
        console.error('Failed to fetch countries from search', cause);
        error(500, 'Unkown API error');
    }
};
