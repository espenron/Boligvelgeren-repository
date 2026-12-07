import type { Bolig } from '../types/bolig'
import { formaterPris } from '../utils'

interface Props {
  bolig: Bolig
  onTilbake: () => void
}

// Detaljsiden for én bolig. Lysmodulen fra prototypen kan bygges her (egen komponent).
export function BoligSide({ bolig, onTilbake }: Props) {
  return (
    <section className="bolig-side">
      <button onClick={onTilbake}>← Tilbake til lista</button>
      <h2>Leilighet {bolig.id}</h2>
      <ul>
        <li>Pris: {formaterPris(bolig.pris)}</li>
        <li>
          {bolig.areal} m² · {bolig.rom} rom · {bolig.soverom} soverom · {bolig.bad} bad
        </li>
        <li>
          Bygg {bolig.bygg}, {bolig.etasje}. etasje · Utsikt: {bolig.utsikt}
        </li>
        <li>
          {bolig.solType}: {bolig.soltimerJuni} timer i juni, {bolig.soltimerDesember} timer i desember
        </li>
      </ul>
    </section>
  )
}
