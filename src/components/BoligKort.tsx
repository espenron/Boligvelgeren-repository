import type { Bolig } from '../types/bolig'
import { formaterPris } from '../utils'

interface Props {
  bolig: Bolig
  onVelg: (bolig: Bolig) => void
}

// Én rad i boliglista. Trykk for å åpne boligsiden.
export function BoligKort({ bolig, onVelg }: Props) {
  return (
    <button className="bolig-kort" onClick={() => onVelg(bolig)}>
      <strong>{bolig.id}</strong>
      <span>
        {bolig.etasje}. etasje · {bolig.areal} m² · {bolig.rom} rom
      </span>
      <span>{formaterPris(bolig.pris)}</span>
      <span className="sol">
        {bolig.solType} · {bolig.soltimerJuni} t i juni
      </span>
    </button>
  )
}
