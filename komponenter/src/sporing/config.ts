import type { SporingRolle } from './preInnsending';

export const SPORING_ORIGIN = 'tiltak-refusjon';
export const SPORING_SCRIPT_ID = 'innblikk-sporing-script';
export const SPORING_SCRIPT_SRC_DEV = 'https://cdn.nav.no/team-researchops/sporing/sporing-dev.js';
export const SPORING_SCRIPT_SRC_PROD = 'https://cdn.nav.no/team-researchops/sporing/sporing.js';
export const SPORING_WEBSITE_ID_DEV = 'a901f04e-0b4c-438e-9d98-89021358556a';
export const SPORING_WEBSITE_ID_PROD = '1b8d162f-8448-494d-ba9d-6454b7e47e06';
export const SPORING_WEBSITE_ID_INTERN_DEV = 'ed482e7e-3ffb-4503-bf02-603b885edd49';
export const SPORING_WEBSITE_ID_INTERN_PROD = '825a2adb-6eae-4591-a96f-98bf0c735a6b';

const NETTSTED_ID_FOR_ROLLE: Record<SporingRolle, { dev: string; prod: string }> = {
    arbeidsgiver: { dev: SPORING_WEBSITE_ID_DEV, prod: SPORING_WEBSITE_ID_PROD },
    saksbehandler: { dev: SPORING_WEBSITE_ID_INTERN_DEV, prod: SPORING_WEBSITE_ID_INTERN_PROD },
};

const PROD_HOSTER = ['tiltak-refusjon.nav.no', 'tiltak-refusjon.intern.nav.no'];

export function hentSporingsSkriptUrl(hostname: string): string {
    return erProdMiljo(hostname) ? SPORING_SCRIPT_SRC_PROD : SPORING_SCRIPT_SRC_DEV;
}

export function hentNettstedId(hostname: string, rolle: SporingRolle): string | undefined {
    const nettstedId = NETTSTED_ID_FOR_ROLLE[rolle];
    if (erUtviklingsmiljo(hostname)) {
        return nettstedId.dev;
    }
    if (erProdMiljo(hostname)) {
        return nettstedId.prod;
    }
    return undefined;
}

function erUtviklingsmiljo(hostname: string): boolean {
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname.includes('.dev.nav.no');
}

function erProdMiljo(hostname: string): boolean {
    return PROD_HOSTER.includes(hostname);
}
