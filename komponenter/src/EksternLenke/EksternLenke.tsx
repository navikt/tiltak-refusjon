import TilEkstern from '@/asset/image/ekstern-lenke.svg?react';
import React from 'react';
import './EksternLenke.less';

import { Link, LinkProps } from '@navikt/ds-react';

const EksternLenke: React.FunctionComponent<LinkProps> = (props) => {
    return (
        <Link target="_blank" rel="noopener noreferrer" {...props}>
            {props.children}
            <TilEkstern className="ekstern-lenke-icon" aria-hidden />
            <span className="navds-sr-only">(åpnes i ny fane)</span>
        </Link>
    );
};

export default EksternLenke;
