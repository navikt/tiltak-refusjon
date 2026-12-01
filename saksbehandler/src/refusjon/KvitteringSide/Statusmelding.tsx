import React, { FunctionComponent } from 'react';
import { BodyShort, LocalAlert } from '@navikt/ds-react';
import { RefusjonStatus } from '~/types/status';

interface Props {
    status: RefusjonStatus;
}

const Statusmelding: FunctionComponent<Props> = (props) => {
    switch (props.status) {
        case RefusjonStatus.UTBETALING_FEILET:
            return (
                <LocalAlert status="error">
                    <LocalAlert.Header>
                        <LocalAlert.Title>Utbetaling feilet</LocalAlert.Title>
                    </LocalAlert.Header>
                    <LocalAlert.Content>
                        Vi har problemer med utbetalingen. Arbeidgiver har fått beskjed om å ta kontakt med veileder.
                        Meld inn problemet som porten-sak. Noter refusjonsnummer.
                    </LocalAlert.Content>
                </LocalAlert>
            );
        case RefusjonStatus.UTBETALT:
            return (
                <BodyShort size="small">
                    Refusjonskravet er utbetalt. Det vil ta 3–4 dager før pengene kommer på kontoen.
                </BodyShort>
            );
        case RefusjonStatus.GODKJENT_MINUSBELØP:
        case RefusjonStatus.GODKJENT_NULLBELØP:
            return (
                <BodyShort size="small">
                    Refusjonskravet er godkjent. Denne refusjonen vil bli tatt vare på i oversikten.
                </BodyShort>
            );
        default:
            return (
                <BodyShort size="small">
                    Refusjonskravet er nå sendt. Det vil ta 3–4 dager før pengene kommer på kontoen.
                </BodyShort>
            );
    }
};
export default Statusmelding;
