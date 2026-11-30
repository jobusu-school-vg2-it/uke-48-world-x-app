import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import type { City } from '#lib/types.ts';
import { addCityToDb } from '#lib/server/city.service.ts';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const body = await request.json();

        if (body.name && body.alpha3Code && body.population && body.district) {
            const city = body as City;
            await addCityToDb(city);

            return new Response();
        } else {
            error(400, 'Missing paramaters');
        }
    } catch (cause) {
        console.error('Failed to fetch countries from search', cause);
        error(500, 'Unkown API error');
    }
};
