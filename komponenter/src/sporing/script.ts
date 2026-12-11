import { hentNettstedId, hentSporingsSkriptUrl, SPORING_SCRIPT_ID } from './config';
import { BeforeSendHandler, SporingRolle } from './preInnsending';

export function lastInnSporingsskript(hostname: string, rolle: SporingRolle, beforeSend: BeforeSendHandler): void {
    // Ikke send sporing ved lokal kjøring (vite dev-server)
    if (import.meta.env.MODE === 'development') {
        return;
    }

    const nettstedId = hentNettstedId(hostname, rolle);
    if (!nettstedId) {
        return;
    }

    window.beforeSendAnalytics ??= beforeSend;

    if (document.getElementById(SPORING_SCRIPT_ID)) {
        return;
    }

    document.head.appendChild(settOppSporingsskript(hostname, nettstedId));
}

export function settOppSporingsskript(hostname: string, nettstedId: string): HTMLScriptElement {
    const script = document.createElement('script');
    script.id = SPORING_SCRIPT_ID;
    script.defer = true;
    script.src = hentSporingsSkriptUrl(hostname);
    script.setAttribute('data-website-id', nettstedId);
    script.setAttribute('data-tag', 'tiltak-refusjon');
    script.setAttribute('data-before-send', 'beforeSendAnalytics');
    script.setAttribute('data-exclude-search', 'true');

    return script;
}
