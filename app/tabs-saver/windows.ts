export interface SavedWindow {
  id: number;
  name: string;
  tabs: readonly string[];
}

export interface Windows {
  /** The tabs of the window on the stage, and which window it is, counting up. */
  tabs: readonly string[];
  shown: number;
  saved: readonly SavedWindow[];
  /** What the visitor did last, for saying what to try next. */
  last: 'nothing' | 'saved' | 'closed' | 'lost' | { restored: string };
}

export type Action =
  | { type: 'save'; name: string }
  | { type: 'close' }
  | { type: 'restore' | 'remove'; id: number }
  | { type: 'rename'; id: number; name: string };

/** What the visitor would call the window that's open at the start. */
export const NAME = 'Lisbon trip';

const NEW: readonly string[] = ['New tab'];

export const INITIAL: Windows = {
  tabs: ['Flights to Lisbon', 'Rooms in Alfama', 'Tram 28 timetable', 'Pastel de nata recipe'],
  shown: 0,
  saved: [
    { id: 1, name: 'Flat hunting', tabs: ['Two rooms, with balcony', 'Moving checklist', 'Average rents by district'] },
    { id: 2, name: 'Thesis sources', tabs: ['How to cite a dataset', 'Library opening hours'] },
  ],
  last: 'nothing',
};

/** Whether the window on the stage is the one Chrome opens when there's nothing to open. */
export const isNew = ({ tabs }: Windows) => tabs === NEW;

export function change(now: Windows, action: Action): Windows {
  const { saved, shown, tabs } = now;
  switch (action.type) {
    case 'save': {
      const id = Math.max(0, ...saved.map((window) => window.id)) + 1;
      return { ...now, saved: [...saved, { id, name: action.name, tabs }], last: 'saved' };
    }
    case 'close':
      if (isNew(now)) return now;
      return { ...now, tabs: NEW, shown: shown + 1, last: saved.some((window) => window.tabs === tabs) ? 'closed' : 'lost' };
    case 'restore': {
      const window = saved.find(({ id }) => id === action.id);
      return window ? { ...now, tabs: window.tabs, shown: shown + 1, last: { restored: window.name } } : now;
    }
    case 'rename':
      return { ...now, saved: saved.map((window) => (window.id === action.id ? { ...window, name: action.name } : window)) };
    case 'remove':
      return { ...now, saved: saved.filter(({ id }) => id !== action.id) };
  }
}

export function hint({ last, saved }: Windows): string {
  if (last === 'nothing') return 'Try it: press SAVE.';
  if (last === 'saved') return 'Saved. Now close the window, with the X in its corner.';
  if (last === 'closed') return 'Closed. Now restore it from the list, with the round arrow.';
  if (last === 'lost') return `That window wasn’t saved, so it’s gone.${saved.length ? ' The ones in the list can still be restored.' : ''}`;
  return `“${last.restored}” is open again, with every tab.`;
}
