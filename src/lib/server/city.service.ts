import type { City, CityDBResponse } from '#lib/types.ts';
import { pool } from './db';

function formatRawCity(rawCity: CityDBResponse): City {
    return {
        id: rawCity.Id,
        name: rawCity.Name,
        alpha3Code: rawCity.CountryCode,
        district: rawCity.District,
        population: rawCity.Info.Population
    } as City;
}

export async function fetchAllCitiesInCountry(alpha3Code: string): Promise<City[]> {
    const sqlQuery = `
        SELECT *
        FROM city
        WHERE CountryCode = ?;
    `;

    const [rows] = await pool.query<CityDBResponse[]>(sqlQuery, [alpha3Code]);
    return rows.map((rawCity) => formatRawCity(rawCity));
}
