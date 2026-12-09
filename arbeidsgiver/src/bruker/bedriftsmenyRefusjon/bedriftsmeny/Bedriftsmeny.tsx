import React, { useContext, useEffect, useRef } from 'react';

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
    const containerRef = useRef<HTMLDivElement>(null);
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
        const lukkVedKlikkUtenfor = (event: MouseEvent) => {
            if (!containerRef.current?.contains(event.target as Node)) {
                setMenyApen(false);
            }
        };
        document.addEventListener('keydown', lukkMedEscape);
        document.addEventListener('mousedown', lukkVedKlikkUtenfor);
        return () => {
            document.removeEventListener('keydown', lukkMedEscape);
            document.removeEventListener('mousedown', lukkVedKlikkUtenfor);
        };
    }, [menyApen, setMenyApen]);

    return (
        <div className={cls.className}>
            {((organisasjonstre && organisasjonstre?.list?.length > 0) || sokefelt.aktivt) && (
                <nav>
                    <div
                        ref={containerRef}
                        className={cls.element('container')}
                        onBlur={(event) => {
                            if (menyApen && !event.currentTarget.contains(event.relatedTarget)) {
                                setMenyApen(false);
                            }
                        }}
                    >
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
