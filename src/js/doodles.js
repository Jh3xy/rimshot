

// Category keys match JokeAPI's exact response strings
// SVG imports become static asset URLs via Vite
// Swap out placeholder paths once you drop real files into /src/assets/doodles/

import programmingDoodle from '../assets/doodles/programming.svg'
import miscDoodle from '../assets/doodles/misc.svg'
import darkDoodle from '../assets/doodles/dark.svg'
import punDoodle from '../assets/doodles/pun.svg'
import spookyDoodle from '../assets/doodles/spooky.svg'
import christmasDoodle from '../assets/doodles/christmas.svg'

/**
 * Metadata for each joke category, including their associated doodle SVG and visual styling.
 */

export const CATEGORY_META = {
  Programming: {
    doodle: programmingDoodle,
    color: '#4A90E2',  
    label: 'Programming',
  },
  Misc: {
    doodle: miscDoodle,
    color: '#FFB703',
    label: 'Misc',
  },
  Dark: {
    doodle: darkDoodle,
    color: '#5C4A8A',  
    label: 'Dark',
  },
  Pun: {
    doodle: punDoodle,
    color: '#FB8500', 
    label: 'Pun',
  },
  Spooky: {
    doodle: spookyDoodle,
    color: '#9B5DE5',
    label: 'Spooky',
  },
  Christmas: {
    doodle: christmasDoodle,
    color: '#4CAF50',
    label: 'Christmas',
  },
}

// Helper — safely get meta for any category string from the API
// Falls back to Misc if something unexpected comes through
export function getCategoryMeta(category) {
  return CATEGORY_META[category] ?? CATEGORY_META['Misc']
}

// Flat list for rendering the category selector UI
// → ['Programming', 'Misc', 'Dark', 'Pun', 'Spooky', 'Christmas']
export const CATEGORIES = Object.keys(CATEGORY_META)

