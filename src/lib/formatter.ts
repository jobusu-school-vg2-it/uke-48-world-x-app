const numberFormatter = new Intl.NumberFormat('nb-NO');

export function formatNumber(number: number): string {
    return numberFormatter.format(number);
}

export function parseFormattedNumber(string: string): number {
    return Number(string.replaceAll(/\D/g, ''));
}
