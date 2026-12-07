import type { Bolig } from '../types/bolig'

// Eksempeldata for Solhagen. Tallene er oppdiktet, men hentet fra prototypen fra sprint 1.
// Vi holder oss til noen få boliger. Legg til flere her ved behov.
export const boliger: Bolig[] = [
  { id: 'A-201', bygg: 'A', etasje: 2, areal: 58, rom: 2, soverom: 1, bad: 1, pris: 4_790_000, solType: 'Morgensol', soltimerJuni: 6, soltimerDesember: 1, utsikt: 'Gårdsrom' },
  { id: 'A-404', bygg: 'A', etasje: 4, areal: 64, rom: 2, soverom: 1, bad: 1, pris: 5_150_000, solType: 'Morgensol', soltimerJuni: 8, soltimerDesember: 2, utsikt: 'Park' },
  { id: 'B-402', bygg: 'B', etasje: 4, areal: 68, rom: 2, soverom: 1, bad: 1, pris: 5_490_000, solType: 'Kveldssol', soltimerJuni: 9, soltimerDesember: 1, utsikt: 'Park' },
  { id: 'B-305', bygg: 'B', etasje: 3, areal: 54, rom: 2, soverom: 1, bad: 1, pris: 3_730_000, solType: 'Kveldssol', soltimerJuni: 7, soltimerDesember: 0, utsikt: 'Gårdsrom' },
  { id: 'C-503', bygg: 'C', etasje: 5, areal: 81, rom: 3, soverom: 2, bad: 1, pris: 6_130_000, solType: 'Sol hele dagen', soltimerJuni: 13, soltimerDesember: 3, utsikt: 'Fjord' },
  { id: 'C-603', bygg: 'C', etasje: 6, areal: 84, rom: 3, soverom: 2, bad: 1, pris: 6_250_000, solType: 'Sol hele dagen', soltimerJuni: 14, soltimerDesember: 3, utsikt: 'Fjord' },
]
