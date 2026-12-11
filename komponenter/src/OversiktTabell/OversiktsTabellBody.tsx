import { Link, Table } from '@navikt/ds-react';
import { FunctionComponent } from 'react';
import { useNavigate } from 'react-router';
import StatusTekst from '~/StatusTekst';
import { formaterDato, formaterPeriode } from '~/utils';
import { BegrensetRefusjon } from '~/types/refusjon';
import { kunStorForbokstav, refusjonsnummer } from '~/utils/stringUtils';
import { tiltakstypeTekstKort } from '~/types/messages';
import { NORSK_DATO_FORMAT_SHORT } from '~/utils/datoUtils';
import { Avtalepart } from './OversiktsTabell';
import styles from './OversiktsTabell.module.less';
import NavnMedDiskresjonskode from './NavnMedDiskresjonskode';
import { Tiltak } from '~/types/tiltak';

type Props = {
    refusjoner: BegrensetRefusjon[];
    avtalepart: Avtalepart;
};

const OversiktsTabellBody: FunctionComponent<Props> = ({ refusjoner, avtalepart }) => {
    const navigate = useNavigate();

    const lenkeTilRefusjonEllerKorreksjon = (refusjon: BegrensetRefusjon, avtalepart: Avtalepart) =>
        refusjon.korreksjonId && avtalepart === 'saksbehandler'
            ? `/korreksjon/${refusjon.korreksjonId}`
            : `/refusjon/${refusjon.id}`;

    const navigerTilRefusjonEllerKorreksjon = (refusjon: BegrensetRefusjon, avtalepart: Avtalepart) => {
        navigate({
            pathname: lenkeTilRefusjonEllerKorreksjon(refusjon, avtalepart),
            search: window.location.search,
        });
    };

    function skalViseGodkjenningsfrist(refusjon: BegrensetRefusjon) {
        return ![Tiltak.VTAO, Tiltak.MENTOR].includes(refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.tiltakstype);
    }

    return (
        <Table.Body>
            {refusjoner?.map((refusjon) => (
                <Table.Row
                    className={styles.tableRow}
                    key={refusjon.id}
                    onClick={(event) => {
                        event.preventDefault();
                        navigerTilRefusjonEllerKorreksjon(refusjon, avtalepart);
                    }}
                >
                    <Table.DataCell textSize="small">
                        <Link
                            href={lenkeTilRefusjonEllerKorreksjon(refusjon, avtalepart) + window.location.search}
                            onClick={(event) => {
                                event.stopPropagation();
                                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                                    return;
                                }
                                event.preventDefault();
                                navigerTilRefusjonEllerKorreksjon(refusjon, avtalepart);
                            }}
                        >
                            {refusjonsnummer(refusjon.refusjonsgrunnlag.tilskuddsgrunnlag)}
                        </Link>
                    </Table.DataCell>
                    <Table.DataCell textSize="small">
                        {kunStorForbokstav(
                            tiltakstypeTekstKort[refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.tiltakstype]
                        )}
                    </Table.DataCell>
                    <Table.DataCell textSize="small">
                        {refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.bedriftNavn}
                    </Table.DataCell>
                    <Table.DataCell textSize="small">
                        <NavnMedDiskresjonskode
                            fornavn={refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.deltakerFornavn}
                            etternavn={refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.deltakerEtternavn}
                            diskresjonskode={refusjon.diskresjonskode}
                        />
                    </Table.DataCell>
                    <Table.DataCell textSize="small">
                        {formaterPeriode(
                            refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.tilskuddFom,
                            refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.tilskuddTom,
                            NORSK_DATO_FORMAT_SHORT
                        )}
                    </Table.DataCell>
                    <Table.DataCell textSize="small">
                        <StatusTekst
                            status={refusjon.status}
                            tiltakstype={refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.tiltakstype}
                            tilskuddFom={refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.tilskuddFom}
                            tilskuddTom={refusjon.refusjonsgrunnlag.tilskuddsgrunnlag.tilskuddTom}
                            fratrekkRefunderbarBeløp={refusjon.refusjonsgrunnlag.fratrekkRefunderbarBeløp}
                        />
                    </Table.DataCell>
                    <Table.DataCell textSize="small">
                        {skalViseGodkjenningsfrist(refusjon) ? formaterDato(refusjon.fristForGodkjenning) : ''}
                    </Table.DataCell>
                </Table.Row>
            ))}
        </Table.Body>
    );
};

export default OversiktsTabellBody;
