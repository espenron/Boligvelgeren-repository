import type { RoomWindows } from '../types/sun'

// Made-up window directions per room. The living room always matches `facing` in apartments.ts.
// Bathrooms have no window. Balcony only where the apartment has a balcony or roof terrace.
export const roomWindows: Record<string, RoomWindows> = {
  'A-201': { livingRoom: 'northEast', kitchen: 'northWest', bedroom: 'east' },
  'A-304': { livingRoom: 'east', kitchen: 'north', bedroom: 'west' },
  'A-502': { livingRoom: 'southEast', kitchen: 'east', bedroom: 'northWest' },
  'B-203': { livingRoom: 'southWest', kitchen: 'south', bedroom: 'northEast' },
  'B-405': { livingRoom: 'west', kitchen: 'south', bedroom: 'east', balcony: 'west' },
  'B-601': { livingRoom: 'northWest', kitchen: 'north', bedroom: 'southEast' },
  'C-302': { livingRoom: 'south', kitchen: 'east', bedroom: 'north' },
  'C-503': { livingRoom: 'south', kitchen: 'west', bedroom: 'north' },
  'C-603': { livingRoom: 'southWest', kitchen: 'south', bedroom: 'east' },
  'C-801': { livingRoom: 'south', kitchen: 'west', bedroom: 'east', balcony: 'south' },
}
