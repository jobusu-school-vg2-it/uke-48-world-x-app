import type { RowDataPacket } from 'mysql2';

export interface CountryDBResponse extends RowDataPacket {
    Code: string;
    Name: string;
    Capital: number;
    Code2: string;
}

export interface Country {
    name: string;
    alpha3Code: string;
    alpha2Code: string;
    capitalId: number;
}

export interface CountryInfoDBResponse extends RowDataPacket {
    doc: {
        geography?: {
            Region?: string | null;
            Continent?: string | null;
            SurfaceArea?: number | null;
        } | null;
        demographics?: {
            Population?: number | null;
            LifeExpectency?: number | null;
        } | null;
    };
}

export interface CountryInfo {
    region?: string;
    continent?: string;
    surfaceAreaInSquareKM?: number;
    population?: number;
    lifeExpectancy?: number;
}

export interface CityDBResponse extends RowDataPacket {
    Id: number;
    Name: string;
    CountryCode: string;
    District: string;
    Info: {
        Population: number;
    }
}

export interface City {
    id: number;
    name: string;
    alpha3Code: string;
    district: string;
    population: number;
}
