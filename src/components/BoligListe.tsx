import type { Bolig } from '../types/bolig'
import { BoligKort } from './BoligKort'

interface Props {
  boliger: Bolig[]
  onVelg: (bolig: Bolig) => void
}

// Lista over boliger, sortert med mest sol først.
export function BoligListe({ boliger, onVelg }: Props) {
  const sortert = [...boliger].sort((a, b) => b.soltimerJuni - a.soltimerJuni)
  return (
    <section>
      <h2>{sortert.length} boliger · mest sol først</h2>
      <div className="bolig-liste">
        {sortert.map((b) => (
          <BoligKort key={b.id} bolig={b} onVelg={onVelg} />
        ))}
      </div>
    </section>
  )
}
