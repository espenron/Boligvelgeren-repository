import type { Facing, Outdoor, Room, Season, SunType, ViewType } from '../types/apartment'
import type { FacingGroup } from '../types/filters'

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

export const facingLabels: Record<Facing, string> = {
  north: 'nord',
  northEast: 'nordøst',
  east: 'øst',
  southEast: 'sørøst',
  south: 'sør',
  southWest: 'sørvest',
  west: 'vest',
  northWest: 'nordvest',
}

export const outdoorLabels: Record<Outdoor, string> = {
  none: 'Ingen balkong',
  balcony: 'Balkong',
  roofTerrace: 'Takterrasse',
}

export const roomLabels: Record<Room, string> = {
  livingRoom: 'Stue',
  kitchen: 'Kjøkken',
  bedroom: 'Soverom',
  bathroom: 'Bad',
  balcony: 'Balkong',
}

export const seasonLabels: Record<Season, string> = {
  spring: 'Vår',
  summer: 'Sommer',
  autumn: 'Høst',
  winter: 'Vinter',
}

export const facingGroupLabels: Record<FacingGroup, string> = {
  south: 'Sør',
  west: 'Vest',
  east: 'Øst',
  north: 'Nord',
}
