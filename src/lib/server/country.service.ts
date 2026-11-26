import { pool } from '#lib/server/db.ts';
import type { Country, CountryDBResponse, CountryInfoDBResponse, CountryInfo } from '#lib/types.ts';

function formatRawCountry(rawCountry: CountryDBResponse): Country {
    return {
        name: rawCountry.Name,
        alpha3Code: rawCountry.Code,
        alpha2Code: rawCountry.Code2,
        capitalId: rawCountry.Capital
    } as Country;
}

export async function fetchCountry(alpha3Code: string): Promise<Country> {
    const sqlQuery = `
        SELECT *
        FROM country
        WHERE Code = ?
        LIMIT 1;
    `;

    const [rows] = await pool.query<CountryDBResponse[]>(sqlQuery, [alpha3Code]);

    const rawCountry = rows[0];
    return formatRawCountry(rawCountry);
}

export async function fetchAllCountries(): Promise<Country[]> {
    const sqlQuery = `
        SELECT *
        FROM country;
    `;

    const [rows] = await pool.query<CountryDBResponse[]>(sqlQuery);
    return rows.map((element) => formatRawCountry(element));
}

export async function fetchCountriesFromSearch(search: string): Promise<Country[]> {
    const sqlQuery = `
        SELECT *
        FROM country
        WHERE name LIKE CONCAT(?, "%");
    `;

    const [rows] = await pool.query<CountryDBResponse[]>(sqlQuery, [search]);
    return rows.map((element) => formatRawCountry(element));
}

function formatRawCountryInfo(rawCountryInfo?: CountryInfoDBResponse | null): CountryInfo {
    const countryInfo: CountryInfo = {};

    const region = rawCountryInfo?.doc.geography?.Region;
    if (region != null) countryInfo.region = region;

    const continent = rawCountryInfo?.doc.geography?.Continent;
    if (continent != null) countryInfo.continent = continent;

    const surfaceArea = rawCountryInfo?.doc.geography?.SurfaceArea;
    if (surfaceArea != null) countryInfo.surfaceAreaInSquareKM = surfaceArea;

    const population = rawCountryInfo?.doc.demographics?.Population;
    if (population != null) countryInfo.population = population;

    const lifeExpectancy = rawCountryInfo?.doc.demographics?.LifeExpectency;
    if (lifeExpectancy != null) countryInfo.lifeExpectancy = lifeExpectancy;

    return countryInfo;
}

export async function fetchCountryInfo(alpha3Code: string): Promise<CountryInfo> {
    const sqlQuery = `
        SELECT doc
        FROM countryinfo
        WHERE JSON_UNQUOTE(JSON_EXTRACT(doc, '$.Code')) = ?
        LIMIT 1;
    `;

    const [rows] = await pool.query<CountryInfoDBResponse[]>(sqlQuery, [alpha3Code]);

    const rawCountryInfo = rows[0];
    return formatRawCountryInfo(rawCountryInfo);
}
