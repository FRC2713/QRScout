import type { PersistStorage } from 'zustand/middleware';
import type { QRScoutState } from './store';

type Settings = Pick<QRScoutState, 'formData' | 'matchData'>;

export function browserScoutStorage() {
  try {
    return scoutStorage(window.localStorage);
  } catch {
    // Browsers can deny storage access. Keep the form usable in memory.
    return undefined;
  }
}

// Keep the frequently updated row small. Config and schedule are immutable
// store values, so reference checks avoid serializing them on every edit.
export function scoutStorage(storage: Storage): PersistStorage<QRScoutState> {
  let saved: Settings | undefined;
  return {
    getItem(name) {
      const raw = storage.getItem(name);
      if (!raw) return null;
      const row = JSON.parse(raw);
      // Older v4 saves hold everything in one key. Zustand writes them
      // back through setItem after hydration, splitting them on first load.
      if (row.state.formData) return row;
      const settings = storage.getItem(name + ':settings');
      if (!settings) return null;
      saved = JSON.parse(settings);
      return { ...row, state: { ...row.state, ...saved } };
    },
    setItem(name, { state, version }) {
      const { formData, matchData, ...row } = state;
      if (saved?.formData !== formData || saved.matchData !== matchData) {
        const settings = { formData, matchData };
        storage.setItem(name + ':settings', JSON.stringify(settings));
        saved = settings;
      }
      storage.setItem(name, JSON.stringify({ state: row, version }));
    },
    removeItem(name) {
      saved = undefined;
      storage.removeItem(name);
      storage.removeItem(name + ':settings');
    },
  };
}
