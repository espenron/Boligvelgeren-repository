// Felles datatyper for appen. Endrer du noe her, sjekk at alle komponenter fortsatt bygger.

export type SolType = 'Morgensol' | 'Sol hele dagen' | 'Kveldssol'

export type Utsikt = 'Park' | 'Fjord' | 'Gårdsrom'

export interface Bolig {
  id: string // f.eks. "B-402": bygg + etasje + nummer
  bygg: 'A' | 'B' | 'C'
  etasje: number
  areal: number // m² BRA
  rom: number
  soverom: number
  bad: number
  pris: number // kroner
  solType: SolType
  soltimerJuni: number // timer sol i stua en dag i juni
  soltimerDesember: number // timer sol i stua en dag i desember
  utsikt: Utsikt
}
