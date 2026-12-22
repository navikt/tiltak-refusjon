import type { FunctionComponent } from 'react';
import { Button } from '@navikt/ds-react';
import { FileIcon } from '@navikt/aksel-icons';

const LagreSomPdfKnapp: FunctionComponent<{ avtaleId: string }> = (props) => {
    const href = `/api/arbeidsgiver/refusjon/${props.avtaleId}/pdf`;
    return (
        <Button
            style={{ minWidth: '12rem' }}
            icon={<FileIcon aria-hidden />}
            variant="secondary"
            as="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
        >
            Lagre som PDF <span className="navds-sr-only">(åpnes i ny fane)</span>
        </Button>
    );
};

export default LagreSomPdfKnapp;
