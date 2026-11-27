const storageKey = "sound-enabled";

const listeners = new Set<() => void>();

/** Sounds start on, like joshwcomeau.com; only an explicit opt-out silences them. */
export const isSoundEnabled = (storage: Pick<Storage, "getItem">) =>
  storage.getItem(storageKey) !== "false";

export const setSoundEnabled = (storage: Pick<Storage, "setItem">, enabled: boolean) => {
  storage.setItem(storageKey, String(enabled));

  for (const listener of listeners) listener();
};

export const subscribeToSoundEnabled = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};
