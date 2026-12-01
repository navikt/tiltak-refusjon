import { FunctionComponent } from 'react';
import { BodyShort, LocalAlert } from '@navikt/ds-react';
import { RefusjonStatus } from '~/types/status';
import { formaterDato, NORSK_DATO_FORMAT } from '~/utils/datoUtils';

const Statusmelding: FunctionComponent<{
    status: RefusjonStatus;
    sendtTidspunkt?: string;
    vtao?: boolean;
}> = ({ status, sendtTidspunkt, vtao }) => {
    switch (status) {
        case RefusjonStatus.UTBETALING_FEILET:
            return (
                <LocalAlert status="error">
                    <LocalAlert.Header>
                        <LocalAlert.Title>Utbetaling feilet</LocalAlert.Title>
                    </LocalAlert.Header>
                    <LocalAlert.Content>
                        Vi har problemer med utbetalingen. Sjekk at KID og kontonummeret er korrekt. Ta kontakt med
                        veileder for å få hjelp.
                    </LocalAlert.Content>
                </LocalAlert>
            );
        case RefusjonStatus.UTBETALT:
            if (sendtTidspunkt) {
                return (
                    <BodyShort size="small">
                        Refusjonskravet ble sendt {formaterDato(sendtTidspunkt, NORSK_DATO_FORMAT)} og er nå utbetalt.
                    </BodyShort>
                );
            }
            return <BodyShort size="small">Refusjonskravet er utbetalt.</BodyShort>;
        case RefusjonStatus.GODKJENT_MINUSBELØP:
        case RefusjonStatus.GODKJENT_NULLBELØP:
            return (
                <BodyShort size="small">
                    Refusjonskravet er godkjent. Denne refusjonen vil bli tatt vare på i oversikten.
                </BodyShort>
            );
        case RefusjonStatus.FOR_TIDLIG:
            if (vtao) {
                return (
                    <BodyShort size="small">
                        Refusjonskravet sendes inn automatisk når gjeldende periode er avsluttet.
                    </BodyShort>
                );
            }
            return <BodyShort size="small">Refusjonskravet kan ikke sendes inn enda.</BodyShort>;
        default:
            return (
                <BodyShort size="small">
                    Refusjonskravet er nå sendt. Det vil ta 3–4 dager før pengene kommer på kontoen.
                </BodyShort>
            );
    }
};
export default Statusmelding;
