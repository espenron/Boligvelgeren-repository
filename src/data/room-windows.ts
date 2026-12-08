import type { Apartment } from '../types/apartment'
import type { RoomWindows } from '../types/sun'

// Made-up window directions per room, per apartment. The living room always matches `facing`
// in apartments.ts. Balcony only where `outdoor` is not "none". Example data, not floor plans.
const roomWindowsById: Record<string, RoomWindows> = {
  'A-201': { livingRoom: ['northEast'], kitchen: ['north'], bedroom: ['east'], bathroom: [] },
  'A-304': { livingRoom: ['east'], kitchen: ['southEast'], bedroom: ['north'], bathroom: [] },
  'A-502': { livingRoom: ['southEast'], kitchen: ['east'], bedroom: ['south'], bathroom: [] },
  'B-203': { livingRoom: ['southWest'], kitchen: ['west'], bedroom: ['north'], bathroom: [] },
  'B-405': {
    livingRoom: ['west'],
    kitchen: ['south'],
    bedroom: ['east'],
    bathroom: [],
    balcony: ['west'],
  },
  'B-601': { livingRoom: ['northWest'], kitchen: ['west'], bedroom: ['east'], bathroom: [] },
  'C-302': { livingRoom: ['south'], kitchen: ['east'], bedroom: ['north'], bathroom: [] },
  'C-503': { livingRoom: ['south', 'west'], kitchen: ['southEast'], bedroom: ['east'], bathroom: [] },
  'C-603': { livingRoom: ['southWest'], kitchen: ['south'], bedroom: ['northWest'], bathroom: [] },
  'C-801': {
    livingRoom: ['south', 'west'],
    kitchen: ['east'],
    bedroom: ['northEast'],
    bathroom: [],
    balcony: ['south', 'east', 'west'], // open roof terrace, main side first
  },
}

export function getRoomWindows(apartment: Apartment): RoomWindows {
  return roomWindowsById[apartment.id] ?? { livingRoom: [apartment.facing], bathroom: [] }
}
