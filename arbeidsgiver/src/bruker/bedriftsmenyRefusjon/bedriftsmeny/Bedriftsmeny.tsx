import React, { useContext, useEffect } from 'react';

import './bedriftsmeny.less';
import { MenyContext } from '../BedriftsmenyRefusjon';
import useOrganisasjon from '../api/useOrganisasjon';
import MenyInnhold from '../menyInnhold/MenyInnhold';
import Menyknapp from '../Menyknapp';
import { ClsBedriftsmeny } from '../api/api';
import Infolinje from '../menyInnhold/infolinje/Infolinje';
import BEMHelper from '~/utils/bem';

const Bedriftsmeny = () => {
    const cls = BEMHelper(ClsBedriftsmeny.BEDRIFTSMENY);
    const context = useContext(MenyContext);
    const {
        history,
        organisasjonstre,
        menyApen,
        valgtBedrift,
        setValgtBedrift,
        bedriftvalg,
        setBedriftvalg,
        sokefelt,
        setMenyApen,
    } = context;

    const { initBedriftmenyContext } = useOrganisasjon(
        organisasjonstre,
        history,
        valgtBedrift,
        setValgtBedrift,
        bedriftvalg,
        setBedriftvalg
    );

    useEffect(() => {
        initBedriftmenyContext();
    }, [initBedriftmenyContext]);

    useEffect(() => {
        if (!menyApen) {
            return;
        }
        const lukkMedEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenyApen(false);
            }
        };
        document.addEventListener('keydown', lukkMedEscape);
        return () => document.removeEventListener('keydown', lukkMedEscape);
    }, [menyApen, setMenyApen]);

    return (
        <div className={cls.className}>
            {((organisasjonstre && organisasjonstre?.list?.length > 0) || sokefelt.aktivt) && (
                <nav>
                    <div className={cls.element('container')}>
                        <Menyknapp />
                        <div
                            id="bedriftsmeny-innhold"
                            className={cls.element('meny-container', menyApen ? 'open' : '')}
                            inert={!menyApen}
                        >
                            <div className={cls.element('meny-wrapper')}>
                                <MenyInnhold />
                            </div>
                            <Infolinje />
                        </div>
                    </div>
                </nav>
            )}
        </div>
    );
};
export default Bedriftsmeny;
