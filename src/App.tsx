import { useState } from 'react'
import { BoligListe } from './components/BoligListe'
import { BoligSide } from './components/BoligSide'
import { boliger } from './data/boliger'
import type { Bolig } from './types/bolig'

// Startpunktet for appen. Foreløpig to visninger: lista og boligsiden.
function App() {
  const [valgt, setValgt] = useState<Bolig | null>(null)

  return (
    <main>
      <header>
        <span className="prototype-merke">Prototype – ikke et ekte produkt</span>
        <h1>Boligvelgeren · Solhagen</h1>
        <p className="ansvar">Studentprosjekt i PRO203. Ingenting du gjør her blir sendt.</p>
      </header>
      {valgt ? (
        <BoligSide bolig={valgt} onTilbake={() => setValgt(null)} />
      ) : (
        <BoligListe boliger={boliger} onVelg={setValgt} />
      )}
    </main>
  )
}

export default App
