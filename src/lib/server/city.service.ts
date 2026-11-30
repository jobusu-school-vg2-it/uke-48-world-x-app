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

export async function addCityToDb(city: City) {
    const sqlQuery = `
        INSERT INTO city
        (Name, CountryCode, District, Info) VALUES (?, ?, ?, ?);
    `;

    const sqlValues = [city.name, city.alpha3Code, city.district, JSON.stringify({ Population: city.population })];

    await pool.query(sqlQuery, sqlValues);
}
