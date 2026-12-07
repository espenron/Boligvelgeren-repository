import type { SunType, ViewType } from '../types/apartment'

// Norwegian display text for values in the code. All UI text for enums lives here.

export const sunTypeLabels: Record<SunType, string> = {
  morning: 'Morgensol',
  allDay: 'Sol hele dagen',
  evening: 'Kveldssol',
}

export const viewTypeLabels: Record<ViewType, string> = {
  park: 'Park',
  fjord: 'Fjord',
  courtyard: 'Gårdsrom',
}
